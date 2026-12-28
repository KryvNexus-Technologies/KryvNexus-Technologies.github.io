/* eslint-disable */
// Delivered by Originkit · stack: nextjs · styling: tailwind
"use client";

// Pasted from the "This footer section" project's Home: the footer with the glowing hourglass light and the
// animated wordmark. Styles in ./vane-footer.css (scoped under .vfoot).
import FooterBg from "@/components/originkit/ui/footer-05/footer-bg";
import Wordmark from "@/components/originkit/ui/footer-05/wordmark";

const cols = [
  { label: "Company", links: ["About", "Partners", "Careers", "Contact", "Press"] },
  { label: "Developers", links: ["Documentation", "System status", "Changelog", "API reference", "Guides"] },
  { label: "Resources", links: ["Talk to sales", "Research", "Updates", "Support", "Blog"] },
];

export default function VaneFooter() {
  return (
    <footer className="vfoot" aria-label="Site footer">
      <link
        rel="stylesheet"
        precedence="default"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap"
      />
      <FooterBg />
      <div className="vfoot-wrap">
        <div className="vfoot-top">
          <div>
            <a className="vfoot-brand" href="/" aria-label="Vane home">Vane</a>
            <p className="vfoot-pitch">
              The payments layer for modern finance teams. Route, protect and settle every transaction in real time.
            </p>
            <ul className="vfoot-social">
              <li><a href="https://x.com" target="_blank" rel="noopener" aria-label="Vane on X">X</a></li>
              <li><a href="https://www.linkedin.com" target="_blank" rel="noopener" aria-label="Vane on LinkedIn">LinkedIn</a></li>
              <li><a href="https://github.com" target="_blank" rel="noopener" aria-label="Vane on GitHub"><img src="/assets/github-logo.svg" alt="GitHub" width="24" height="24" /></a></li>
            </ul>
          </div>
          <nav className="vfoot-cols" aria-label="Footer">
            {cols.map((col) => (
              <ul key={col.label} aria-label={col.label}>
                {col.links.map((l) => (
                  <li key={l}><a href="#work-section">{l}</a></li>
                ))}
              </ul>
            ))}
          </nav>
        </div>
        <div className="vfoot-stage" aria-hidden="true">
          <Wordmark />
          <div className="vfoot-guides">
            <div className="h" />
            <span className="tick" style={{ left: 0, top: "6%" }} />
            <span className="tick" style={{ left: "100%", top: "6%" }} />
            <span className="lbl" style={{ left: 4, top: "calc(6% - 18px)" }}>1.875</span>
          </div>
        </div>
        <div className="vfoot-bottom">
          <span>© 2026 Vane Labs. All rights reserved.</span>
          <nav aria-label="Legal">
            <a href="#work-section">Privacy</a>
            <a href="#work-section">Terms</a>
            <a href="#work-section">Cookies</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
