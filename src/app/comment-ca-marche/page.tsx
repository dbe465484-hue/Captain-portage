import { Metadata } from "next";
import Image from "next/image";
import { Container, Button, AbstractShape } from "@/components";
import {
  FileSignature,
  FileText,
  Receipt,
  CreditCard,
  Compass,
  ArrowRight,
  MapPin,
  Mail,
  Sparkles,
  Shield,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Comment ça marche | Captain Portage",
  description:
    "Le portage salarial expliqué simplement. Découvrez les étapes pour devenir consultant en portage avec Captain Portage.",
};

const steps = [
  {
    num: "01",
    icon: FileSignature,
    title: "Tu décroches ta mission",
    body: "Tu prospectes, tu négocies ton TJM librement, tu trouves ta mission comme un vrai indépendant. C'est toi qui gères ta relation commerciale.",
    image: "/images/12.png",
    alt: "Trouver sa mission",
    shape: 1 as const,
    accent: "primary" as const,
  },
  {
    num: "02",
    icon: FileText,
    title: "On signe les contrats",
    body: null,
    bullets: [
      "Contrat de travail entre toi et Captain Portage",
      "Contrat commercial avec ton client",
    ],
    footnote: "Tout est sécurisé juridiquement.",
    image: "/images/4.png",
    alt: "Signature des contrats",
    shape: 2 as const,
    accent: "secondary" as const,
  },
  {
    num: "03",
    icon: Receipt,
    title: "On facture ton client",
    body: null,
    bullets: [
      "Tu déclares tes jours travaillés",
      "On facture",
      "On encaisse",
    ],
    image: "/images/6.png",
    alt: "Facturation",
    shape: 3 as const,
    accent: "primary" as const,
  },
  {
    num: "04",
    icon: CreditCard,
    title: "Tu reçois ton salaire",
    body: "On déduit :",
    bullets: ["Les charges sociales", "Les 300€ de frais fixes"],
    footnote: "Tu reçois une fiche de paie officielle.",
    image: "/images/10.png",
    alt: "Réception du salaire",
    shape: 4 as const,
    accent: "secondary" as const,
  },
];

export default function CommentCaMarche() {
  return (
    <>
      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-dark">
        {/* Mesh gradient + dot grid */}
        <div className="absolute inset-0 about-mesh-bg" />
        <div className="absolute inset-0 about-dot-grid opacity-40" />

        {/* Decorative blurs */}
        <div className="absolute -top-32 -right-32 w-[450px] h-[450px] rounded-full bg-secondary/10 blur-[100px]" />
        <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-primary/15 blur-[120px]" />

        <Container className="relative z-10 py-20 md:py-28 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-sm text-white/80">
              <Compass className="w-4 h-4 text-secondary" />
              Portage salarial
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight font-spartan text-white">
              Le portage salarial,{" "}
              <span className="text-secondary">expliqué simplement</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/60 max-w-xl mx-auto leading-relaxed">
              Découvre comment ça fonctionne en 4 étapes simples.
            </p>

            {/* Quick pills */}
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-secondary/15 backdrop-blur-sm border border-secondary/25 rounded-xl text-secondary font-semibold text-sm">
                <Sparkles className="w-4 h-4" />
                4 étapes
              </span>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.07] backdrop-blur-sm border border-white/10 rounded-xl text-white/70 font-semibold text-sm">
                <Shield className="w-4 h-4 text-sky-400" />
                100% sécurisé
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════ STEPS ═══════════════════ */}
      {steps.map((step, idx) => {
        const Icon = step.icon;
        const isEven = idx % 2 === 1;
        const bgClass = idx % 2 === 0 ? "bg-white" : "bg-light";

        return (
          <section
            key={step.num}
            className={`relative py-24 md:py-32 ${bgClass} overflow-hidden`}
          >
            {/* Faded step number in background */}
            <div className="absolute inset-x-0 top-8 flex justify-center pointer-events-none select-none">
              <span className="text-[10rem] md:text-[16rem] font-black text-dark/[0.02] font-spartan leading-none">
                {step.num}
              </span>
            </div>

            <Container className="relative z-10">
              <div
                className={`grid lg:grid-cols-12 gap-12 lg:gap-16 items-center ${isEven ? "direction-rtl" : ""}`}
              >
                {/* Image column */}
                <div
                  className={`lg:col-span-5 relative ${isEven ? "lg:order-2" : ""}`}
                >
                  <AbstractShape
                    variant={step.shape}
                    className="absolute -inset-8 w-[calc(100%+64px)] h-[calc(100%+64px)] opacity-25"
                  />

                  {/* Accent bar */}
                  <div
                    className={`absolute ${isEven ? "-right-3" : "-left-3"} top-8 bottom-8 w-1 rounded-full bg-linear-to-b from-primary via-secondary to-primary hidden lg:block`}
                  />

                  <div className="relative rounded-3xl overflow-hidden">
                    <Image
                      src={step.image}
                      alt={step.alt}
                      width={500}
                      height={500}
                      className="relative z-10 w-full h-auto object-contain"
                    />
                  </div>

                  {/* Floating step badge */}
                  <div
                    className={`absolute -bottom-4 ${isEven ? "left-4" : "right-4"} z-20 bg-dark/90 backdrop-blur border border-white/10 rounded-2xl px-5 py-3 shadow-xl`}
                  >
                    <p className="text-xs text-white/60 uppercase tracking-wider font-semibold">
                      Étape
                    </p>
                    <p className="text-2xl font-bold text-secondary font-spartan">
                      {step.num}
                    </p>
                  </div>
                </div>

                {/* Text column */}
                <div
                  className={`lg:col-span-7 ${isEven ? "lg:order-1 lg:pr-8" : "lg:pl-8"}`}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                        step.accent === "primary"
                          ? "bg-linear-to-br from-primary/20 to-primary/5"
                          : "bg-linear-to-br from-secondary/20 to-secondary/5"
                      }`}
                    >
                      <Icon
                        className={`w-7 h-7 ${step.accent === "primary" ? "text-primary" : "text-secondary"}`}
                      />
                    </div>
                    <span className="text-secondary font-semibold tracking-wide uppercase text-sm">
                      Étape {step.num}
                    </span>
                  </div>

                  <h2 className="text-3xl md:text-5xl font-bold text-dark mb-6 font-spartan">
                    {step.title}
                  </h2>

                  {step.body && (
                    <p className="text-slate text-lg leading-relaxed mb-6 max-w-xl">
                      {step.body}
                    </p>
                  )}

                  {step.bullets && (
                    <div className="flex flex-wrap gap-3 mb-6">
                      {step.bullets.map((bullet) => (
                        <span
                          key={bullet}
                          className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-light border border-light hover:border-secondary/40 hover:bg-secondary/5 transition-all duration-300"
                        >
                          <span className="w-2 h-2 rounded-full bg-secondary group-hover:scale-125 transition-transform" />
                          <span className="text-dark font-medium">
                            {bullet}
                          </span>
                        </span>
                      ))}
                    </div>
                  )}

                  {step.footnote && (
                    <p className="text-primary font-semibold text-lg flex items-center gap-2">
                      <span className="w-6 h-0.5 rounded-full bg-primary" />
                      {step.footnote}
                    </p>
                  )}
                </div>
              </div>
            </Container>
          </section>
        );
      })}

      {/* ═══════════════════ RECAP ═══════════════════ */}
      <section className="relative py-28 md:py-36 bg-dark overflow-hidden">
        <div className="absolute inset-0 about-dot-grid opacity-30" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary/10 rounded-full blur-[100px]" />

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-6">
              En résumé
            </p>

            <div className="relative inline-block">
              <span className="about-quote-mark absolute -top-16 -left-10 text-[10rem] font-black text-secondary/10 font-spartan leading-none select-none pointer-events-none">
                &ldquo;
              </span>
              <h2 className="relative text-3xl md:text-5xl lg:text-6xl font-bold text-white font-spartan leading-snug">
                Tu travailles.{" "}
                <span className="text-secondary">On gère tout</span> le reste.
              </h2>
              <span className="about-quote-mark absolute -bottom-20 -right-6 text-[10rem] font-black text-secondary/10 font-spartan leading-none select-none pointer-events-none rotate-180">
                &ldquo;
              </span>
            </div>

            <div className="w-20 h-1 bg-secondary rounded-full mx-auto mt-12" />

            {/* Mini recap cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14 about-stagger">
              {steps.map((s) => {
                const StepIcon = s.icon;
                return (
                  <div
                    key={s.num}
                    className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center"
                  >
                    <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center mx-auto mb-3">
                      <StepIcon className="w-5 h-5 text-secondary" />
                    </div>
                    <p className="text-xs text-white/40 uppercase tracking-wider mb-1">
                      Étape {s.num}
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {s.title}
                    </p>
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
                Une question ?
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-dark font-spartan mb-4">
                Contacte-nous
              </h2>
              <p className="text-slate text-lg max-w-md mx-auto">
                Envie d&apos;en savoir plus ? Notre équipe est là pour toi.
              </p>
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
            Prêt à te lancer ?
          </h2>
          <p className="text-white/70 mb-10 max-w-xl mx-auto text-lg leading-relaxed">
            Simule ton salaire en quelques clics et découvre ce que tu peux
            gagner.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              href="/simulation"
              variant="secondary"
              size="lg"
              icon="rocket"
            >
              Simuler mon salaire
            </Button>
            <Button
              href="/nos-frais"
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              <ArrowRight className="w-5 h-5" />
              Voir nos tarifs
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
