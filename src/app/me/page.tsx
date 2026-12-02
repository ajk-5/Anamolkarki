import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Private Page",
  robots: { index: false, follow: false },
};

export default async function MePage() {
  const cookieStore = await cookies();
  const friendCookie = cookieStore.get('friendsorfamily');

  if (!friendCookie) {
    redirect("/");
  }

  return (
    <main className="portfolio-page max-w-4xl">
      <div className="portfolio-surface portfolio-content p-6 text-center">
        <h1 className="portfolio-heading">Welcome to my page!</h1>
      </div>
    </main>
  );
}
