/* eslint-disable */
// Delivered by Originkit · stack: nextjs · styling: tailwind
"use client";

// KRYV-NEXUS Technologies footer using the Originkit Vane Footer (footer-05) template
// Structure kept identical; company details swapped to KRYV-NEXUS Technologies.
import FooterBg from "@/components/originkit/ui/footer-05/footer-bg";
import Wordmark from "@/components/originkit/ui/footer-05/wordmark";

const cols = [
  { label: "Company", links: ["About", "Team", "Projects", "Live Time", "Contact"] },
  { label: "Developers", links: ["Krynara-OS", "Kryvnox VPN", "KryvHive / KryvGrid", "Privacy Research", "Kryvnex Browser"] },
  { label: "Resources", links: ["GitHub Org", "GitHub Emmad", "GitHub Vineeta", "WhatsApp", "Discord"] },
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
            <a className="vfoot-brand" href="/" aria-label="KRYV-NEXUS home">KRYV-NEXUS</a>
            <p className="vfoot-pitch">
              Privacy-first, Open-source ecosystem. Innovation doesn't stop at borders.
            </p>
            <ul className="vfoot-social">
              <li><a href="https://github.com/KryvNexus-Technologies" target="_blank" rel="noopener" aria-label="KRYV-NEXUS on GitHub"><img src="/assets/github-logo.svg" alt="GitHub" width="24" height="24" /></a></li>
              <li><a href="https://discord.gg/ZFPyKPnS8S" target="_blank" rel="noopener" aria-label="KRYV-NEXUS Discord">Discord</a></li>
              <li><a href="https://wa.me/923405355343" target="_blank" rel="noopener" aria-label="KRYV-NEXUS WhatsApp">WhatsApp</a></li>
            </ul>
          </div>
          <nav className="vfoot-cols" aria-label="Footer">
            {cols.map((col) => (
              <ul key={col.label} aria-label={col.label}>
                {col.links.map((l) => (
                  <li key={l}><a href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}>{l}</a></li>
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
            <span className="lbl" style={{ left: 4, top: "calc(6% - 18px)" }}>KRYV</span>
          </div>
        </div>
        <div className="vfoot-bottom">
          <span>© 2026 KRYV-NEXUS Technologies. All rights reserved.</span>
          <nav aria-label="Legal">
            <a href="#home">Privacy</a>
            <a href="#home">Terms</a>
            <a href="#home">Cookies</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
