import { useRef, useState } from "react";
import { Expand } from "lucide-react";
import type { SiteCopy } from "../i18n";

export function ScreenshotShowcase({ copy }: { copy: SiteCopy }) {
  const [index, setIndex] = useState(0);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const tabs = copy.showcaseTabs;
  const screen = tabs[index];
  const src = `./screens/${screen.id}.png`;

  return (
    <section
      className="showcase"
      id="screens"
      aria-labelledby="gallery-heading"
    >
      <div className="gallery-head">
        <h2 id="gallery-heading">{copy.showcaseHeading}</h2>
        <div
          className="tabs"
          role="tablist"
          aria-label={copy.showcaseControlsLabel}
        >
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              id={`stage-tab-${tab.id}`}
              ref={(el) => {
                buttons.current[i] = el;
              }}
              role="tab"
              aria-controls="screen-panel"
              aria-selected={i === index}
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
              onKeyDown={(event) => {
                const next = {
                  ArrowRight: (i + 1) % tabs.length,
                  ArrowLeft: (i + tabs.length - 1) % tabs.length,
                  Home: 0,
                  End: tabs.length - 1,
                }[event.key];
                if (next === undefined) return;
                event.preventDefault();
                setIndex(next);
                buttons.current[next]?.focus();
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <figure
        id="screen-panel"
        role="tabpanel"
        aria-labelledby={`stage-tab-${screen.id}`}
      >
        <a
          className="screen-canvas"
          href={src}
          target="_blank"
          rel="noreferrer"
          aria-label={screen.caption}
        >
          {tabs.map((tab) => (
            <img
              key={tab.id}
              className="stage-image"
              src={`./screens/${tab.id}.png`}
              alt=""
              aria-hidden="true"
              data-active={tab.id === screen.id}
              loading="lazy"
            />
          ))}
          <span className="expand">
            <Expand size={18} aria-hidden="true" />
          </span>
        </a>
        <figcaption>{screen.caption}</figcaption>
      </figure>
    </section>
  );
}
