/**
 * Where the book is sold. Kept in one place because the link appears in the
 * header, the hero, the signup section, the welcome email and the structured
 * data — and a retailer URL is exactly the kind of thing that changes.
 *
 * The canonical /dp/<ASIN> form, not the search-result URL it came from:
 * those carry a session id and search terms that expire and leak how the
 * reader found it.
 */
export const BUY_URL = "https://www.amazon.com/dp/B0HRNMKZNZ";

export const BUY_LABEL = "Buy on Amazon";

/** The day the book went on sale. */
export const PUBLISHED = "2026-11-14";
