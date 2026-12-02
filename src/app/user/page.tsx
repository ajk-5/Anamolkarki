import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import LoginForm from "@/components/LoginForm";
import RegistrationForm from "@/components/RegistrationForm";

export const metadata: Metadata = {
  title: "User Access",
  description: "Login or register.",
  robots: { index: false, follow: false },
};

export default function User() {
  return (
    <PageShell variant="content">
      <main className="space-y-5">
        <div>
          <span className="portfolio-kicker">Account</span>
          <h1 className="portfolio-heading mt-3">User access</h1>
        </div>
        <div className="grid items-start gap-5 md:grid-cols-2">
        <RegistrationForm />
        <LoginForm />
        </div>
      </main>
    </PageShell>
  );
}
