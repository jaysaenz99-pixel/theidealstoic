import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Unsubscribe links carry the reader's address and a signature over it, so a
 * link can only ever unsubscribe the address it was sent to. No database: the
 * signature is the proof. Rotating the secret breaks every link already sent,
 * so leave IDEAL_STOIC_UNSUBSCRIBE_SECRET alone once mail has gone out.
 */
const SECRET = process.env.IDEAL_STOIC_UNSUBSCRIBE_SECRET;

function sign(email: string) {
  if (!SECRET) throw new Error("IDEAL_STOIC_UNSUBSCRIBE_SECRET is not set");
  return createHmac("sha256", SECRET)
    .update(email.toLowerCase())
    .digest("base64url");
}

/**
 * `page` is the link a reader clicks in the email body; `oneClick` is what
 * Gmail and Yahoo POST to from their own Unsubscribe button.
 */
export function unsubscribeLinks(origin: string, email: string) {
  const params = new URLSearchParams({
    e: Buffer.from(email).toString("base64url"),
    t: sign(email),
  });
  return {
    page: `${origin}/unsubscribe?${params}`,
    oneClick: `${origin}/api/unsubscribe?${params}`,
  };
}

/** The address a link was signed for, or null if it was tampered with. */
export function verify(e: string | null, t: string | null) {
  if (!e || !t || !SECRET) return null;
  const email = Buffer.from(e, "base64url").toString("utf8");
  const expected = Buffer.from(sign(email));
  const given = Buffer.from(t);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) {
    return null;
  }
  return email;
}
