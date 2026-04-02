/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";

type Logo =
  | { type: "text"; name: string }
  | { type: "img"; name: string; src: string };

const LOGOS: Logo[] = [
  { type: "text", name: "AdventureX" },
  { type: "text", name: "Nami Living" },
  { type: "text", name: "Studio Verse" },
  { type: "text", name: "CYTE.Ai" },
  { type: "text", name: "Dreamoo" },
  { type: "text", name: "EnOS™" },
  { type: "text", name: "TikTok" },
  { type: "text", name: "E2-Land" },
];

const DOUBLED = [...LOGOS, ...LOGOS];

export default function LogoMarquee() {
  return (
    <section style={s.section}>
      <p style={s.label}>Trusted by</p>

      <div
        aria-label="Trusted by brand marquee"
        className="logo-marquee-wrapper"
        role="group"
        style={s.wrapper}
        tabIndex={0}
      >
        <div className="logo-marquee-track" style={s.track}>
          {DOUBLED.map((logo, index) => (
            <div className="logo-marquee-item" key={`${logo.name}-${index}`} style={s.item}>
              {logo.type === "img" ? (
                <img alt={logo.name} src={logo.src} style={s.img} />
              ) : (
                <span style={s.wordmark}>{logo.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes logo-marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .logo-marquee-track {
          animation: logo-marquee-scroll 28s linear infinite;
        }

        .logo-marquee-track:hover {
          animation-play-state: paused;
        }

        .logo-marquee-wrapper:focus-within .logo-marquee-track {
          animation-play-state: paused;
        }

        .logo-marquee-wrapper:focus-visible {
          outline: 1px solid rgba(255,255,255,0.18);
          outline-offset: 6px;
        }

        .logo-marquee-item img,
        .logo-marquee-item span {
          transition:
            opacity 220ms ease,
            transform 220ms ease,
            filter 220ms ease,
            color 220ms ease;
        }

        .logo-marquee-item {
          transition:
            border-color 220ms ease,
            transform 220ms ease,
            background-color 220ms ease;
        }

        .logo-marquee-item:hover img,
        .logo-marquee-item:hover span {
          opacity: 0.92 !important;
          transform: translateY(-1px);
        }

        .logo-marquee-item:hover {
          border-right-color: rgba(255,255,255,0.14);
          background: rgba(255,255,255,0.018);
        }

        @media (prefers-reduced-motion: reduce) {
          .logo-marquee-track {
            animation: none;
          }

          .logo-marquee-item,
          .logo-marquee-item img,
          .logo-marquee-item span {
            transition: none;
          }

          .logo-marquee-item:hover img,
          .logo-marquee-item:hover span {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}

const s: Record<string, CSSProperties> = {
  section: {
    background: "#0a0a0a",
    padding: "48px 0",
  },
  label: {
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    fontSize: "10px",
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.2)",
    textAlign: "center",
    marginBottom: "32px",
  },
  wrapper: {
    width: "100%",
    overflow: "hidden",
    WebkitMaskImage:
      "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
    maskImage:
      "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
  },
  track: {
    display: "flex",
    width: "max-content",
  },
  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0 48px",
    height: "56px",
    borderRight: "0.5px solid rgba(255,255,255,0.06)",
    flexShrink: 0,
    cursor: "default",
  },
  img: {
    height: "20px",
    width: "auto",
    opacity: 0.28,
    filter: "brightness(0) invert(1)",
  },
  wordmark: {
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    fontSize: "14px",
    fontWeight: 500,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.34)",
    opacity: 0.78,
    whiteSpace: "nowrap",
  },
};
