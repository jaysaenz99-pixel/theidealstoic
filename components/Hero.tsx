import BookMockup from "./BookMockup";
import {
  AUDIOBOOK,
  AUDIOBOOK_ALT,
  BARNES_NOBLE,
  BUY_LABEL,
  BUY_URL,
} from "@/lib/book";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div>
          <p className="eyebrow" data-reveal>
            Available now
          </p>

          <h1
            className="hero__title"
            data-reveal
            style={{ "--reveal-delay": "60ms" } as React.CSSProperties}
          >
            Christ
            <br />
            the Ideal Stoic
          </h1>

          <p
            className="hero__tagline"
            data-reveal
            style={{ "--reveal-delay": "140ms" } as React.CSSProperties}
          >
            Stoicism gives us a vision.
            <br />
            Christ gives us a face.
          </p>

          <p
            className="hero__author"
            data-reveal
            style={{ "--reveal-delay": "220ms" } as React.CSSProperties}
          >
            Jay Saenz, MD
          </p>

          <div
            className="hero__actions"
            data-reveal
            style={{ "--reveal-delay": "300ms" } as React.CSSProperties}
          >
            <a
              href={BUY_URL}
              className="btn btn--solid"
              target="_blank"
              rel="noopener"
            >
              {BUY_LABEL}
            </a>
            <a
              href={AUDIOBOOK.url}
              className="btn"
              target="_blank"
              rel="noopener"
            >
              Listen to the audiobook
            </a>
            <a href="#notify" className="link-quiet">
              Read the introduction
            </a>
          </div>

          <p
            className="hero__also"
            data-reveal
            style={{ "--reveal-delay": "360ms" } as React.CSSProperties}
          >
            Also at{" "}
            <a href={BARNES_NOBLE.url} target="_blank" rel="noopener">
              {BARNES_NOBLE.label}
            </a>
            . Audiobook also on{" "}
            <a href={AUDIOBOOK_ALT.url} target="_blank" rel="noopener">
              {AUDIOBOOK_ALT.label}
            </a>
            .
          </p>
        </div>

        <BookMockup />
      </div>
    </section>
  );
}
