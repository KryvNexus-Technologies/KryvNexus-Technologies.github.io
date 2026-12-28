import { useState } from "react";
import "./App.css";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#team", label: "Team" },
  { href: "#projects", label: "Projects" },
  { href: "#clocks", label: "Live Time" },
  { href: "#links", label: "Contact" },
];

function Nav() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 text-xl font-bold tracking-tighter text-green-400">
          KRYV<span className="text-white">-NEXUS</span>
        </a>
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="text-xs text-gray-500 hidden md:block">KRYV-NEXUS Technologies</div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,CnRoZQ==')] opacity-5 pointer-events-none" />
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-mono tracking-widest uppercase mb-6">
          KRYV-NEXUS Technologies
        </span>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
          Privacy-first, <br />
          Open-source ecosystem.
        </h1>
        <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
          Innovation doesn't stop at borders. Built in Islamabad / Rawalpindi, Pakistan.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#projects" className="px-8 py-3 bg-green-500 hover:bg-green-400 text-black font-bold rounded-lg transition-colors">
            View Projects
          </a>
          <a href="https://github.com/KryvNexus-Technologies" target="_blank" rel="noopener noreferrer" className="px-8 py-3 border border-gray-600 text-white hover:bg-white/10 rounded-lg transition-colors">
            GitHub Org
          </a>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { number: "5", label: "Projects" },
    { number: "Bootloader", label: "Tested" },
    { number: "Kernel", label: "Tested" },
    { number: "Co-led", label: "Team" },
    { number: "Privacy", label: "Focus" },
  ];
  return (
    <section className="bg-gray-900 border-y border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label} className="p-4">
              <span className="text-2xl md:text-3xl font-bold text-green-400 block mb-1">{s.number}</span>
              <span className="text-sm text-gray-400 uppercase tracking-wider">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 bg-black">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-8">About KRYV-NEXUS Technologies</h2>
        <p className="text-gray-300 leading-relaxed mb-6">
          Build fast, private, understandable, useful technology. No telemetry, no ads, no spying.
          Local-first, offline-first. Made in Pakistan, for Pakistan, aiming beyond borders.
        </p>
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 mt-8">
          <p className="text-gray-300 mb-2">
            <strong className="text-white">Location:</strong> Islamabad / Rawalpindi, Pakistan
          </p>
          <p className="text-gray-300">
            <strong className="text-white">Founded:</strong> 2026
          </p>
        </div>
      </div>
    </section>
  );
}

function Team() {
  const members = [
    {
      avatar: "E",
      name: "Emmad Safdar",
      role: "Founder & Co-Lead",
      location: "Pakistan",
      bio: "Co-Lead of KRYV-NEXUS Technologies. Role: Bold engineering, bottom layer, systems.",
      owns: "Krynara-OS Core (bootloader, kernel, Buildroot), Gateway / Core / Firewall, performance.",
      github: "https://github.com/emmadleo9",
    },
    {
      avatar: "V",
      name: "Vineeta Arya",
      role: "Co-Lead",
      location: "India",
      bio: "Teen indie developer from India. Joined Dec 2026. Role: Art + Design + Upper Layer, sharp eye for UI.",
      owns: "Upper Layer apps, design system, preinstall research, user experience.",
      github: "https://github.com/vinnu8",
    },
  ];
  return (
    <section id="team" className="py-20 bg-gray-900 border-y border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Team</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Co-led by two builders proving innovation doesn't stop at borders.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          {members.map((m) => (
            <div key={m.name} className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-green-500/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center text-green-400 text-xl font-bold mb-4">
                {m.avatar}
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{m.name}</h3>
              <p className="text-green-400 text-sm font-medium mb-3">{m.role}</p>
              <p className="text-gray-400 text-sm mb-3">{m.bio}</p>
              <p className="text-gray-500 text-xs mb-4">
                <strong>Owns:</strong> {m.owns}
              </p>
              <p className="text-gray-500 text-sm mb-4">
                <strong>Location:</strong> {m.location}
              </p>
              <a href={m.github} target="_blank" rel="noopener noreferrer" className="text-sm text-green-400 hover:text-green-300 underline underline-offset-2">
                GitHub →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      title: "Krynara-OS",
      status: "FEATURED · IN DEVELOPMENT",
      statusColor: "text-green-400",
      desc: "Privacy-first operating system built from scratch. Bootloader, kernel, gateway, firewall.",
      tags: ["OS", "Bootloader", "Kernel", "Rust", "Buildroot"],
    },
    {
      title: "Kryvnox VPN",
      status: "IN DEVELOPMENT",
      statusColor: "text-yellow-400",
      desc: "WireGuard-based VPN client focused on privacy and simplicity.",
      tags: ["VPN", "WireGuard", "Networking", "Go"],
    },
    {
      title: "KryvHive / KryvGrid",
      status: "CONCEPT",
      statusColor: "text-blue-400",
      desc: "Distributed computing grid and hive-mind task orchestration.",
      tags: ["Distributed", "Grid", "Concept", "Rust"],
    },
    {
      title: "Privacy Network Research",
      status: "RESEARCH",
      statusColor: "text-purple-400",
      desc: "Research into privacy-preserving network protocols and anonymity.",
      tags: ["Research", "Privacy", "Cryptography"],
    },
    {
      title: "Kryvnex Browser",
      status: "IN DEVELOPMENT",
      statusColor: "text-yellow-400",
      desc: "Privacy-first web browser with built-in tracker and ad blocking.",
      tags: ["Browser", "Privacy", "TypeScript", "Electron"],
    },
  ];
  return (
    <section id="projects" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article key={p.title} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-green-500/50 transition-colors">
              <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded bg-green-500/10 ${p.statusColor} mb-4 block`}>
                {p.status}
              </span>
              <h3 className="text-xl font-bold text-white mb-3">{p.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="text-[10px] px-2 py-1 rounded border border-gray-700 bg-gray-800 text-gray-400">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function getTimeInTz(offsetMinutes: number) {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + offsetMinutes * 60000);
}

function Clocks() {
  const [time1, setTime1] = useState<string>("--:--:--");
  const [time2, setTime2] = useState<string>("--:--:--");

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const interval = setInterval(() => {
    const t1 = getTimeInTz(300);
    const t2 = getTimeInTz(330);
    setTime1(`${String(t1.getHours()).padStart(2, "0")}:${String(t1.getMinutes()).padStart(2, "0")}:${String(t1.getSeconds()).padStart(2, "0")}`);
    setTime2(`${String(t2.getHours()).padStart(2, "0")}:${String(t2.getMinutes()).padStart(2, "0")}:${String(t2.getSeconds()).padStart(2, "0")}`);
  }, 1000);

  return (
    <section id="clocks" className="py-20 bg-gray-900 border-y border-gray-800">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Live Time Across Borders</h2>
        <p className="text-gray-400 mb-12">Two teen builders, two time zones, one shared vision.</p>
        <div className="grid md:grid-cols-2 gap-8 justify-center max-w-md mx-auto">
          <div className="bg-black border border-green-500/30 rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-green-500/5 blur-xl -z-10" />
            <div className="relative">
              <h3 className="text-xl font-bold text-green-400 mb-1">Emmad Safdar</h3>
              <p className="text-gray-400 text-sm mb-6">Pakistan — PKT (UTC+5)</p>
              <div className="text-4xl font-mono font-bold text-white mb-2">{time1}</div>
            </div>
          </div>
          <div className="bg-black border border-blue-500/30 rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-500/5 blur-xl -z-10" />
            <div className="relative">
              <h3 className="text-xl font-bold text-blue-400 mb-1">Vineeta Arya</h3>
              <p className="text-gray-400 text-sm mb-6">India — IST (UTC+5:30)</p>
              <div className="text-4xl font-mono font-bold text-white mb-2">{time2}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Links() {
  const links = [
    {
      icon: "✉️",
      title: "Email",
      url: "mailto:contact@kryvnexus.dev",
      label: "contact@kryvnexus.dev",
    },
    {
      icon: "💬",
      title: "WhatsApp",
      url: "https://wa.me/923405355343",
      label: "+92 340 5355343",
      external: true,
    },
    {
      icon: "🎮",
      title: "Discord Server",
      url: "https://discord.gg/ZFPyKPnS8S",
      label: "discord.gg/ZFPyKPnS8S",
      external: true,
    },
    {
      icon: "🐙",
      title: "GitHub Org",
      url: "https://github.com/KryvNexus-Technologies",
      label: "github.com/KryvNexus-Technologies",
      external: true,
    },
    {
      icon: "👤",
      title: "GitHub (Emmad)",
      url: "https://github.com/emmadleo9",
      label: "github.com/emmadleo9",
      external: true,
    },
    {
      icon: "👩",
      title: "GitHub (Vineeta)",
      url: "https://github.com/vinnu8",
      label: "github.com/vinnu8",
      external: true,
    },
  ];
  return (
    <section id="links" className="py-20 bg-black">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Contact & Links</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {links.map((l) => (
            <a
              key={l.title}
              href={l.url}
              target={l.external ? "_blank" : undefined}
              rel={l.external ? "noopener noreferrer" : undefined}
              className="flex items-center gap-4 p-4 bg-gray-900 border border-gray-800 rounded-xl hover:border-green-500/50 hover:bg-green-500/5 transition-colors"
            >
              <span className="text-2xl">{l.icon}</span>
              <div>
                <div className="text-sm font-medium text-gray-300">{l.title}</div>
                <div className="text-xs text-gray-500 truncate max-w-xs">{l.label}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        <div className="text-gray-400">
          © {new Date().getFullYear()} KRYV-NEXUS Technologies. All rights reserved.
        </div>
        <div className="flex gap-6 text-gray-500">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#team" className="hover:text-white transition-colors">Team</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#links" className="hover:text-white transition-colors">Contact</a>
        </div>
        <div className="flex gap-4 text-gray-500">
          <a href="https://github.com/KryvNexus-Technologies" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">
            GitHub
          </a>
          <a href="https://discord.gg/ZFPyKPnS8S" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
            Discord
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("#home");

  const handleScroll = () => {
    const sections = ["#home", "#about", "#team", "#projects", "#clocks", "#links"];
    for (const section of sections) {
      const el = document.querySelector(section);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) {
          setActiveSection(section);
          break;
        }
      }
    }
  };

  // eslint-disable-next-line react-hooks/rules-of-hooks
  window.addEventListener("scroll", handleScroll);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-green-500/30">
      <Nav />
      <main>
        <Hero />
        <Stats />
        <About />
        <Team />
        <Projects />
        <Clocks />
        <Links />
        <Footer />
      </main>
    </div>
  );
}
