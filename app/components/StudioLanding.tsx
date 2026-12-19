"use client";

import { useState } from "react";
import Brand from "./Brand";
import {
  CONTACT_EMAIL,
  STUDIO_COPY,
  WHATSAPP_NUMBER,
  whatsappUrl,
  type Lang,
} from "./StudioContent";

const HEX_LETTERS = ["G", "R", "O", "L", "O", "W"];

function ArrowRight({ className = "ml-2 h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function StudioEmblem() {
  return (
    <svg
      viewBox="0 0 220 220"
      className="h-44 w-44 md:h-56 md:w-56 drop-shadow-[0_0_40px_rgba(6,224,218,0.22)]"
      role="img"
      aria-label="Emblema geométrico de Grolow Studio"
    >
      <defs>
        <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06e0da" />
          <stop offset="55%" stopColor="#008f8b" />
          <stop offset="100%" stopColor="#004643" />
        </linearGradient>
      </defs>
      <circle
        cx="110"
        cy="110"
        r="92"
        fill="none"
        stroke="url(#ringGrad)"
        strokeWidth="3"
        strokeOpacity="0.9"
      />
      <circle
        cx="110"
        cy="110"
        r="74"
        fill="none"
        stroke="#06e0da"
        strokeWidth="1"
        strokeDasharray="4 6"
        strokeOpacity="0.35"
      />
      {/* Stylized 3-branch sprout / node tree inspired by Grolow's 3D emblem */}
      <path
        d="M110 156 L110 88 M110 120 L74 88 M110 112 L148 80"
        fill="none"
        stroke="#eef3f2"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="110" cy="76" r="11" fill="#06e0da" />
      <circle cx="66" cy="80" r="9" fill="#008f8b" stroke="#06e0da" strokeWidth="2" />
      <circle cx="154" cy="74" r="9" fill="#bef264" />
      <circle cx="110" cy="158" r="6" fill="#eef3f2" />
    </svg>
  );
}

export default function StudioLanding() {
  const [lang, setLang] = useState<Lang>("es");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePillar, setActivePillar] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState("");
  const [projectType, setProjectType] = useState<string>(
    STUDIO_COPY.es.contact.form.typeOptions[0]
  );
  const [details, setDetails] = useState("");

  const c = STUDIO_COPY[lang];
  const currentPillar = c.hero.pillars[activePillar];

  function handleLangChange(next: Lang) {
    setLang(next);
    setProjectType(STUDIO_COPY[next].contact.form.typeOptions[0]);
  }

  function handleBriefSubmit(e: React.FormEvent) {
    e.preventDefault();
    const intro =
      lang === "es"
        ? `Hola, vengo de studio.grolow.com.`
        : `Hi, I'm reaching out from studio.grolow.com.`;
    const lines = [
      intro,
      name ? `${lang === "es" ? "Nombre" : "Name"}: ${name}` : "",
      `${lang === "es" ? "Tipo" : "Type"}: ${projectType}`,
      details ? `${lang === "es" ? "Detalle" : "Details"}: ${details}` : "",
    ].filter(Boolean);
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="min-h-screen bg-black text-[#eef3f2]">
      {/* ── Header ── */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#inicio"
            className="flex items-baseline gap-2 text-white hover:opacity-90 transition-opacity"
          >
            <Brand className="text-xl tracking-normal" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#06e0da]">
              Studio
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-[0.14em] text-white/75">
            <a href="#construimos" className="hover:text-[#06e0da] transition-colors">
              {c.nav.build}
            </a>
            <a href="#proyectos" className="hover:text-[#06e0da] transition-colors">
              {c.nav.work}
            </a>
            <a href="#metodo" className="hover:text-[#06e0da] transition-colors">
              {c.nav.method}
            </a>
            <a href="#faq" className="hover:text-[#06e0da] transition-colors">
              {c.nav.faq}
            </a>
            <a
              href="https://labs.grolow.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#bef264] hover:text-white transition-colors"
            >
              {c.nav.labs} ↗
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label="Language"
              className="flex items-center rounded-full border border-white/25 overflow-hidden text-[10px] font-extrabold"
            >
              {(["es", "en"] as Lang[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => handleLangChange(l)}
                  className={`px-2.5 py-1.5 uppercase transition-colors cursor-pointer ${
                    lang === l
                      ? "bg-white text-black"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <a
              href="#contacto"
              className="hidden sm:inline-flex items-center rounded-full bg-[#06e0da] text-black text-xs font-bold px-4 min-h-10 hover:bg-white transition-colors"
            >
              {c.nav.cta}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? c.nav.closeMenu : c.nav.openMenu}
              className="lg:hidden grid h-10 w-10 place-items-center border border-white/20 text-white cursor-pointer"
            >
              <span className="sr-only">{menuOpen ? c.nav.closeMenu : c.nav.openMenu}</span>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0b1111] px-6 py-5 flex flex-col gap-4 text-sm font-semibold uppercase tracking-widest">
            <a href="#construimos" onClick={() => setMenuOpen(false)} className="hover:text-[#06e0da]">
              {c.nav.build}
            </a>
            <a href="#proyectos" onClick={() => setMenuOpen(false)} className="hover:text-[#06e0da]">
              {c.nav.work}
            </a>
            <a href="#metodo" onClick={() => setMenuOpen(false)} className="hover:text-[#06e0da]">
              {c.nav.method}
            </a>
            <a href="#faq" onClick={() => setMenuOpen(false)} className="hover:text-[#06e0da]">
              {c.nav.faq}
            </a>
            <a
              href="https://labs.grolow.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#bef264]"
            >
              {c.nav.labs} ↗
            </a>
            <a
              href="#contacto"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex justify-center items-center bg-[#06e0da] text-black font-bold py-3 px-5"
            >
              {c.nav.cta}
            </a>
          </div>
        )}
      </header>

      <main>
        {/* ── Hero (50/50 split on pure black) ── */}
        <section id="inicio" className="home-dark pt-16 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-white/10 min-h-[calc(100svh-4rem)]">
              {/* Left column */}
              <div className="py-16 lg:py-24 lg:pr-12 flex flex-col justify-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#06e0da] mb-6">
                  {c.hero.eyebrow}
                </p>

                <h1 className="font-h1 uppercase leading-[0.86] tracking-tight text-[clamp(3.6rem,9.2vw,7.4rem)]">
                  {c.hero.lines.map((line, i) => (
                    <span key={line.text} className="block hero-line">
                      <span
                        className={`inline-block hero-line__inner ${
                          line.accent ? "text-[#06e0da]" : "text-white"
                        }`}
                        style={{ ["--line" as string]: i }}
                      >
                        {line.text}
                        {i === c.hero.lines.length - 1 && (
                          <span className="hero-caret" aria-hidden="true" />
                        )}
                      </span>
                    </span>
                  ))}
                </h1>

                <p className="mt-8 max-w-xl text-base md:text-lg leading-relaxed text-[#eef3f2]/75">
                  {c.hero.subtitle}
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                  <a
                    href="#contacto"
                    className="inline-flex items-center justify-center min-h-12 px-6 py-4 bg-[#06e0da] text-black text-xs sm:text-sm font-bold uppercase tracking-[0.16em] hover:bg-white transition-colors"
                  >
                    {c.hero.ctaPrimary}
                    <ArrowRight />
                  </a>
                  <a
                    href="https://labs.grolow.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center min-h-12 px-6 py-4 border border-white/25 text-white text-xs sm:text-sm font-bold uppercase tracking-[0.16em] hover:border-[#06e0da] hover:text-[#06e0da] transition-colors"
                  >
                    {c.hero.ctaSecondary}
                    <ArrowRight />
                  </a>
                </div>
              </div>

              {/* Right column: Emblem + interactive focus dial + hex wordmark */}
              <div className="py-12 lg:py-20 lg:pl-12 flex flex-col justify-between gap-10 border-t lg:border-t-0 border-white/10">
                <div className="flex-1 flex flex-col items-center justify-center relative">
                  <div className="mb-8">
                    <StudioEmblem />
                  </div>

                  {/* Interactive 4-pillar dial */}
                  <div className="w-full max-w-md border border-white/12 bg-[#0b1111] p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/50 mb-4">
                      [ {c.hero.dialLabel} ]
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
                      {c.hero.pillars.map((pillar, idx) => (
                        <button
                          key={pillar.id}
                          type="button"
                          onClick={() => setActivePillar(idx)}
                          className={`px-2 py-2.5 text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                            activePillar === idx
                              ? "border-[#06e0da] bg-[#06e0da]/12 text-[#06e0da]"
                              : "border-white/12 text-white/65 hover:border-white/30 hover:text-white"
                          }`}
                        >
                          {pillar.label}
                        </button>
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-[#eef3f2]/85 min-h-[3.2rem]">
                      <span className="font-mono text-[#06e0da] mr-2">0{activePillar + 1}</span>
                      {currentPillar.line}
                    </p>
                  </div>
                </div>

                {/* Hexagonal G-R-O-L-O-W strip */}
                <div className="flex items-center justify-center lg:justify-end gap-2.5 pt-2">
                  {HEX_LETTERS.map((letter, idx) => (
                    <div
                      key={`${letter}-${idx}`}
                      style={{ ["--delay" as string]: `${idx * 240}ms` }}
                      className="hex-glow h-10 w-10 grid place-items-center border border-[#06e0da]/45 bg-[#06e0da]/10 font-display text-xs font-extrabold text-[#06e0da] tracking-wider"
                    >
                      {letter}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 4 Disciplinas ── */}
        <section id="construimos" className="home-dark py-24 md:py-32 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="max-w-3xl mb-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#06e0da] mb-4">
                {c.disciplines.eyebrow}
              </p>
              <h2 className="font-display font-black uppercase tracking-tight leading-[0.98] text-[clamp(2rem,5vw,4rem)] text-white">
                {c.disciplines.headingA}
                <br />
                <span className="text-[#eef3f2]/50">{c.disciplines.headingB}</span>
              </h2>
              <p className="mt-6 text-base md:text-lg leading-relaxed text-[#eef3f2]/75">
                {c.disciplines.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {c.disciplines.items.map((item) => (
                <article
                  key={item.num}
                  className="group rounded-xl border border-white/12 bg-[#0b1111] p-8 transition-colors hover:border-[#06e0da]/55"
                >
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#06e0da]">
                      {item.num} · {item.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white mb-4">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base leading-relaxed text-[#eef3f2]/75 mb-6">
                    {item.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border border-white/15 text-[#eef3f2]/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Ecosystem Strip ── */}
        <section className="home-dark py-20 border-b border-white/10 bg-[#050808]">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="mb-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#06e0da] mb-3">
                {c.ecosystem.eyebrow}
              </p>
              <h2 className="font-display font-black uppercase text-2xl md:text-4xl text-white">
                {c.ecosystem.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {c.ecosystem.cards.map((card) => (
                <div
                  key={card.domain}
                  className={`rounded-xl border p-7 flex flex-col justify-between ${
                    card.active
                      ? "border-[#06e0da] bg-[#06e0da]/[0.06]"
                      : "border-white/12 bg-[#0b1111]"
                  }`}
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#06e0da] mb-2">
                      {card.role}
                    </p>
                    <h3 className="font-display text-2xl font-extrabold text-white mb-3">
                      {card.domain}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#eef3f2]/75">
                      {card.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/10">
                    {card.active ? (
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#bef264]">
                        ● {card.cta}
                      </span>
                    ) : (
                      <a
                        href={card.href}
                        target={card.external ? "_blank" : undefined}
                        rel={card.external ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center font-mono text-xs uppercase tracking-[0.16em] text-[#06e0da] hover:text-white transition-colors"
                      >
                        {card.cta}
                        <ArrowRight className="ml-2 h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Work / Prototypes ── */}
        <section id="proyectos" className="home-dark py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#06e0da] mb-4">
                  {c.work.eyebrow}
                </p>
                <h2 className="font-display font-black uppercase tracking-tight leading-[0.98] text-[clamp(2rem,5vw,4rem)] text-white">
                  {c.work.headingA}
                  <br />
                  <span className="text-[#eef3f2]/50">{c.work.headingB}</span>
                </h2>
              </div>
              <a
                href="https://labs.grolow.com/games"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center self-start md:self-auto font-mono text-xs uppercase tracking-[0.16em] text-[#bef264] hover:text-white transition-colors"
              >
                labs.grolow.com/games
                <ArrowRight className="ml-2 h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {c.work.projects.map((p) => (
                <article
                  key={p.title}
                  className="rounded-xl border border-white/12 bg-[#0b1111] p-8 flex flex-col justify-between hover:border-white/30 transition-colors"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
                        {p.category}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                          p.badgeTone === "lime"
                            ? "bg-[#bef264] text-black"
                            : "bg-[#06e0da]/15 text-[#06e0da] border border-[#06e0da]/30"
                        }`}
                      >
                        {p.badge}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-extrabold uppercase text-white mb-3">
                      {p.title}
                    </h3>
                    <p className="text-sm md:text-base leading-relaxed text-[#eef3f2]/75">
                      {p.desc}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <span className="font-mono text-[11px] text-white/50">{p.meta}</span>
                    <a
                      href={p.href}
                      target={p.external ? "_blank" : undefined}
                      rel={p.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center text-xs font-extrabold uppercase tracking-[0.14em] text-[#06e0da] hover:text-white transition-colors"
                    >
                      {p.cta}
                      <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Warm Cream Interlude: Method ── */}
        <section id="metodo" className="home-cream py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="max-w-3xl mb-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#004643] mb-4">
                {c.method.eyebrow}
              </p>
              <h2 className="font-display font-black uppercase tracking-tight leading-[0.95] text-[clamp(2.2rem,5.5vw,4.5rem)] text-[#0e1512]">
                {c.method.heading}
              </h2>
              <p className="mt-5 text-base md:text-lg leading-relaxed text-[#0e1512]/75">
                {c.method.subheading}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
              {c.method.steps.map((step) => (
                <article
                  key={step.num}
                  data-step={step.num}
                  className="step-card rounded-xl border border-[#0e1512]/12 bg-[#fffcf4] p-7 min-h-[210px]"
                >
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#004643]">
                    {step.num}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold uppercase text-[#0e1512] mt-4 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#0e1512]/75 relative z-10">
                    {step.desc}
                  </p>
                </article>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-[#0e1512]/12">
              {c.method.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-display text-lg font-extrabold uppercase text-[#004643] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#0e1512]/75">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ (Dark) ── */}
        <section id="faq" className="home-dark py-24 md:py-32 border-b border-white/10">
          <div className="max-w-4xl mx-auto px-6 md:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#06e0da] mb-4">
              {c.faq.eyebrow}
            </p>
            <h2 className="font-display font-black uppercase tracking-tight text-[clamp(2rem,4.5vw,3.5rem)] text-white mb-12">
              {c.faq.heading}
            </h2>

            <div className="divide-y divide-white/12 border-y border-white/12">
              {c.faq.items.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      aria-expanded={open}
                      className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                    >
                      <span className="font-display text-lg md:text-xl font-bold text-white group-hover:text-[#06e0da] transition-colors">
                        {item.q}
                      </span>
                      <span className="font-mono text-xl text-[#06e0da] shrink-0">
                        {open ? "−" : "+"}
                      </span>
                    </button>
                    {open && (
                      <p className="pb-6 text-sm md:text-base leading-relaxed text-[#eef3f2]/75 max-w-3xl">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Contact ── */}
        <section id="contacto" className="home-dark py-24 md:py-32 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#06e0da] mb-4">
                  {c.contact.eyebrow}
                </p>
                <h2 className="font-display font-black uppercase tracking-tight leading-[0.98] text-[clamp(2rem,5vw,3.75rem)] text-white mb-6">
                  {c.contact.headingA}
                  <br />
                  <span className="text-[#06e0da]">{c.contact.headingB}</span>
                </h2>
                <p className="text-base md:text-lg leading-relaxed text-[#eef3f2]/75 max-w-lg mb-10">
                  {c.contact.desc}
                </p>

                <ul className="space-y-4 text-sm text-[#eef3f2]/80">
                  <li>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="hover:text-[#06e0da] transition-colors"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#06e0da] transition-colors"
                    >
                      +1 829 994 6354 ({c.contact.phoneLabel})
                    </a>
                  </li>
                  <li className="text-white/55">{c.contact.place}</li>
                </ul>
              </div>

              <form
                onSubmit={handleBriefSubmit}
                className="border border-white/12 bg-[#0b1111] p-8 md:p-10 space-y-7"
              >
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#06e0da] mb-3">
                    {c.contact.form.name}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={c.contact.form.namePlaceholder}
                    className="w-full bg-transparent border-b border-white/20 pb-3 text-white placeholder:text-white/40 focus:border-[#06e0da] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#06e0da] mb-3">
                    {c.contact.form.type}
                  </label>
                  <select
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full bg-[#0b1111] border-b border-white/20 pb-3 text-white focus:border-[#06e0da] focus:outline-none"
                  >
                    {c.contact.form.typeOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0b1111] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#06e0da] mb-3">
                    {c.contact.form.details}
                  </label>
                  <textarea
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={c.contact.form.detailsPlaceholder}
                    className="w-full bg-transparent border-b border-white/20 pb-3 text-white placeholder:text-white/40 focus:border-[#06e0da] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-14 py-4 bg-[#06e0da] text-black text-xs font-extrabold uppercase tracking-[0.18em] hover:bg-white transition-colors cursor-pointer"
                >
                  {c.contact.form.submit} →
                </button>
                <p className="text-xs text-white/50 text-center">{c.contact.form.note}</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="bg-black text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-8 pt-20 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <h2 className="font-display font-black uppercase tracking-tight leading-[0.95] text-[clamp(2.4rem,6vw,5rem)]">
            {c.footer.closing}
          </h2>
          <a
            href={whatsappUrl(c.footer.closingMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center self-start md:self-auto min-h-12 px-6 py-4 bg-[#06e0da] text-black text-xs font-extrabold uppercase tracking-[0.18em] hover:bg-white transition-colors"
          >
            {c.footer.closingCta}
            <ArrowRight />
          </a>
        </div>

        <div className="wordmark-glow border-y border-white/10 py-6 md:py-10 overflow-hidden">
          <p className="font-brand text-center text-[22vw] leading-[0.82] tracking-tight text-white/95 select-none">
            Grolow
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 py-14 grid grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="col-span-2 lg:col-span-1">
            <p className="text-sm text-white/70 leading-relaxed">{c.footer.tagline}</p>
            <a
              href="https://labs.grolow.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-sm text-[#06e0da] hover:underline underline-offset-4"
            >
              {c.footer.accent}
            </a>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white mb-4">
              {c.footer.colEco}
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <a href="https://www.grolow.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#06e0da]">
                  grolow.com
                </a>
              </li>
              <li>
                <a href="https://studio.grolow.com" className="hover:text-[#06e0da]">
                  studio.grolow.com
                </a>
              </li>
              <li>
                <a href="https://labs.grolow.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#06e0da]">
                  labs.grolow.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white mb-4">
              {c.footer.colLabs}
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <a href="https://labs.grolow.com/games" target="_blank" rel="noopener noreferrer" className="hover:text-[#06e0da]">
                  Games
                </a>
              </li>
              <li>
                <a
                  href="https://labs.grolow.com/games/simulation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#06e0da]"
                >
                  Simulación
                </a>
              </li>
              <li>
                <a
                  href="https://labs.grolow.com/#herramientas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#06e0da]"
                >
                  Herramientas gratis
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white mb-4">
              {c.footer.colContact}
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#06e0da]">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#06e0da]"
                >
                  +1 829 994 6354
                </a>
              </li>
              <li className="text-white/55">{c.contact.place}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs uppercase tracking-wider text-white/50">
            <p>
              © {new Date().getFullYear()} <Brand /> Studio. {c.footer.rights}
            </p>
            <p className="font-mono text-[10px]">grolow.com · studio · labs</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
