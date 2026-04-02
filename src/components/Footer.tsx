import type { CSSProperties } from "react";
import Link from "next/link";
import stylesModule from "@/components/Footer.module.css";

const styles: Record<string, CSSProperties> = {
  footer: {
    background: "#0a0a0a",
    color: "#fff",
    padding: "0 40px 40px",
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  },
  divider: {
    width: "100%",
    height: "0.5px",
    background: "rgba(255,255,255,0.1)",
    marginBottom: "40px",
  },
  inner: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "60px",
    gap: "40px",
  },
  left: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  name: {
    fontSize: "18px",
    fontWeight: 400,
    letterSpacing: "-0.01em",
    color: "#fff",
    fontStyle: "italic",
  },
  tagline: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: "16px",
    lineHeight: 1.65,
    color: "rgba(255,255,255,0.35)",
    maxWidth: "380px",
    margin: 0,
  },
  links: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    alignItems: "flex-end",
    paddingTop: "4px",
  },
  link: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.5)",
    textDecoration: "none",
    letterSpacing: "0.01em",
  },
  bottom: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
  },
  copy: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.2)",
    letterSpacing: "0.02em",
  },
  socials: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  socialLink: {
    color: "rgba(255,255,255,0.25)",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    transition: "color 0.2s ease",
  },
  iconImage: {
    display: "block",
    width: "auto",
    height: "16px",
    objectFit: "contain",
  },
  xhsWordmark: {
    display: "block",
    width: "26px",
    height: "16px",
  },
  dot: {
    color: "rgba(255,255,255,0.1)",
    fontSize: "12px",
  },
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <div style={styles.divider} />

      <div style={styles.inner}>
        <div style={styles.left}>
          <span style={styles.name}>Luoooo yan.</span>
          <p style={styles.tagline}>
            Exploring how to create a more human touch
            <br />
            through creativity and technology.
          </p>
        </div>

        <div style={styles.links}>
          <Link className={stylesModule.link} href="/" style={styles.link}>
            Work
          </Link>
          <Link className={stylesModule.link} href="/profile" style={styles.link}>
            Profile
          </Link>
          <Link className={stylesModule.link} href="/about" style={styles.link}>
            About
          </Link>
        </div>
      </div>

      <div style={styles.bottom}>
        <span style={styles.copy}>© {year} Luoooo yan.</span>

        <div style={styles.socials}>
          <a
            aria-label="X"
            className={stylesModule.socialLink}
            href="https://x.com/Design_xxz"
            rel="noreferrer"
            style={styles.socialLink}
            target="_blank"
          >
            <svg fill="currentColor" height="16" viewBox="0 0 24 24" width="16">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

          <span style={styles.dot}>·</span>

          <a
            aria-label="小红书"
            className={stylesModule.socialLink}
            href="https://xhslink.com/m/2saGX9sfqPd"
            rel="noreferrer"
            style={styles.socialLink}
            target="_blank"
          >
            <svg
              fill="currentColor"
              height="16"
              preserveAspectRatio="xMidYMid meet"
              style={styles.xhsWordmark}
              viewBox="0 0 170.888 60"
              width="26"
            >
              <path d="M138.546 0H127.418V3.99527H119.585V15.2009H127.678V25.3631H115.434V36.7764H127.055V60L138.884 59.9797V37.4063L158.81 37.614L159.225 51.3104H148.222L151.957 59.9797C151.957 59.9797 156.315 60.0253 162.749 59.9797C169.183 59.9341 170.427 52.7626 170.427 52.7626C170.427 52.7626 171.464 39.6893 170.427 32.7373C169.389 25.7852 157.148 25.5775 157.148 25.5775C157.148 25.5775 156.939 29.7281 157.148 17.6917C157.357 5.65518 146.564 3.99527 146.564 3.99527H138.546V0ZM138.884 25.3631H146.77V15.2009H138.884V25.3631Z" />
              <path d="M160.025 14.5559C160.025 14.5559 158.514 1.47754 167.263 4.3617C174.345 6.692 170.53 18.2101 160.025 14.5559Z" />
              <path d="M11.5181 15.2009H0.675448L0 44.0459L3.99527 55.4627C6.06739 52.261 7.93861 48.9336 9.59811 45.4998C12.2948 39.8953 11.5181 15.2009 11.5181 15.2009Z" />
              <path d="M40.1554 15.2009H50.9963L51.6717 44.0459L47.6782 55.4627C45.606 52.261 43.7348 48.9336 42.0753 45.4998C39.3769 39.8953 40.1554 15.2009 40.1554 15.2009Z" />
              <path d="M31.1803 0.673755H20.1807L19.9747 50.6923H11.6211L15.4086 59.6099C18.8147 60.1048 22.2744 60.1048 25.6805 59.6099C31.1803 58.7808 31.1803 52.7626 31.1803 52.7626V0.673755Z" />
              <path d="M66.8693 0.673755H78.4954L71.2361 16.0317L82.2357 16.4455L73.0986 35.331H81.2023L78.5005 44.4613H65.0118C58.9885 44.4613 60.8511 39.2739 60.8511 39.2739L66.8693 25.5775H60.6518C55.2482 25.5775 57.95 19.5593 57.95 19.5593L66.8693 0.673755Z" />
              <path d="M76.8355 48.612H58.1577L54.2148 59.9797H72.2695L76.8355 48.612Z" />
              <path d="M112.322 3.99527H86.3813V15.2009H93.6441V50.2719H83.0598L77.6647 59.9797H116.263V50.2719H105.057V15.2009H112.322V3.99527Z" />
            </svg>
          </a>

          <span style={styles.dot}>·</span>

          <a
            aria-label="Email"
            href="mailto:dimply7667@gmail.com"
            className={stylesModule.socialLink}
            style={styles.socialLink}
          >
            <svg
              fill="none"
              height="16"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.6"
              viewBox="0 0 24 24"
              width="16"
            >
              <rect height="16" rx="2" width="20" x="2" y="4" />
              <path d="M2 7l10 7 10-7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
