/**
 * Readers, in their own words. Every quote is verbatim from a public Amazon
 * review, trimmed only at sentence boundaries — never reworded, and never
 * attributed to anyone who did not write it.
 *
 * Four quotes rather than four compliments: each removes a different reason
 * not to buy, which is worth more than four people saying it is excellent.
 */
type Blurb = {
  quote: string;
  name: string;
  /** Where it was published, so the reader can go and check. */
  source: string;
};

const BLURBS: Blurb[] = [
  {
    // Leads because it is evidence rather than opinion: an action with a
    // number on it, which a reader cannot discount the way they discount
    // "extraordinary".
    quote:
      "I bought this book myself and enjoyed it so much that I bought 25 more copies to share with friends and family.",
    name: "Tom Latkovic",
    source: "Amazon",
  },
  {
    // Answers: I like the Stoics, but how does that sit with my faith?
    quote:
      "Having long been drawn to the wisdom of thinkers like Seneca and Marcus Aurelius, I’ve sometimes struggled with how to reconcile that philosophy with my Christian faith. The author does this beautifully.",
    name: "Josh Cole",
    source: "Amazon",
  },
  {
    // Answers: will a philosophy book be a slog? Two consecutive thoughts
    // from the same review, joined at the omission rather than reworded.
    quote:
      "The most thought-provoking book I have read in a long time, maybe ever\u2026 A philosophy book that is easy and enjoyable to read is almost an oxymoron, but somehow Saenz pulls it off.",
    name: "Elizabeth Tabor",
    source: "Amazon",
  },
  {
    // Answers: if it reads easily, is it thin?
    quote:
      "Clarity, such clarity that I’ve never experienced before. Simplicity, such simplicity that must only come from someone who’s devoted an inordinate amount of time to thinking on such things.",
    name: "Kory Kirby",
    source: "Amazon",
  },
  {
    // Answers: what do I actually do with it?
    quote:
      "Let this book serve as a handbook on how to be strong in the world in which we live based on our faith.",
    name: "Kevin Stanley",
    source: "Amazon",
  },
];

export default function EarlyPraise() {
  return (
    <section id="praise" className="section praise">
      <div className="grain grain--section" aria-hidden="true" />
      <div className="container">
        <div className="praise__head" data-reveal>
          <p className="label">Early praise</p>
          <h2 className="praise__title">What readers are saying.</h2>
        </div>

        <div className="praise__grid">
          {BLURBS.map((blurb, index) => (
            <figure
              className="praise__item"
              key={blurb.name}
              data-reveal
              style={
                { "--reveal-delay": `${index * 90}ms` } as React.CSSProperties
              }
            >
              <blockquote className="praise__quote">{blurb.quote}</blockquote>
              <figcaption className="praise__source">
                {blurb.name} <span>&middot; {blurb.source}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
