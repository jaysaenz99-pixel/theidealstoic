import type { Metadata } from "next";
import Link from "next/link";
import UnsubscribeButton from "@/components/UnsubscribeButton";
import { verify } from "@/lib/unsubscribe";

export const metadata: Metadata = {
  title: "Unsubscribe — Christ the Ideal Stoic",
  robots: { index: false },
};

type Props = { searchParams: Promise<{ e?: string; t?: string }> };

/**
 * Where the footer link in the welcome note lands. Clicking it only asks;
 * the button POSTs, so a link scanner opening the page unsubscribes no one.
 */
export default async function UnsubscribePage({ searchParams }: Props) {
  const { e, t } = await searchParams;
  const email = verify(e ?? null, t ?? null);

  return (
    <main>
      <section className="signup" style={{ minHeight: "100vh" }}>
        <div className="grain grain--section" aria-hidden="true" />
        <div className="container signup__inner">
          <p className="label label--on-dark">Christ the Ideal Stoic</p>
          <h1 className="signup__title">Unsubscribe</h1>
          {email ? (
            <>
              <p className="signup__lede">
                Stop sending mail about the book to <strong>{email}</strong>?
              </p>
              <UnsubscribeButton e={e!} t={t!} />
            </>
          ) : (
            <p className="signup__lede">
              This link isn&rsquo;t valid. Please use the unsubscribe link from
              your most recent email, or reply to it and you&rsquo;ll be taken
              off the list.
            </p>
          )}
          <p className="signup__note">
            <Link href="/">theidealstoic.com</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
