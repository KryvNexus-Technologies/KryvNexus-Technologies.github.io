import Footer05 from "@/components/originkit/footer-05";
import "./App.css";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#team", label: "Team" },
  { href: "#projects", label: "Projects" },
  { href: "#status", label: "Status" },
  { href: "#research", label: "Research" },
  { href: "#skills", label: "Skills" },
  { href: "#links", label: "Links" },
];

function Nav() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-green-400/20 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 text-xl font-bold tracking-tighter text-[#4ade80] font-mono">
          KRYV<span className="text-white">-NEXUS</span>
        </a>
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-gray-400 hover:text-[#4ade80] transition-colors font-mono"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="text-xs text-gray-500 hidden md:block font-mono">KRYV-NEXUS Technologies</div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505]">
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <span className="inline-block px-4 py-1.5 rounded border border-[#4ade80]/30 bg-[#4ade80]/10 text-[#4ade80] text-xs font-mono tracking-widest uppercase mb-6">
          KRYV-NEXUS Technologies
        </span>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight font-mono">
          Privacy-first, <br />
          Open-source ecosystem.
        </h1>
        <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto font-mono">
          Innovation doesn't stop at borders. Built in Islamabad / Rawalpindi, Pakistan.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#projects" className="px-8 py-3 bg-[#4ade80] hover:bg-[#4ade80]/90 text-black font-bold rounded-none transition-colors font-mono border border-transparent">
            View Projects
          </a>
          <a href="https://github.com/KryvNexus-Technologies" target="_blank" rel="noopener noreferrer" className="px-8 py-3 border border-[#4ade80] text-[#4ade80] hover:bg-[#4ade80]/10 rounded-none transition-colors font-mono">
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
    <section className="bg-[#050505] border-y border-[#4ade80]/20 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label} className="p-4 border border-[#4ade80]/10">
              <span className="text-2xl md:text-3xl font-bold text-[#4ade80] block mb-1 font-mono">{s.number}</span>
              <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 bg-[#050505]">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-8 font-mono">About KRYV-NEXUS Technologies</h2>
        <p className="text-gray-300 leading-relaxed mb-6 font-mono">
          Build fast, private, understandable, useful technology. No telemetry, no ads, no spying. Local-first, offline-first. Made in Pakistan, for Pakistan, aiming beyond borders.
        </p>
        <div className="bg-[#0a0a0a] border border-[#4ade80]/20 rounded-none p-6 mt-8">
          <p className="text-gray-300 mb-2 font-mono">
            <strong className="text-[#4ade80]">Location:</strong> Islamabad / Rawalpindi, Pakistan
          </p>
          <p className="text-gray-300 font-mono">
            <strong className="text-[#4ade80]">Founded:</strong> 2026
          </p>
        </div>
      </div>
    </section>
  );
}

function Team() {
  const members = [
    {
      name: "Emmad Safdar",
      role: "Founder & Co-Lead",
      location: "Pakistan",
      bio: "Co-Lead of KRYV-NEXUS Technologies. Role: Bold engineering, bottom layer, systems.",
      owns: "Krynara-OS Core (bootloader, kernel, Buildroot), Gateway / Core / Firewall, performance.",
      github: "https://github.com/emmadleo9",
    },
    {
      name: "Vineeta Arya",
      role: "Co-Lead",
      location: "India",
      bio: "Teen indie developer from India. Joined Dec 2026. Role: Art + Design + Upper Layer, sharp eye for UI.",
      owns: "Upper Layer apps, design system, preinstall research, user experience.",
      github: "https://github.com/vinnu8",
    },
  ];
  return (
    <section id="team" className="py-20 bg-[#0a0a0a] border-y border-[#4ade80]/20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-8 text-center font-mono">Team</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto font-mono">
          Two teen builders from Pakistan and India proving innovation doesn't stop at borders.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {members.map((m) => (
            <div key={m.name} className="border border-[#4ade80]/20 rounded-none p-6 hover:border-[#4ade80] transition-colors group">
              <h3 className="text-xl font-bold text-[#4ade80] mb-1 font-mono">{m.name}</h3>
              <p className="text-gray-400 text-sm font-medium mb-3 font-mono">{m.role}</p>
              <p className="text-gray-300 text-sm mb-3 font-mono">{m.bio}</p>
              <p className="text-gray-500 text-xs mb-4 font-mono">
                <strong className="text-[#4ade80]">Owns:</strong> {m.owns}
              </p>
              <p className="text-gray-500 text-sm mb-4 font-mono">
                <strong className="text-[#4ade80]">Location:</strong> {m.location}
              </p>
              <a href={m.github} target="_blank" rel="noopener noreferrer" className="text-sm text-[#4ade80] hover:text-white underline underline-offset-2 font-mono">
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
      desc: "Privacy-focused operating system. Like Windows / Android, but ours. Run on ANY device, even old weak devices: 2GB RAM / 16GB storage minimum. Privacy-first, open-source, local-first, offline-first, firewall=on by default, no telemetry.",
      tags: ["OS", "Bootloader", "Kernel", "Buildroot", "Rust"],
      featured: true,
    },
    {
      title: "Kryvnox VPN",
      status: "IN DEVELOPMENT",
      desc: "Fast, secure VPN focused on practical privacy. Built around WireGuard for low overhead, strong performance, everyday use. Experimental Flutter client, ARMv7 / ARM64 builds.",
      tags: ["VPN", "WireGuard", "Networking", "Flutter"],
    },
    {
      title: "KryvHive / KryvGrid",
      status: "CONCEPT",
      desc: "Take dead / old devices and make them work together as one swarm. Lots of small old devices = one super-computer. RAM Pool + Storage Pool. Public name: KRYVHIVE, Engine inside: KRYVGRID. Show as CONCEPT, not launched.",
      tags: ["Concept", "Swarm", "Grid", "Distributed"],
    },
    {
      title: "Privacy Network Research",
      status: "RESEARCH",
      desc: "Original research: Does VPN alone protect identity? Topics: DNS leaks, fingerprinting after tunnel, volunteer mesh networks, MAC vs IMEI, Responsible systems.",
      tags: ["Research", "Privacy", "DNS", "Fingerprinting"],
    },
    {
      title: "Kryvnex Browser",
      status: "IN DEVELOPMENT",
      desc: "Privacy-first web browser built for the Krynara-OS ecosystem. No telemetry, no ads, no tracking. Local-first, offline-capable where possible.",
      tags: ["Browser", "Privacy", "TypeScript", "Electron"],
    },
  ];
  return (
    <section id="projects" className="py-20 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-8 text-center font-mono">Projects</h2>
        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <article key={p.title} className={`border border-[#4ade80]/20 rounded-none p-6 hover:border-[#4ade80] transition-colors ${p.featured ? "lg:col-span-2 border-[#4ade80]/40" : ""}`}>
              <span className="text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-none border border-[#4ade80]/30 bg-[#4ade80]/10 text-[#4ade80] mb-4 block font-mono">
                {p.status}
              </span>
              <h3 className="text-xl font-bold text-white mb-3 font-mono">{p.title}</h3>
              <p className="text-gray-400 text-sm mb-4 font-mono leading-relaxed">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="text-[10px] px-2 py-1 rounded-none border border-[#4ade80]/30 bg-[#4ade80]/10 text-[#4ade80] text-xs font-mono">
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

function StatusTracker() {
  const steps = [
    { num: "0", label: "Folder + README", done: true },
    { num: "1", label: "Bootloader — GRUB2, dual UEFI + BIOS, QEMU BIOS PASS + UEFI PASS", done: true },
    { num: "2", label: "Kernel — NEXT", done: false },
    { num: "3", label: "Buildroot — NEXT", done: false },
    { num: "4", label: "Integration + QEMU full boot — NEXT", done: false },
  ];
  return (
    <section id="status" className="py-20 bg-[#0a0a0a] border-y border-[#4ade80]/20">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-8 text-center font-mono">Krynara-OS Status Tracker</h2>
        <div className="space-y-4">
          {steps.map((s) => (
            <div key={s.num} className="flex items-center gap-4 border-b border-[#4ade80]/10 pb-4 font-mono">
              <span className={`w-8 text-center ${s.done ? "text-[#4ade80]" : "text-gray-600"}`}>
                {s.done ? "✅" : "⏳"}
              </span>
              <span className="text-sm text-gray-300">{s.num}</span>
              <span className="text-sm text-gray-300">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Research() {
  const cards = [
    {
      title: "Beyond VPNs",
      desc: "Examining DNS leaks and fingerprinting that may remain after tunnel.",
    },
    {
      title: "Volunteer networks",
      desc: "Studying shared-bandwidth models similar to community relay networks.",
    },
    {
      title: "MAC vs IMEI",
      desc: "MAC addresses are local link identifiers and do not leave local router; IMEI sharing presents serious tracking and legal risk.",
    },
    {
      title: "Responsible systems",
      desc: "Privacy work should improve protection without pretending unsafe identifier sharing is a solution.",
    },
  ];
  return (
    <section id="research" className="py-20 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-4 text-center font-mono">Privacy is more than an IP address.</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto font-mono">
          Changing an IP address may improve location privacy, but it does not automatically stop every form of exposure. DNS requests, device fingerprints, time zone settings, mobile identifiers, and network behavior can still reveal useful context.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c) => (
            <div key={c.title} className="border border-[#4ade80]/20 rounded-none p-6 font-mono">
              <h3 className="text-sm font-bold text-[#4ade80] mb-3 uppercase tracking-wider">{c.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const langs = ["HTML", "JavaScript", "Python", "Rust", "C", "C++", "C#", "Kotlin", "Dart"];
  const tools = ["WireGuard", "sing-box", "Flutter", "Linux Shell / Bash", "Kali Linux", "GitHub / GitHub Pages", "QEMU", "GRUB2", "Buildroot"];
  const caps = ["VPN & Networking", "WireGuard", "App Development", "UI / Product Design", "Cybersecurity", "Operating Systems", "Privacy Research", "Debugging & Testing", "Rapid Prototyping", "Hardware DIY"];
  return (
    <section id="skills" className="py-20 bg-[#0a0a0a] border-y border-[#4ade80]/20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-8 text-center font-mono">Capabilities / Skills</h2>
        <div className="space-y-8">
          <div>
            <h3 className="text-sm font-bold text-[#4ade80] mb-4 uppercase tracking-wider font-mono">Languages</h3>
            <div className="flex flex-wrap gap-3">
              {langs.map((l) => (
                <span key={l} className="text-xs px-2 py-1 rounded-none border border-[#4ade80]/30 bg-[#4ade80]/10 text-[#4ade80] font-mono">
                  {l}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#4ade80] mb-4 uppercase tracking-wider font-mono">Tools</h3>
            <div className="flex flex-wrap gap-3">
              {tools.map((t) => (
                <span key={t} className="text-xs px-2 py-1 rounded-none border border-[#4ade80]/30 bg-[#4ade80]/10 text-[#4ade80] font-mono">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#4ade80] mb-4 uppercase tracking-wider font-mono">Capabilities</h3>
            <div className="flex flex-wrap gap-3">
              {caps.map((c) => (
                <span key={c} className="text-xs px-2 py-1 rounded-none border border-[#4ade80]/30 bg-[#4ade80]/10 text-[#4ade80] font-mono">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Links() {
  const links = [
    { title: "Email", url: "mailto:contact@kryvnexus.dev", label: "contact@kryvnexus.dev" },
    { title: "WhatsApp", url: "https://wa.me/923405355343", label: "+92 340 5355343", external: true },
    { title: "Discord Server", url: "https://discord.gg/ZFPyKPnS8S", label: "discord.gg/ZFPyKPnS8S", external: true },
    { title: "GitHub Org", url: "https://github.com/KryvNexus-Technologies", label: "github.com/KryvNexus-Technologies", external: true },
    { title: "GitHub (Emmad)", url: "https://github.com/emmadleo9", label: "github.com/emmadleo9", external: true },
    { title: "GitHub (Vineeta)", url: "https://github.com/vinnu8", label: "github.com/vinnu8", external: true },
  ];
  return (
    <section id="links" className="py-20 bg-[#050505]">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-8 text-center font-mono">Links</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {links.map((l) => (
            <a
              key={l.title}
              href={l.url}
              target={l.external ? "_blank" : undefined}
              rel={l.external ? "noopener noreferrer" : undefined}
              className="flex items-center gap-4 p-4 border border-[#4ade80]/20 rounded-none hover:border-[#4ade80] hover:bg-[#4ade80]/5 transition-colors font-mono group"
            >
              <div>
                <div className="text-sm font-medium text-[#4ade80]">{l.title}</div>
                <div className="text-xs text-gray-500 truncate max-w-xs">{l.label}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#4ade80]/30 font-mono">
      <Nav />
      <main>
        <Hero />
        <Stats />
        <About />
        <Team />
        <Projects />
        <StatusTracker />
        <Research />
        <Skills />
        <Links />
        <Footer05 />
      </main>
    </div>
  );
}
