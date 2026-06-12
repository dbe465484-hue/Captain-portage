import { Metadata } from "next";
import { Container, FAQAccordion, Button } from "@/components";
import {
  HelpCircle,
  MessageCircleQuestion,
  MapPin,
  Mail,
  Sparkles,
  ArrowRight,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "FAQ | Captain Portage",
  description:
    "Toutes vos questions sur le portage salarial avec Captain Portage. Chômage, fiche de paie, contrat, et plus encore.",
};

const faqItems = [
  {
    question: "Est-ce que je cotise au chômage ?",
    answer:
      "Oui. Tu es salarié en portage, donc tu bénéficies des droits sociaux classiques. Tu cotises à Pôle emploi et tu peux prétendre aux allocations chômage en cas de fin de mission, comme n'importe quel salarié.",
    icon: "shield" as const,
  },
  {
    question: "Ai-je une fiche de paie ?",
    answer:
      "Oui, chaque mois. Tu reçois une fiche de paie officielle comme tout salarié. Elle détaille ton salaire brut, les cotisations sociales, et ton salaire net.",
    icon: "file" as const,
  },
  {
    question: "Puis-je arrêter quand je veux ?",
    answer:
      "Oui, selon les modalités légales de ton contrat. Comme tout contrat de travail, il y a une période de préavis à respecter, mais tu restes libre de mettre fin à la collaboration.",
    icon: "shield" as const,
  },
  {
    question: "Dois-je créer une entreprise ?",
    answer:
      "Non. C'est tout l'avantage du portage salarial ! Tu n'as pas besoin de créer de structure juridique. Captain Portage est ton employeur et gère toutes les formalités administratives.",
    icon: "file" as const,
  },
  {
    question: "Qui facture le client ?",
    answer:
      "Captain Portage. C'est nous qui émettons les factures à ton client, qui encaissons les paiements, et qui transformons ce chiffre d'affaires en salaire pour toi.",
    icon: "euro" as const,
  },
  {
    question: "Comment sont calculés les 300€ de frais ?",
    answer:
      "C'est un forfait fixe mensuel, indépendant de ton chiffre d'affaires. Que tu factures 5 000€ ou 15 000€ par mois, tu paies toujours 300€. Pas de surprise, pas de pourcentage.",
    icon: "euro" as const,
  },
  {
    question: "Ai-je accès à une mutuelle ?",
    answer:
      "Oui. En tant que salarié porté, tu bénéficies d'une couverture santé collective obligatoire. Tu peux également souscrire à des options supplémentaires selon tes besoins.",
    icon: "shield" as const,
  },
  {
    question: "Est-ce que je cotise pour la retraite ?",
    answer:
      "Oui. Tu cotises aux régimes de retraite de base et complémentaire comme tout salarié. Tes trimestres sont validés et tu accumules des droits à la retraite.",
    icon: "shield" as const,
  },
  {
    question: "Puis-je déduire des frais professionnels ?",
    answer:
      "Oui. Les frais professionnels liés à ton activité (déplacements, matériel, formations...) peuvent être refacturés au client et remboursés sans charges, dans la limite des plafonds légaux.",
    icon: "euro" as const,
  },
  {
    question: "Combien de temps faut-il pour démarrer ?",
    answer:
      "Très rapidement ! Une fois ta mission trouvée et les documents signés, tu peux démarrer en quelques jours. On s'occupe de toute la partie administrative pour que tu puisses te concentrer sur ton travail.",
    icon: "clock" as const,
  },
];

export default function FAQ() {
  return (
    <>
      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-dark">
        {/* Mesh gradient */}
        <div className="absolute inset-0 about-mesh-bg" />
        <div className="absolute inset-0 about-dot-grid opacity-40" />

        {/* Floating question marks */}
        <span className="faq-float-mark absolute top-20 left-[10%] text-[8rem] font-black text-white/[0.06] font-spartan select-none pointer-events-none">
          ?
        </span>
        <span className="faq-float-mark-alt absolute bottom-16 right-[15%] text-[6rem] font-black text-secondary/[0.08] font-spartan select-none pointer-events-none rotate-12">
          ?
        </span>
        <span className="faq-float-mark absolute top-32 right-[30%] text-[5rem] font-black text-primary/[0.06] font-spartan select-none pointer-events-none -rotate-6">
          ?
        </span>

        {/* Blurred orbs */}
        <div className="absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full bg-secondary/10 blur-[100px]" />
        <div className="absolute -bottom-40 -left-40 w-[350px] h-[350px] rounded-full bg-primary/15 blur-[120px]" />

        <Container className="relative z-10 py-20 md:py-28 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-sm text-white/80">
              <MessageCircleQuestion className="w-4 h-4 text-secondary" />
              Centre d&apos;aide
            </div>

            {/* Icon */}
            <div className="flex justify-center">
              <div className="w-20 h-20 rounded-3xl bg-linear-to-br from-secondary to-secondary/70 flex items-center justify-center shadow-xl shadow-secondary/20">
                <HelpCircle className="w-10 h-10 text-white" />
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight font-spartan text-white">
              Questions{" "}
              <span className="text-secondary">fréquentes</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/60 max-w-xl mx-auto leading-relaxed">
              Tu as des questions ? On a les réponses.
            </p>

            {/* Quick stat pills */}
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.07] backdrop-blur-sm border border-white/10 rounded-xl text-white/70 text-sm font-medium">
                <Sparkles className="w-4 h-4 text-secondary" />
                10 réponses clés
              </span>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.07] backdrop-blur-sm border border-white/10 rounded-xl text-white/70 text-sm font-medium">
                <Clock className="w-4 h-4 text-sky-400" />
                Lecture 5 min
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════ FAQ ACCORDION ═══════════════════ */}
      <section className="relative py-24 md:py-32 bg-light overflow-hidden">
        {/* Faded background word */}
        <div className="absolute inset-x-0 top-8 flex justify-center pointer-events-none select-none">
          <span className="text-[8rem] md:text-[12rem] font-black text-dark/[0.03] font-spartan leading-none">
            FAQ
          </span>
        </div>

        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto">
            {/* Section header */}
            <div className="text-center mb-14">
              <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
                Tout savoir
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-dark font-spartan mb-4">
                Les essentiels du portage
              </h2>
              <div className="w-16 h-1 bg-secondary rounded-full mx-auto" />
            </div>

            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </section>

      {/* ═══════════════════ STILL HAVE QUESTIONS ═══════════════════ */}
      <section className="relative py-24 md:py-32 bg-white overflow-hidden">
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">
                Besoin d&apos;aide ?
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-dark font-spartan mb-4">
                Tu n&apos;as pas trouvé ta réponse ?
              </h2>
              <p className="text-slate text-lg max-w-md mx-auto">
                Contacte-nous directement, on sera ravis de t&apos;aider.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {/* Address */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=51+Av.+du+Mar%C3%A9chal+Joffre%2C+92000+Nanterre%2C+France"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-light rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center overflow-hidden"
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
                className="group relative bg-light rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center overflow-hidden"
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
            Simule ton salaire et découvre ce que Captain Portage peut faire pour toi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              href="/simulation"
              variant="secondary"
              size="lg"
              icon="rocket"
            >
              Faire ma simulation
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
