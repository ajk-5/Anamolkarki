import { NextResponse } from 'next/server';
import { firstContactThisHour, getContactCountForClient, saveContact } from '@/lib/database';
import { isContactEmailConfigured, sendConfirmation, sendContactEmail } from '@/lib/email';

const HOURLY_LIMIT = 3;
const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;
const unavailable = "Le formulaire est temporairement indisponible. Contactez-moi sur LinkedIn.";

function logFailure(stage: string, error: unknown) {
  const { code, responseCode, command } = (error ?? {}) as {
    code?: string; responseCode?: number; command?: string;
  };
  console.error('Contact failure', { stage, code, responseCode, command });
}
const EMAIL_PATTERN = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;

function getClientId(req: Request) {
  const forwarded = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const realIp = req.headers.get('x-real-ip');
  const cfConnecting = req.headers.get('cf-connecting-ip');
  const ip = forwarded || realIp || cfConnecting || 'unknown-ip';
  const userAgent = req.headers.get('user-agent') || 'unknown-ua';
  return `${ip}|${userAgent}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    if (
      name.length > MAX_NAME_LENGTH ||
      email.length > MAX_EMAIL_LENGTH ||
      message.length > MAX_MESSAGE_LENGTH
    ) {
      return NextResponse.json({ error: 'Message is too long' }, { status: 400 });
    }

    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    if (!process.env.POSTGRES_URL) {
      console.error('Contact unavailable: missing POSTGRES_URL');
      return NextResponse.json({ error: unavailable }, { status: 503 });
    }
    const clientId = getClientId(req);

    const recentCount = await getContactCountForClient(clientId, 1);
    if (recentCount >= HOURLY_LIMIT) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. You can send up to 3 messages per hour.' },
        { status: 429 }
      );
    }

    await saveContact(name, email, message, clientId);
    const savedOnly = {
      success: false,
      saved: true,
      error: "Message enregistré, mais l’envoi à Anamol a échoué. Contactez-moi sur LinkedIn.",
    };
    if (!isContactEmailConfigured()) {
      console.error('Contact unavailable: check SMTP_HOST, SMTP_EMAIL and SMTP_PASSWORD');
      return NextResponse.json(savedOnly, { status: 503 });
    }
    try {
      const notification = await sendContactEmail({ name, email, message });
      if (!notification.accepted.length || notification.rejected.length) {
        console.error('Contact notification rejected by SMTP');
        return NextResponse.json(savedOnly, { status: 502 });
      }
    } catch (error) {
      logFailure('owner notification', error);
      return NextResponse.json(savedOnly, { status: 502 });
    }
    let confirmationSent = false;
    try {
      if (await firstContactThisHour(email)) {
        confirmationSent = await sendConfirmation(email);
      }
    } catch (error) {
      logFailure('visitor confirmation', error);
    }
    return NextResponse.json({ success: true, confirmationSent });
  } catch (err) {
    logFailure('submission', err);
    return NextResponse.json({ error: unavailable }, { status: 500 });
  }
}
