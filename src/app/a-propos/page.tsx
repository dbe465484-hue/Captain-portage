import { Metadata } from "next";
import Image from "next/image";
import { Container, Section, Button, AbstractShape } from "@/components";
import {
  Target,
  Eye,
  Heart,
  Users,
  MapPin,
  Mail,
  Sparkles,
  Compass,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "À Propos | Captain Portage",
  description:
    "Découvrez pourquoi Captain Portage existe et notre mission d'accompagner les consultants indépendants avec transparence et simplicité.",
};

export default function APropos() {
  return (
    <>
      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-dark">
        {/* Mesh gradient layer */}
        <div className="absolute inset-0 about-mesh-bg" />

        {/* Dot-grid overlay */}
        <div className="absolute inset-0 about-dot-grid opacity-60" />

        {/* Decorative orbs */}
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-secondary/10 blur-[100px]" />
        <div className="absolute -bottom-40 -left-40 w-[450px] h-[450px] rounded-full bg-primary/15 blur-[120px]" />

        <Container className="relative z-10 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Copy */}
            <div className="space-y-8 max-w-xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-sm text-white/80">
                <Compass className="w-4 h-4 text-secondary" />
                Notre histoire
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight font-spartan text-white">
                Pourquoi Captain&nbsp;Portage{" "}
                <span className="text-secondary">existe&nbsp;?</span>
              </h1>

              <p className="text-xl md:text-2xl text-white/70 leading-relaxed">
                Le portage salarial est souvent perçu comme{" "}
                <span className="text-white font-medium">complexe</span>,{" "}
                <span className="text-white font-medium">administratif</span>,{" "}
                <span className="text-white font-medium">froid</span>.
                <br className="hidden md:block" />
                On a décidé de changer ça.
              </p>

              {/* Floating stat tags */}
              <div className="flex flex-wrap gap-3 pt-2">
                <span className="about-float-tag inline-flex items-center gap-2 px-5 py-2.5 bg-secondary/15 backdrop-blur-sm border border-secondary/25 rounded-xl text-secondary font-semibold text-sm">
                  <Sparkles className="w-4 h-4" />
                  300 € / mois
                </span>
                <span className="about-float-tag-delay inline-flex items-center gap-2 px-5 py-2.5 bg-primary/15 backdrop-blur-sm border border-primary/25 rounded-xl text-sky-300 font-semibold text-sm">
                  <Heart className="w-4 h-4" />
                  Zéro prise de tête
                </span>
              </div>
            </div>

            {/* Illustration */}
            <div className="relative hidden lg:flex justify-center">
              {/* Abstract shape behind character */}
              <AbstractShape
                variant={4}
                className="absolute -inset-10 w-[calc(100%+80px)] h-[calc(100%+80px)] opacity-25"
              />
              {/* White glass card behind illustration for depth */}
              <div className="absolute top-10 left-6 right-6 bottom-6 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10" />

              <Image
                src="/images/8.png"
                alt="Équipe Captain Portage"
                width={500}
                height={500}
                className="relative z-10 w-full max-w-md h-auto object-contain drop-shadow-2xl"
                priority
              />

              {/* Small floating badge */}
              <div className="absolute -bottom-3 right-8 z-20 bg-dark/90 backdrop-blur border border-white/10 rounded-2xl px-5 py-3 shadow-xl">
                <p className="text-xs text-white/60 uppercase tracking-wider font-semibold">Transparence</p>
                <p className="text-lg font-bold text-secondary font-spartan">100 %</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════ VALUES ═══════════════════ */}
      <section className="relative py-24 md:py-32 bg-light overflow-hidden">
        {/* Large faded heading behind content */}
        <div className="absolute inset-x-0 top-12 flex justify-center pointer-events-none select-none">
          <span className="text-[8rem] md:text-[12rem] font-black text-dark/[0.03] font-spartan leading-none">
            Valeurs
          </span>
        </div>

        <Container className="relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
              Nos piliers
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-dark font-spartan mb-4">
              On a décidé de le rendre
            </h2>
            <div className="w-16 h-1 bg-secondary rounded-full mx-auto" />
          </div>

          {/* Bento grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 about-stagger">
            {/* Clair */}
            <div className="about-value-card group bg-white rounded-2xl p-8 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-primary/15 to-primary/5 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-dark mb-2 font-spartan">
                Clair
              </h3>
              <p className="text-slate leading-relaxed">
                Pas de jargon. Pas de documents illisibles.
              </p>
            </div>

            {/* Transparent */}
            <div className="about-value-card group bg-white rounded-2xl p-8 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-secondary/15 to-secondary/5 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <Target className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-dark mb-2 font-spartan">
                Transparent
              </h3>
              <p className="text-slate leading-relaxed">
                300€ par mois. Point final.
              </p>
            </div>

            {/* Accessible */}
            <div className="about-value-card group bg-white rounded-2xl p-8 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-primary/15 to-primary/5 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-dark mb-2 font-spartan">
                Accessible
              </h3>
              <p className="text-slate leading-relaxed">
                Un vrai interlocuteur. Pas un bot.
              </p>
            </div>

            {/* Moderne */}
            <div className="about-value-card group bg-white rounded-2xl p-8 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-secondary/15 to-secondary/5 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-dark mb-2 font-spartan">
                Moderne
              </h3>
              <p className="text-slate leading-relaxed">
                Pensé pour les consultants d&apos;aujourd&apos;hui.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════ STORY ═══════════════════ */}
      <section className="relative py-24 md:py-32 bg-white overflow-hidden">
        {/* Decorative diagonal line */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-light/50 -skew-x-6 origin-top-right translate-x-20 hidden lg:block" />
        </div>

        <Container className="relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Image column */}
            <div className="lg:col-span-5 relative">
              <AbstractShape
                variant={1}
                className="absolute -inset-8 w-[calc(100%+64px)] h-[calc(100%+64px)] opacity-25"
              />

              {/* Accent line */}
              <div className="absolute -left-3 top-8 bottom-8 w-1 rounded-full bg-linear-to-b from-primary via-secondary to-primary hidden lg:block" />

              <div className="relative rounded-3xl overflow-hidden">
                <Image
                  src="/images/9.png"
                  alt="Notre histoire"
                  width={500}
                  height={500}
                  className="relative z-10 w-full h-auto object-contain"
                />
              </div>

              {/* Floating badge */}
              <div className="absolute -right-4 -bottom-4 z-20 bg-secondary text-white rounded-2xl px-5 py-3 shadow-xl">
                <p className="text-2xl font-bold font-spartan">+100</p>
                <p className="text-xs font-medium text-white/80">Consultants actifs</p>
              </div>
            </div>

            {/* Text column */}
            <div className="lg:col-span-7 lg:pl-8">
              <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
                Notre ADN
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-dark mb-8 font-spartan leading-tight">
                Né pour les talents<br />
                d&apos;aujourd&apos;hui
              </h2>

              <p className="text-slate text-lg leading-relaxed mb-10 max-w-xl">
                Captain Portage est né pour accompagner une nouvelle génération de consultants.
              </p>

              {/* Trait tags */}
              <div className="flex flex-wrap gap-3">
                {["Indépendants", "Ambitieux", "Exigeants"].map((trait) => (
                  <span
                    key={trait}
                    className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-light border border-light hover:border-secondary/40 hover:bg-secondary/5 transition-all duration-300 cursor-default"
                  >
                    <span className="w-2 h-2 rounded-full bg-secondary group-hover:scale-125 transition-transform" />
                    <span className="text-dark font-semibold text-lg">
                      {trait}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════ MISSION ═══════════════════ */}
      <section className="relative py-28 md:py-36 bg-dark overflow-hidden">
        {/* Background abstract shapes */}
        <div className="absolute inset-0 about-dot-grid opacity-30" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary/10 rounded-full blur-[100px]" />

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-6">
              Notre mission
            </p>

            {/* Decorative quote mark */}
            <div className="relative inline-block">
              <span className="about-quote-mark absolute -top-16 -left-10 text-[10rem] font-black text-secondary/10 font-spartan leading-none select-none pointer-events-none">
                &ldquo;
              </span>
              <h2 className="relative text-3xl md:text-5xl lg:text-6xl font-bold text-white font-spartan leading-snug">
                Permettre aux talents de travailler{" "}
                <span className="text-secondary">librement</span> sans
                sacrifier leur{" "}
                <span className="text-sky-400">sécurité</span>.
              </h2>
              <span className="about-quote-mark absolute -bottom-20 -right-6 text-[10rem] font-black text-secondary/10 font-spartan leading-none select-none pointer-events-none rotate-180">
                &ldquo;
              </span>
            </div>

            <div className="w-20 h-1 bg-secondary rounded-full mx-auto mt-12" />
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
                Contactez-nous
              </h2>
              <p className="text-slate text-lg max-w-md mx-auto">
                Envie d&apos;en savoir plus ? Notre équipe est là pour toi.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {/* Address */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=51+Av.+du+Mar%C3%A9chal+Joffre%2C+92000+Nanterre%2C+France"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center overflow-hidden"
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

              {/* Email */}
              <a
                href="mailto:contact@captain-portage.fr"
                className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center overflow-hidden"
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
        {/* Decorative elements */}
        <div className="absolute inset-0 about-dot-grid opacity-20" />
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-secondary/15 rounded-full blur-[100px]" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-dark/20 rounded-full blur-[100px]" />

        <Container className="relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-spartan">
            Prêt à monter à bord ?
          </h2>
          <p className="text-white/70 mb-10 max-w-xl mx-auto text-lg leading-relaxed">
            Rejoins une aventure où liberté et sécurité ne sont plus incompatibles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              href="/simulation"
              variant="secondary"
              size="lg"
              icon="anchor"
            >
              Monter à bord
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
