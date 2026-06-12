"use client";

import { useState, useEffect, useRef } from "react";
import { Container, Button } from "@/components";
import {
  Check,
  X,
  Zap,
  Shield,
  FileText,
  Users,
  HeadphonesIcon,
  BadgeEuro,
  TrendingUp,
  Sparkles,
  ArrowRight,
  ChevronDown,
  Coins,
  MapPin,
  Mail,
} from "lucide-react";

/* ─── Animated counter hook ─── */
function useCountUp(target: number, duration = 1200, trigger = true) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = target / (duration / 16);
    const id = setInterval(() => {
      start += step;
      if (start >= target) {
        setValue(target);
        clearInterval(id);
      } else {
        setValue(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(id);
  }, [target, duration, trigger]);
  return value;
}

/* ─── Intersection observer hook ─── */
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ─── Data ─── */
const includedFeatures = [
  {
    icon: FileText,
    label: "Gestion des contrats",
    desc: "On gère toute la paperasse",
  },
  {
    icon: BadgeEuro,
    label: "Facturation client",
    desc: "Envoi et suivi automatisé",
  },
  {
    icon: Shield,
    label: "Fiches de paie",
    desc: "Éditées chaque mois",
  },
  {
    icon: Users,
    label: "Déclarations sociales",
    desc: "100% prises en charge",
  },
  {
    icon: HeadphonesIcon,
    label: "Interlocuteur dédié",
    desc: "Un vrai humain qui répond",
  },
  {
    icon: Zap,
    label: "Accompagnement perso",
    desc: "Conseils sur-mesure",
  },
  {
    icon: TrendingUp,
    label: "Zéro commission",
    desc: "Pas de % sur ton CA",
  },
  {
    icon: Sparkles,
    label: "Zéro frais caché",
    desc: "Transparence totale",
  },
];

const tjmOptions = [400, 500, 600, 700, 800, 900, 1000];

export default function NosFrais() {
  const [selectedTjm, setSelectedTjm] = useState(600);
  const [hoveredPct, setHoveredPct] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const ca = selectedTjm * 20;
  const cpFees = 300;
  const classicPct = 8;
  const classicFees = Math.round((ca * classicPct) / 100);
  const savings = classicFees - cpFees;
  const yearlySavings = savings * 12;

  const heroRef = useInView(0.3);
  const compRef = useInView(0.2);
  const featRef = useInView(0.15);

  const animatedPrice = useCountUp(300, 800, heroRef.inView);
  const animatedSavings = useCountUp(yearlySavings, 1000, compRef.inView);

  const percentages = [5, 8, 10];

  const faqs = [
    {
      q: "Y a-t-il des frais d'entrée ?",
      a: "Non. Zéro frais d'inscription, zéro frais de dossier.",
    },
    {
      q: "Le tarif change-t-il si mon CA augmente ?",
      a: "Jamais. C'est 300€/mois que tu factures 5 000€ ou 50 000€.",
    },
    {
      q: "Puis-je résilier à tout moment ?",
      a: "Oui, sans engagement longue durée ni pénalité.",
    },
  ];

  return (
    <>
      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="relative overflow-hidden bg-dark text-white min-h-[85vh] flex items-center">
        {/* Mesh gradient + dot grid */}
        <div className="absolute inset-0 about-mesh-bg" />
        <div className="absolute inset-0 about-dot-grid opacity-40" />

        {/* Animated background orbs */}
        <div className="pricing-orb pricing-orb-1" />
        <div className="pricing-orb pricing-orb-2" />
        <div className="pricing-orb pricing-orb-3" />

        <Container className="relative z-10 py-20 md:py-28">
          <div ref={heroRef.ref} className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-8 transition-all duration-700 ${heroRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              <Coins className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-white/90">
                Tarification transparente
              </span>
            </div>

            {/* Price reveal */}
            <div
              className={`transition-all duration-1000 delay-200 ${heroRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <h1 className="font-spartan mb-2">
                <span className="block text-2xl md:text-3xl text-white/60 font-normal mb-4">
                  Un seul tarif
                </span>
                <span className="block text-7xl md:text-[120px] leading-none font-extrabold tracking-tight">
                  <span className="pricing-gradient-text">
                    {animatedPrice}€
                  </span>
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-white/50 font-light mt-4">
                par mois. Fixe. Pour tout le monde.
              </p>
            </div>

            {/* Floating stat tags */}
            <div
              className={`flex flex-wrap justify-center gap-3 mt-10 transition-all duration-1000 delay-500 ${heroRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            >
              <span className="about-float-tag inline-flex items-center gap-2 px-5 py-2.5 bg-secondary/15 backdrop-blur-sm border border-secondary/25 rounded-xl text-secondary font-semibold text-sm">
                <Sparkles className="w-4 h-4" />
                Zéro commission
              </span>
              <span className="about-float-tag-delay inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.07] backdrop-blur-sm border border-white/10 rounded-xl text-white/70 font-semibold text-sm">
                <Shield className="w-4 h-4 text-sky-400" />
                Zéro frais caché
              </span>
            </div>

            {/* Scroll indicator */}
            <div
              className={`mt-14 transition-all duration-1000 delay-700 ${heroRef.inView ? "opacity-100" : "opacity-0"}`}
            >
              <ChevronDown className="w-6 h-6 text-white/30 mx-auto animate-bounce" />
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════ ANTI-PERCENTAGE ═══════════════════ */}
      <section className="relative py-24 md:py-32 bg-white overflow-hidden">
        {/* Faded background word */}
        <div className="absolute inset-x-0 top-8 flex justify-center pointer-events-none select-none">
          <span className="text-[8rem] md:text-[12rem] font-black text-dark/[0.03] font-spartan leading-none">
            Tarifs
          </span>
        </div>

        <Container className="relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
                Notre promesse
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-dark font-spartan mb-4">
                Les pourcentages, c&apos;est{" "}
                <span className="pricing-strikethrough">terminé</span>
              </h2>
              <p className="text-slate text-lg max-w-2xl mx-auto">
                Plus tu gagnes, plus tu paies ? Pas chez nous.
              </p>
              <div className="w-16 h-1 bg-secondary rounded-full mx-auto mt-6" />
            </div>

            {/* Percentage cards */}
            <div className="grid md:grid-cols-4 gap-5">
              {percentages.map((pct) => {
                const fee = Math.round((ca * pct) / 100);
                return (
                  <div
                    key={pct}
                    className="group relative p-6 rounded-2xl bg-linear-to-b from-red-50 to-white border border-red-100 text-center cursor-default transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-100/50"
                    onMouseEnter={() => setHoveredPct(pct)}
                    onMouseLeave={() => setHoveredPct(null)}
                  >
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                      <X className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-4xl font-bold text-red-400 line-through decoration-red-500 decoration-3 font-spartan mb-1">
                      {pct}%
                    </p>
                    <p className="text-sm text-slate/60 mb-3">
                      frais de gestion
                    </p>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${hoveredPct === pct ? "max-h-20 opacity-100" : "max-h-0 opacity-0"}`}
                    >
                      <div className="pt-3 border-t border-red-100">
                        <p className="text-xs text-slate/50">
                          Sur {ca.toLocaleString("fr-FR")}€ CA
                        </p>
                        <p className="text-lg font-bold text-red-500">
                          -{fee.toLocaleString("fr-FR")}€
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Captain Portage card */}
              <div className="relative p-6 rounded-2xl bg-linear-to-b from-secondary/20 to-white border-2 border-secondary text-center pricing-glow transition-all duration-300 hover:scale-105">
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-secondary rounded-full flex items-center justify-center shadow-lg">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <p className="text-4xl font-bold text-dark font-spartan mb-1">
                  300€
                </p>
                <p className="text-sm text-slate/60 mb-3">forfait fixe</p>
                <div className="pt-3 border-t border-secondary/30">
                  <p className="text-xs text-slate/50">
                    Quel que soit ton CA
                  </p>
                  <p className="text-lg font-bold text-secondary">
                    Toujours 300€
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════ INTERACTIVE COMPARISON ═══════════════════ */}
      <section className="relative py-24 md:py-32 bg-light overflow-hidden">
        <Container>
          <div ref={compRef.ref} className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
                Simulateur
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-dark font-spartan mb-4">
                Calcule tes économies
              </h2>
              <p className="text-slate text-lg">
                Choisis ton TJM et vois la différence
              </p>
              <div className="w-16 h-1 bg-secondary rounded-full mx-auto mt-6" />
            </div>

            {/* TJM selector */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {tjmOptions.map((tjm) => (
                <button
                  key={tjm}
                  onClick={() => setSelectedTjm(tjm)}
                  className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                    selectedTjm === tjm
                      ? "bg-primary text-white shadow-lg shadow-primary/30 scale-110"
                      : "bg-white text-slate hover:bg-primary/10 border border-slate/10"
                  }`}
                >
                  {tjm}€/jour
                </button>
              ))}
            </div>

            {/* Visual comparison card */}
            <div className="bg-white rounded-3xl shadow-xl shadow-dark/5 overflow-hidden">
              {/* Top bar – scenario */}
              <div className="p-6 md:p-8 bg-dark text-white">
                <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
                  <div className="text-center">
                    <p className="text-xs uppercase tracking-widest text-white/40 mb-1">
                      TJM
                    </p>
                    <p className="text-2xl font-bold font-spartan">
                      {selectedTjm}€
                    </p>
                  </div>
                  <span className="text-white/20 text-2xl hidden md:block">
                    ×
                  </span>
                  <div className="text-center">
                    <p className="text-xs uppercase tracking-widest text-white/40 mb-1">
                      Jours
                    </p>
                    <p className="text-2xl font-bold font-spartan">20</p>
                  </div>
                  <span className="text-white/20 text-2xl hidden md:block">
                    =
                  </span>
                  <div className="text-center">
                    <p className="text-xs uppercase tracking-widest text-white/40 mb-1">
                      CA mensuel
                    </p>
                    <p className="text-2xl font-bold font-spartan text-secondary">
                      {ca.toLocaleString("fr-FR")}€
                    </p>
                  </div>
                </div>
              </div>

              {/* Bar chart comparison */}
              <div className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8 mb-10">
                  {/* Classic */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <h4 className="font-semibold text-dark">
                        Portage classique (8%)
                      </h4>
                    </div>
                    <div className="relative h-14 bg-light rounded-xl overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-linear-to-r from-red-400 to-red-500 rounded-xl transition-all duration-700 ease-out flex items-center justify-end pr-4"
                        style={{
                          width: `${Math.min((classicFees / ca) * 100 * 5, 100)}%`,
                        }}
                      >
                        <span className="text-white font-bold text-sm whitespace-nowrap">
                          -{classicFees.toLocaleString("fr-FR")}€
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-slate/60">
                      Reste :{" "}
                      <span className="font-semibold text-dark">
                        {(ca - classicFees).toLocaleString("fr-FR")}€
                      </span>
                    </p>
                  </div>

                  {/* Captain */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-3 h-3 rounded-full bg-secondary" />
                      <h4 className="font-semibold text-dark">
                        Captain Portage
                      </h4>
                    </div>
                    <div className="relative h-14 bg-light rounded-xl overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-linear-to-r from-secondary to-secondary/70 rounded-xl transition-all duration-700 ease-out flex items-center justify-end pr-4"
                        style={{
                          width: `${Math.min((cpFees / ca) * 100 * 5, 100)}%`,
                        }}
                      >
                        <span className="text-white font-bold text-sm whitespace-nowrap">
                          -300€
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-slate/60">
                      Reste :{" "}
                      <span className="font-semibold text-dark">
                        {(ca - cpFees).toLocaleString("fr-FR")}€
                      </span>
                    </p>
                  </div>
                </div>

                {/* Big savings number */}
                <div className="relative p-8 rounded-2xl bg-dark text-white text-center overflow-hidden">
                  <div className="absolute inset-0 about-mesh-bg opacity-50" />
                  <div className="absolute inset-0 about-dot-grid opacity-20" />
                  <div className="relative z-10">
                    <p className="text-white/60 text-sm uppercase tracking-widest mb-2">
                      Tu économises par an
                    </p>
                    <p className="text-5xl md:text-7xl font-extrabold font-spartan pricing-gradient-text">
                      {compRef.inView
                        ? animatedSavings.toLocaleString("fr-FR")
                        : "0"}
                      €
                    </p>
                    <p className="text-white/50 mt-3">
                      soit{" "}
                      <span className="text-white font-semibold">
                        {savings.toLocaleString("fr-FR")}€/mois
                      </span>{" "}
                      de plus dans ta poche
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════ BENTO GRID – INCLUDED FEATURES ═══════════════════ */}
      <section className="relative py-24 md:py-32 bg-dark overflow-hidden">
        <div className="absolute inset-0 about-dot-grid opacity-20" />
        <div className="pricing-orb pricing-orb-4" />

        <Container className="relative z-10">
          <div ref={featRef.ref} className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
                Inclus dans les 300€
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-white font-spartan mb-4">
                Tout est inclus
              </h2>
              <p className="text-white/50 text-lg">
                300€/mois. Rien de plus.
              </p>
              <div className="w-16 h-1 bg-secondary rounded-full mx-auto mt-6" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {includedFeatures.map((feat, idx) => {
                const Icon = feat.icon;
                const isLarge = idx === 0 || idx === 5;
                return (
                  <div
                    key={idx}
                    className={`group relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm
                      hover:bg-white/10 hover:border-secondary/40 transition-all duration-500 cursor-default
                      ${isLarge ? "md:col-span-2" : ""}
                      ${featRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
                    `}
                    style={{ transitionDelay: `${idx * 80}ms` }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-linear-to-br from-secondary/25 to-secondary/10 flex items-center justify-center mb-4 group-hover:from-secondary/35 group-hover:to-secondary/15 transition-all duration-300">
                      <Icon className="w-5 h-5 text-secondary" />
                    </div>
                    <p className="font-semibold text-white mb-1">
                      {feat.label}
                    </p>
                    <p className="text-sm text-white/40">{feat.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════ MINI FAQ ═══════════════════ */}
      <section className="relative py-24 md:py-32 bg-white overflow-hidden">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
                Besoin de clarté ?
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-dark font-spartan mb-4">
                Questions fréquentes
              </h2>
              <div className="w-16 h-1 bg-secondary rounded-full mx-auto" />
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    data-open={isOpen}
                    className="faq-item bg-light rounded-2xl overflow-hidden"
                  >
                    <button
                      onClick={() =>
                        setOpenFaq(openFaq === idx ? null : idx)
                      }
                      className="w-full flex items-center gap-4 p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                    >
                      <span className="shrink-0 w-9 h-9 rounded-xl bg-white flex items-center justify-center text-sm font-bold faq-number-badge">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 font-semibold text-dark text-lg">
                        {faq.q}
                      </span>
                      <span
                        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isOpen ? "bg-secondary/15 rotate-180" : "bg-white"
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-colors duration-300 ${isOpen ? "text-secondary" : "text-primary"}`}
                        />
                      </span>
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-40" : "max-h-0"}`}
                    >
                      <div className="px-5 pb-5">
                        <div className="flex gap-4">
                          <div className="shrink-0 w-0.5 rounded-full bg-linear-to-b from-secondary to-secondary/20" />
                          <p className="text-slate leading-relaxed">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════ CONTACT ═══════════════════ */}
      <section className="relative py-24 md:py-32 bg-light overflow-hidden">
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
                Une question sur nos tarifs ?
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-dark font-spartan mb-4">
                Contacte-nous
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <a
                href="https://www.google.com/maps/search/?api=1&query=51+Av.+du+Mar%C3%A9chal+Joffre%2C+92000+Nanterre%2C+France"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center overflow-hidden"
              >
                <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-sm text-slate mb-1 uppercase tracking-wider font-medium">
                    Adresse
                  </p>
                  <p className="text-xl font-bold text-primary font-spartan">
                    51 Av. du Maréchal Joffre, 92000 Nanterre, France
                  </p>
                </div>
              </a>

              <a
                href="mailto:contact@captain-portage.fr"
                className="group relative bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center overflow-hidden"
              >
                <div className="absolute inset-0 bg-linear-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/20 transition-colors">
                    <Mail className="w-6 h-6 text-secondary" />
                  </div>
                  <p className="text-sm text-slate mb-1 uppercase tracking-wider font-medium">
                    Email
                  </p>
                  <p className="text-xl font-bold text-primary font-spartan">
                    contact@captain-portage.fr
                  </p>
                </div>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════ CTA ═══════════════════ */}
      <section className="relative py-24 md:py-28 bg-primary overflow-hidden">
        <div className="absolute inset-0 about-dot-grid opacity-20" />
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-secondary/15 rounded-full blur-[100px]" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-dark/20 rounded-full blur-[100px]" />

        <Container className="relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-spartan">
            Prêt à garder{" "}
            <span className="pricing-gradient-text">plus</span> ?
          </h2>
          <p className="text-white/70 mb-10 max-w-xl mx-auto text-lg leading-relaxed">
            Fais ta simulation gratuite et découvre exactement combien tu
            économises avec Captain Portage.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href="/simulation"
              variant="secondary"
              size="lg"
              icon="rocket"
            >
              Faire ma simulation
            </Button>
            <Button
              href="/comment-ca-marche"
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              <span className="flex items-center gap-2">
                Comment ça marche <ArrowRight className="w-4 h-4" />
              </span>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
