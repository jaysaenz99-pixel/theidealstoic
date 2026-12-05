/**
 * Where the book is sold. Kept in one place because the links appear in the
 * header, the hero, the welcome email and the structured data — and a retailer
 * URL is exactly the kind of thing that changes.
 *
 * Amazon uses the canonical /dp/<ASIN> form, not the search-result URL it came
 * from: those carry a session id and search terms that expire and leak how the
 * reader found it.
 */

/**
 * The primary buy link: the header button, the email, and the schema.org
 * offer. Amazon leads because that is where reviews accumulate, and reviews
 * are what the launch email asked readers for.
 */
export const AMAZON = {
  label: "Amazon",
  url: "https://www.amazon.com/dp/B0HRNMKZNZ",
};

export const BARNES_NOBLE = {
  label: "Barnes & Noble",
  url: "https://www.barnesandnoble.com/w/christ-the-ideal-stoic-jay-saenz/1152042616",
};

/** A different product, not another shop — so the page names it separately. */
export const AUDIOBOOK = {
  label: "Apple Books",
  url: "https://books.apple.com/us/audiobook/christ-the-ideal-stoic-stoicism-gives-us-a/id6836188082",
};

export const BUY_URL = AMAZON.url;
export const BUY_LABEL = `Buy on ${AMAZON.label}`;

/** The day the book went on sale. */
export const PUBLISHED = "2026-11-14";
