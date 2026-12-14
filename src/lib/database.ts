import { sql } from '@vercel/postgres';

export async function init() {
  await sql`CREATE TABLE IF NOT EXISTS contacts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255),
    message TEXT,
    client_id TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
  );`;
  await sql`ALTER TABLE contacts ADD COLUMN IF NOT EXISTS client_id TEXT, ADD COLUMN IF NOT EXISTS notified_at TIMESTAMPTZ;`;
}

export async function saveContact(
  name: string,
  email: string,
  message: string,
  clientId: string
) {
  await init();
  const { rows } = await sql`INSERT INTO contacts (name, email, message, client_id) VALUES (${name}, ${email}, ${message}, ${clientId}) RETURNING id;`;
  return Number(rows[0].id);
}

export async function getContacts() {
  await init();
  const { rows } = await sql`SELECT id, name, email, message, created_at FROM contacts ORDER BY created_at DESC;`;
  return rows as { id: number; name: string; email: string; message: string; created_at: Date }[];
}

// Called after inserting the current submission. Limit automatic replies per inbox.
export async function firstContactThisHour(email: string) {
  const { rows } = await sql`
    SELECT COUNT(*) AS count FROM contacts
    WHERE email = ${email} AND notified_at >= NOW() - INTERVAL '1 hour'
  `;
  return Number(rows[0].count) === 1;
}

export async function markNotified(id: number) {
  await sql`UPDATE contacts SET notified_at = NOW() WHERE id = ${id}`;
}

// Only SMTP-accepted notifications use the message quota. Bound failed retries separately.
export async function contactRetrySeconds(clientId: string) {
  await init();
  const { rows } = await sql`
    SELECT CEIL(EXTRACT(EPOCH FROM (MAX(blocked_at) + INTERVAL '1 hour' - NOW()))) AS wait
    FROM (
      (SELECT notified_at AS blocked_at FROM contacts
       WHERE client_id = ${clientId} AND notified_at > NOW() - INTERVAL '1 hour'
       ORDER BY notified_at DESC LIMIT 1 OFFSET 2)
      UNION ALL
      (SELECT created_at AS blocked_at FROM contacts
       WHERE client_id = ${clientId} AND created_at > NOW() - INTERVAL '1 hour'
       ORDER BY created_at DESC LIMIT 1 OFFSET 9)
    ) AS limits`;
  return Number(rows[0]?.wait ?? 0);
}
