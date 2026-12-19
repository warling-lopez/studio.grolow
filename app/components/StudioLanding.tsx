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

function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export default function StudioLanding() {
  const [lang, setLang] = useState<Lang>("es");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState("");
  const [projectType, setProjectType] = useState<string>(
    STUDIO_COPY.es.contact.form.typeOptions[0]
  );
  const [details, setDetails] = useState("");

  const c = STUDIO_COPY[lang];
  const blueprint = c.hero.blueprints[activeTab];

  function handleLangChange(next: Lang) {
    setLang(next);
    setProjectType(STUDIO_COPY[next].contact.form.typeOptions[0]);
  }

  function handleBriefSubmit(e: React.FormEvent) {
    e.preventDefault();
    const intro =
      lang === "es"
        ? "Hola, vengo desde studio.grolow.com."
        : "Hi, reaching out from studio.grolow.com.";
    const lines = [
      intro,
      name ? `${lang === "es" ? "Nombre" : "Name"}: ${name}` : "",
      `${lang === "es" ? "Categoría" : "Category"}: ${projectType}`,
      details ? `${lang === "es" ? "Resumen" : "Summary"}: ${details}` : "",
    ].filter(Boolean);
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="min-h-screen bg-[#06090c] text-[#e6edf3] flex flex-col">
      {/* ── Responsive Sticky Navbar ── */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#06090c]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <a
            href="#inicio"
            className="flex items-center gap-2.5 min-w-0 text-white hover:opacity-90 transition-opacity"
          >
            <img
              src="/brand/grolow-mark.png"
              alt="Grolow"
              width={32}
              height={32}
              className="h-8 w-8 rounded-full shrink-0"
            />
            <div className="flex items-baseline gap-1.5 truncate">
              <Brand className="text-lg sm:text-xl leading-none" />
              <span className="rounded-md bg-[#00d4c8]/15 border border-[#00d4c8]/35 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#00d4c8]">
                Studio
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-wide text-slate-300">
            <a href="#capacidades" className="hover:text-[#00d4c8] transition-colors">
              {c.nav.build}
            </a>
            <a href="#productos" className="hover:text-[#00d4c8] transition-colors">
              {c.nav.work}
            </a>
            <a href="#proceso" className="hover:text-[#00d4c8] transition-colors">
              {c.nav.process}
            </a>
            <a href="#faq" className="hover:text-[#00d4c8] transition-colors">
              {c.nav.faq}
            </a>
            <a
              href="https://labs.grolow.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#bef264] hover:text-white transition-colors"
            >
              {c.nav.labs}
              <span aria-hidden="true">↗</span>
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language"
              className="flex items-center rounded-lg border border-white/15 bg-[#0d131a] p-0.5 text-[11px] font-bold"
            >
              {(["es", "en"] as Lang[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => handleLangChange(l)}
                  className={`px-2.5 py-1 rounded-md uppercase transition-colors cursor-pointer ${
                    lang === l
                      ? "bg-[#00d4c8] text-[#06090c]"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <a
              href="#contacto"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#00d4c8] text-[#06090c] text-xs font-bold px-4 min-h-10 hover:bg-white transition-colors"
            >
              {c.nav.cta}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? c.nav.closeMenu : c.nav.openMenu}
              className="lg:hidden grid h-10 w-10 place-items-center rounded-lg border border-white/15 bg-[#0d131a] text-white cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0b1016] px-4 sm:px-6 py-4 space-y-1 shadow-2xl">
            {[
              { href: "#capacidades", label: c.nav.build },
              { href: "#productos", label: c.nav.work },
              { href: "#proceso", label: c.nav.process },
              { href: "#faq", label: c.nav.faq },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center min-h-11 px-3 rounded-lg text-sm font-semibold text-slate-200 hover:bg-white/5 hover:text-[#00d4c8]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://labs.grolow.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between min-h-11 px-3 rounded-lg text-sm font-semibold text-[#bef264] hover:bg-white/5"
            >
              <span>{c.nav.labs}</span>
              <span>↗</span>
            </a>
            <div className="pt-2">
              <a
                href="#contacto"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center min-h-11 rounded-lg bg-[#00d4c8] text-[#06090c] text-sm font-bold"
              >
                {c.nav.cta}
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* ── Hero: Modern Product Foundry Layout ── */}
        <section id="inicio" className="studio-grid-bg border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-7 min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#00d4c8]/30 bg-[#00d4c8]/10 px-3.5 py-1.5 mb-6">
                  <span className="h-2 w-2 rounded-full bg-[#00d4c8]" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#00d4c8]">
                    {c.hero.badge}
                  </span>
                </div>

                <h1 className="font-display font-extrabold tracking-tight leading-[1.08] text-3xl sm:text-5xl lg:text-[3.5rem] text-white">
                  {c.hero.titleA}{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4c8] via-[#5eead4] to-[#bef264]">
                    {c.hero.titleAccent}
                  </span>
                </h1>

                <p className="mt-5 sm:mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
                  {c.hero.subtitle}
                </p>

                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <a
                    href="#contacto"
                    className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3.5 rounded-xl bg-[#00d4c8] text-[#06090c] text-sm font-bold hover:bg-white transition-colors"
                  >
                    <span>{c.hero.ctaPrimary}</span>
                    <ArrowIcon />
                  </a>
                  <a
                    href="https://labs.grolow.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3.5 rounded-xl border border-white/15 bg-[#0d131a] text-white text-sm font-semibold hover:border-[#00d4c8]/60 hover:text-[#00d4c8] transition-colors"
                  >
                    <span>{c.hero.ctaSecondary}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>

                {/* Responsive Stats Strip */}
                <dl className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                  {c.hero.stats.map((stat) => (
                    <div
                      key={stat.value}
                      className="rounded-xl border border-white/8 bg-[#0b1016]/70 px-4 py-3 sm:border-0 sm:bg-transparent sm:p-0"
                    >
                      <dt className="font-display text-xl sm:text-2xl font-extrabold text-white">
                        {stat.value}
                      </dt>
                      <dd className="text-xs sm:text-sm text-slate-400 mt-0.5">
                        {stat.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Right Interactive Architecture Console */}
              <div className="lg:col-span-5 min-w-0">
                <div className="rounded-2xl border border-white/12 bg-[#0b1017] shadow-[0_24px_80px_-20px_rgba(0,212,200,0.18)] overflow-hidden">
                  {/* Window Header */}
                  <div className="px-4 sm:px-5 py-3.5 border-b border-white/10 bg-[#0f1620] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                    </div>
                    <span className="font-mono text-[11px] text-slate-400 truncate">
                      {c.hero.blueprintsLabel}
                    </span>
                  </div>

                  {/* Horizontally scrollable tabs on very narrow screens, 4-col on >=400px */}
                  <div className="p-2 border-b border-white/10 bg-[#090d12] flex gap-1.5 overflow-x-auto no-scrollbar">
                    {c.hero.blueprints.map((bp, idx) => (
                      <button
                        key={bp.id}
                        type="button"
                        onClick={() => setActiveTab(idx)}
                        className={`flex-1 min-w-[78px] px-3 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                          activeTab === idx
                            ? "bg-[#00d4c8] text-[#06090c]"
                            : "text-slate-400 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {bp.tab}
                      </button>
                    ))}
                  </div>

                  {/* Console Body */}
                  <div className="p-5 sm:p-6 space-y-5">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-[#00d4c8]">
                        {blueprint.code}
                      </span>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-white mt-1.5">
                        {blueprint.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-slate-300 mt-2">
                        {blueprint.desc}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      {blueprint.modules.map((mod) => (
                        <div
                          key={mod}
                          className="rounded-lg border border-white/10 bg-[#101822] px-3 py-2.5 flex items-center gap-2 min-w-0"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#bef264] shrink-0" />
                          <span className="font-mono text-xs text-slate-200 truncate">
                            {mod}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-lg bg-[#070a0e] border border-white/8 px-3.5 py-2.5 flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 shrink-0">
                        Stack
                      </span>
                      <span className="font-mono text-xs text-[#00d4c8] text-right truncate">
                        {blueprint.stack}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Capabilities Bento Grid ── */}
        <section id="capacidades" className="py-16 sm:py-20 lg:py-28 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10 sm:mb-14">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#00d4c8] mb-3">
                {c.capabilities.eyebrow}
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight">
                {c.capabilities.heading}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                {c.capabilities.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {c.capabilities.items.map((item) => (
                <article
                  key={item.num}
                  className="studio-card rounded-2xl p-5 sm:p-7 lg:p-8 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center rounded-md bg-[#00d4c8]/10 border border-[#00d4c8]/25 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#00d4c8]">
                        {item.num} · {item.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-300 mb-6">
                      {item.desc}
                    </p>
                  </div>

                  <ul className="pt-4 border-t border-white/10 space-y-2">
                    {item.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300"
                      >
                        <span className="text-[#00d4c8] font-bold">✓</span>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Products & In-House Software ── */}
        <section id="productos" className="py-16 sm:py-20 lg:py-28 border-b border-white/10 bg-[#080c11]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#00d4c8] mb-3">
                  {c.work.eyebrow}
                </p>
                <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight">
                  {c.work.heading}
                </h2>
              </div>
              <a
                href="https://labs.grolow.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-[#bef264]/35 bg-[#bef264]/10 px-4 py-2.5 text-xs font-bold text-[#bef264] hover:bg-[#bef264] hover:text-[#06090c] transition-colors"
              >
                <span>{c.work.ctaLabs}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {c.work.projects.map((p) => (
                <article
                  key={p.title}
                  className="studio-card rounded-2xl p-5 sm:p-7 lg:p-8 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-xs text-slate-400">
                        {p.type}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          p.tone === "lime"
                            ? "bg-[#bef264] text-[#06090c]"
                            : "bg-[#00d4c8]/15 text-[#00d4c8] border border-[#00d4c8]/30"
                        }`}
                      >
                        {p.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-white mb-2.5">
                      {p.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                      {p.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {p.stack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-white/5 border border-white/10 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={p.href}
                      target={p.external ? "_blank" : undefined}
                      rel={p.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00d4c8] hover:text-white transition-colors shrink-0"
                    >
                      <span>{p.cta}</span>
                      <ArrowIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Engineering Process (Clean Slate Pipeline, Distinct from grolow.com) ── */}
        <section id="proceso" className="py-16 sm:py-20 lg:py-28 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 sm:mb-14">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#00d4c8] mb-3">
                {c.process.eyebrow}
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight">
                {c.process.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {c.process.steps.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-white/10 bg-[#0c1219] p-5 sm:p-6 flex flex-col"
                >
                  <div className="h-9 w-9 rounded-lg bg-[#00d4c8]/15 border border-[#00d4c8]/35 grid place-items-center font-mono text-xs font-bold text-[#00d4c8] mb-4">
                    {step.num}
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Ecosystem Switcher Cards */}
            <div className="mt-14 pt-12 border-t border-white/10">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-400 mb-6">
                {c.ecosystem.eyebrow} — {c.ecosystem.heading}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {c.ecosystem.items.map((eco) => (
                  <a
                    key={eco.domain}
                    href={eco.href}
                    target={eco.current ? undefined : "_blank"}
                    rel={eco.current ? undefined : "noopener noreferrer"}
                    className={`rounded-xl border p-5 transition-colors block ${
                      eco.current
                        ? "border-[#00d4c8] bg-[#00d4c8]/10"
                        : "border-white/10 bg-[#0b1016] hover:border-white/30"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-display font-bold text-lg text-white">
                        {eco.name}
                      </span>
                      <span className="font-mono text-[11px] text-[#00d4c8]">
                        {eco.domain}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {eco.desc}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="py-16 sm:py-20 lg:py-24 border-b border-white/10 bg-[#080c11]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#00d4c8] mb-3">
              {c.faq.eyebrow}
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight mb-8 sm:mb-10">
              {c.faq.heading}
            </h2>

            <div className="space-y-3">
              {c.faq.items.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-xl border border-white/10 bg-[#0d131a] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      aria-expanded={open}
                      className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-display text-base sm:text-lg font-bold text-white">
                        {item.q}
                      </span>
                      <span className="h-7 w-7 rounded-md bg-white/5 grid place-items-center font-mono text-base text-[#00d4c8] shrink-0">
                        {open ? "−" : "+"}
                      </span>
                    </button>
                    {open && (
                      <div className="px-5 pb-5 sm:px-6 text-sm sm:text-base leading-relaxed text-slate-300">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Contact / Technical Brief Builder (iOS 16px zoom-safe inputs) ── */}
        <section id="contacto" className="py-16 sm:py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#00d4c8] mb-3">
                  {c.contact.eyebrow}
                </p>
                <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight mb-4">
                  {c.contact.heading}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-300 mb-8">
                  {c.contact.desc}
                </p>

                <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0c1219] p-5">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="flex items-center justify-between text-sm text-slate-200 hover:text-[#00d4c8] py-1"
                  >
                    <span className="text-slate-400">Email</span>
                    <span className="font-mono">{CONTACT_EMAIL}</span>
                  </a>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-sm text-slate-200 hover:text-[#00d4c8] py-1 border-t border-white/8 pt-3"
                  >
                    <span className="text-slate-400">WhatsApp</span>
                    <span className="font-mono">+1 829 994 6354</span>
                  </a>
                  <div className="flex items-center justify-between text-sm text-slate-400 border-t border-white/8 pt-3">
                    <span>Base</span>
                    <span>{c.contact.location}</span>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleBriefSubmit}
                className="lg:col-span-7 rounded-2xl border border-white/12 bg-[#0c1219] p-5 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                      {c.contact.form.name}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={c.contact.form.namePlaceholder}
                      className="w-full rounded-xl border border-white/15 bg-[#06090c] px-4 py-3 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-[#00d4c8] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                      {c.contact.form.type}
                    </label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#06090c] px-4 py-3 text-base sm:text-sm text-white focus:border-[#00d4c8] focus:outline-none"
                    >
                      {c.contact.form.typeOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#06090c] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                    {c.contact.form.details}
                  </label>
                  <textarea
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={c.contact.form.detailsPlaceholder}
                    className="w-full rounded-xl border border-white/15 bg-[#06090c] px-4 py-3 text-base sm:text-sm text-white placeholder:text-slate-500 focus:border-[#00d4c8] focus:outline-none resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-12 py-3.5 px-6 rounded-xl bg-[#00d4c8] text-[#06090c] text-sm font-bold hover:bg-white transition-colors cursor-pointer"
                >
                  {c.contact.form.submit} →
                </button>
                <p className="text-xs text-slate-400 text-center">
                  {c.contact.form.helper}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ── Clean Modern Studio Footer ── */}
      <footer className="border-t border-white/10 bg-[#040608]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="flex items-center gap-3">
              <img
                src="/brand/grolow-mark.png"
                alt="Grolow"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full shrink-0"
              />
              <div>
                <div className="flex items-baseline gap-1.5">
                  <Brand className="text-lg text-white" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#00d4c8]">
                    Studio
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                  {c.footer.tagline}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-slate-300">
              <a
                href="https://www.grolow.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00d4c8] transition-colors"
              >
                grolow.com
              </a>
              <a
                href="https://labs.grolow.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#bef264] transition-colors"
              >
                labs.grolow.com
              </a>
              <a
                href="https://labs.grolow.com/games"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#bef264] transition-colors"
              >
                Juegos
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="hover:text-[#00d4c8] transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} Grolow Studio. {c.footer.rights}
            </p>
            <p className="font-mono text-[11px]">Santo Domingo · RD</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
