import { useState } from "react";
import FooterBg from "@/components/originkit/ui/footer-05/footer-bg";
import Wordmark from "@/components/originkit/ui/footer-05/wordmark";
import "./App.css";

const outputs: Record<string, string> = {
  about: "KRYV-NEXUS Technologies. Privacy-first, open-source ecosystem. Innovation doesn't stop at borders. No telemetry, no ads, local-first, offline-first.",
  projects: "Krynara-OS, Kryvnox VPN, Orion",
  team: "Emmad Safdar, Founder & Co-Lead, Pakistan, bottom layer. Vineeta Arya, Co-Lead, India, design and upper layer.",
  status: "Bootloader done, Kernel done, Buildroot done, ISO boots to login.",
  contact: "GitHub github.com/KryvNexus-Technologies",
  help: "Available commands: help, about, projects, team, status, contact, clear",
};

function Terminal() {
  const [lines, setLines] = useState<string[]>(["kryv@nexus: ~  type 'help'"]);
  const [input, setInput] = useState("");
  const run = (cmd: string) => {
    const c = cmd.trim().toLowerCase();
    if (c === "clear") { setLines([]); return; }
    const out = outputs[c];
    setLines((l) => [...l, `$ ${c}`, out ?? "command not found, type help"]);
  };
  const click = (c: string) => run(c);
  return (
    <div className="term">
      <div className="term-bar">kryv@nexus: ~</div>
      <div className="term-body">
        {lines.map((l, i) => <div key={i}>{l}</div>)}
        <div className="term-cmds">
          {Object.keys(outputs).concat("clear").map((c) => (
            <button key={c} onClick={() => click(c)}>{c}</button>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); run(input); setInput(""); }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="type command..." />
        </form>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="app">
      <header className="hdr"><img src="/logo.png" alt="KRYV-NEXUS" className="logo" /></header>
      <section className="hero">
        <FooterBg />
        <div className="hero-text"><Wordmark /></div>
        <Terminal />
      </section>
      <section className="sec" id="about"><h2>About</h2><p>Privacy-first, open-source ecosystem. Innovation doesn't stop at borders.</p></section>
      <section className="sec" id="projects"><h2>Projects</h2>
        <div className="cards">
          <div className="card"><h3>Krynara-OS</h3><p>privacy OS for 2GB RAM devices, in development</p></div>
          <div className="card"><h3>Kryvnox VPN</h3><p>Free. Private. We Never Watch You. 3 hops, 3 protocols, 3 countries</p></div>
          <div className="card"><h3>Orion</h3><p>local-first AI</p></div>
        </div>
      </section>
      <section className="sec" id="team"><h2>Team</h2>
        <div className="cards">
          <div className="card"><h3>Emmad Safdar</h3><p>Founder & Co-Lead, Pakistan, bottom layer</p></div>
          <div className="card"><h3>Vineeta Arya</h3><p>Co-Lead, India, design and upper layer</p></div>
        </div>
      </section>
      <footer className="foot">© 2026 KRYV-NEXUS Technologies. Innovation doesn't stop at borders.</footer>
    </div>
  );
}
