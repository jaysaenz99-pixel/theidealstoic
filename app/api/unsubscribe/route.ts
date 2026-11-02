import { NextResponse } from "next/server";
import { verify } from "@/lib/unsubscribe";

export const runtime = "nodejs";

const API_KEY = process.env.IDEAL_STOIC_RESEND_KEY;
const AUDIENCE_ID = process.env.IDEAL_STOIC_AUDIENCE_ID;
const RESEND = "https://api.resend.com";

/**
 * Contacts are global in Resend now, but older accounts still address them
 * through an audience. Try the current path first, the old one on a 404 —
 * the same tolerance the subscribe route has for Resend's rename.
 */
async function markUnsubscribed(email: string) {
  const id = encodeURIComponent(email);
  const paths = [`/contacts/${id}`];
  if (AUDIENCE_ID) paths.push(`/audiences/${AUDIENCE_ID}/contacts/${id}`);

  for (const path of paths) {
    const response = await fetch(`${RESEND}${path}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ unsubscribed: true }),
    });
    if (response.ok) return true;
    if (response.status !== 404) {
      const detail = await response.text().catch(() => "");
      throw new Error(`Resend ${path} ${response.status}: ${detail.slice(0, 300)}`);
    }
  }

  // Unknown to Resend under either path: nothing left to unsubscribe.
  return false;
}

/**
 * One-click unsubscribe (RFC 8058). Mail clients POST here straight from the
 * List-Unsubscribe header; the /unsubscribe page POSTs here from its button.
 * GET is deliberately not handled: link scanners fetch every URL in an email,
 * and a GET that unsubscribed would remove readers who never asked.
 */
export async function POST(request: Request) {
  const url = new URL(request.url);
  const email = verify(url.searchParams.get("e"), url.searchParams.get("t"));

  if (!email) {
    return NextResponse.json(
      { error: "This unsubscribe link is not valid." },
      { status: 400 },
    );
  }

  if (!API_KEY) {
    console.error("IDEAL_STOIC_RESEND_KEY is not set — cannot unsubscribe.");
    return NextResponse.json({ error: "Please try again shortly." }, { status: 503 });
  }

  try {
    await markUnsubscribed(email);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("unsubscribe failed", error);
    return NextResponse.json(
      { error: "We could not unsubscribe you just now. Please try again." },
      { status: 502 },
    );
  }
}
