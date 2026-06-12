"use client";

import Image from "next/image";
import { useState } from "react";
import { Container, Section, Button, AbstractShape } from "@/components";
import { 
  Shield, 
  Wallet, 
  Users, 
  Rocket,
  FileText,
  Briefcase,
  BadgeCheck,
  Heart,
  Anchor,
  ArrowRight
} from "lucide-react";

export default function Home() {
  const [chiffreAffaires, setChiffreAffaires] = useState(10000);
  const [fraisPro, setFraisPro] = useState(false);

  return (
    <>
      {/* 🔥 HERO SECTION */}
      <section className="relative bg-white overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#7BC340] rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-[#0065B3] rounded-full blur-3xl" />
        </div>

        <Container className="relative py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight font-spartan text-[#0A1A2E]">
                Freelance dans l&apos;âme.{" "}
                <span className="text-[#7BC340]">Salarié dans le statut.</span>
              </h1>
              <p className="text-xl md:text-2xl text-[#364557]">
                Avec Captain Portage, tu gardes ta liberté, ta sécurité sociale, ton chômage… et zéro prise de tête administrative.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button href="/simulation" variant="secondary" size="lg" icon="rocket">
                  Faire ma simulation
                </Button>
                <Button href="/contact" variant="outline" size="lg" className="border-[#0A1A2E] text-[#0A1A2E] hover:bg-[#0A1A2E] hover:text-white">
                  <Anchor className="w-5 h-5 mr-2" />
                  Monter à bord
                </Button>
              </div>
            </div>

            <div className="relative flex justify-center items-center">
              <AbstractShape variant={1} className="absolute inset-0 w-full h-full opacity-20" />
              <Image
                src="/images/11.png"
                alt="Captain Portage Hero"
                width={500}
                height={500}
                className="w-auto h-auto max-h-[480px] object-contain z-10"
                priority
              />
              
              {/* Floating badges */}
              <div className="absolute top-10 right-0 bg-[#7BC340] text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg animate-bounce-slow z-20">
                300€/mois fixe
              </div>
              <div className="absolute bottom-20 left-0 bg-[#0A1A2E] text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg z-20">
                Zéro Frais Cachés
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 💰 SIMULATION WIDGET - Style Weepo */}
      <section className="bg-[#F0F3F5] py-16 overflow-hidden">
        <Container>
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Image côté gauche */}
            <div className="relative flex justify-center">
              <AbstractShape variant={2} className="absolute inset-0 w-full h-full opacity-20" />
              {/* Personnage Captain Portage */}
              <Image
                src="/images/7.png"
                alt="Captain Portage - Simulation"
                width={400}
                height={400}
                className="relative z-10 w-auto h-auto max-h-[400px] object-contain"
              />
            </div>

            {/* Formulaire de simulation côté droit */}
            <div className="bg-[#0A1A2E] rounded-3xl p-8 md:p-10 shadow-2xl">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 font-spartan">
                Votre simulation en portage salarial
              </h2>

              {/* Chiffre d'affaires */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-white mb-4 uppercase tracking-wide">
                  Chiffre d&apos;affaires réalisé par mois
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <input
                      type="range"
                      min="3000"
                      max="30000"
                      step="500"
                      value={chiffreAffaires}
                      onChange={(e) => setChiffreAffaires(Number(e.target.value))}
                      className="w-full h-2 bg-[#364557] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-[#0065B3] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
                    />
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      value={chiffreAffaires}
                      onChange={(e) => setChiffreAffaires(Number(e.target.value))}
                      className="w-24 px-3 py-2 text-lg font-bold text-[#0A1A2E] bg-white rounded-xl text-right pr-7 border-2 border-transparent focus:border-[#0065B3] focus:outline-none"
                    />
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[#0065B3] font-semibold text-sm">€</span>
                  </div>
                </div>
              </div>

              {/* Frais professionnels toggle */}
              <div className="mb-10">
                <label className="block text-sm font-semibold text-white mb-4 uppercase tracking-wide">
                  Frais professionnels
                </label>
                <button
                  onClick={() => setFraisPro(!fraisPro)}
                  className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
                    fraisPro ? 'bg-[#7BC340]' : 'bg-[#364557]'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${
                      fraisPro ? 'left-7' : 'left-0.5'
                    }`}
                  />
                </button>
              </div>

              {/* Boutons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => window.location.href = '/simulation'}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#E8D4B0] text-[#0A1A2E] font-semibold rounded-xl hover:bg-[#DCC9A5] transition-colors"
                >
                  Voir ma simulation
                  <ArrowRight className="w-5 h-5" />
                </button>
                <a 
                  href="mailto:contact@captain-portage.fr"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#0065B3] text-white font-semibold rounded-xl hover:bg-[#005299] transition-colors"
                >
                  Nous contacter
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 🎯 C'EST QUOI LE PORTAGE SALARIAL ? */}
      <Section background="light">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0A1A2E] mb-6 font-spartan">
                C&apos;est quoi le portage salarial ?
              </h2>
              <p className="text-xl text-[#0065B3] font-semibold mb-6">
                Le portage salarial, c&apos;est le meilleur des deux mondes.
              </p>
              <ul className="space-y-4 text-[#364557] text-lg">
                <li className="flex items-start gap-3">
                  <BadgeCheck className="w-6 h-6 text-[#7BC340] flex-shrink-0 mt-1" />
                  <span>Tu trouves ta mission comme un freelance.</span>
                </li>
                <li className="flex items-start gap-3">
                  <BadgeCheck className="w-6 h-6 text-[#7BC340] flex-shrink-0 mt-1" />
                  <span>Nous te salarions légalement.</span>
                </li>
                <li className="flex items-start gap-3">
                  <BadgeCheck className="w-6 h-6 text-[#7BC340] flex-shrink-0 mt-1" />
                  <span>On facture le client.</span>
                </li>
                <li className="flex items-start gap-3">
                  <BadgeCheck className="w-6 h-6 text-[#7BC340] flex-shrink-0 mt-1" />
                  <span>On gère les contrats, la paie, les cotisations.</span>
                </li>
              </ul>
              <p className="text-xl text-[#0A1A2E] font-semibold mt-8">
                Toi, tu te concentres sur ton expertise.
              </p>
            </div>
            <div className="relative">
              <AbstractShape variant={3} className="absolute inset-0 w-full h-full opacity-20" />
              <Image
                src="/images/3.png"
                alt="Le portage salarial expliqué"
                width={500}
                height={500}
                className="relative z-10 w-full h-auto object-contain rounded-2xl"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* ⚓ POURQUOI CAPTAIN PORTAGE ? */}
      <Section background="dark">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white font-spartan">
              Pourquoi Captain Portage ?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* 💰 Frais fixes transparents */}
            <div className="bg-white/10 p-8 rounded-2xl hover:bg-white/15 transition-all duration-300">
              <div className="w-16 h-16 bg-[#7BC340] rounded-full flex items-center justify-center mb-6">
                <Wallet className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Frais fixes transparents</h3>
              <p className="text-3xl font-bold text-[#7BC340] mb-2">300€ par mois.</p>
              <p className="text-white/80 text-lg">
                Pas de pourcentage. Pas de surprise.
              </p>
            </div>

            {/* 🛡 Sécurité totale */}
            <div className="bg-white/10 p-8 rounded-2xl hover:bg-white/15 transition-all duration-300">
              <div className="w-16 h-16 bg-[#0065B3] rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Sécurité totale</h3>
              <ul className="space-y-2 text-white/80 text-lg">
                <li className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#7BC340]" />
                  Fiche de paie
                </li>
                <li className="flex items-center gap-2">
                  <BadgeCheck className="w-5 h-5 text-[#7BC340]" />
                  Cotisations retraite
                </li>
                <li className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#7BC340]" />
                  Assurance chômage
                </li>
                <li className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-[#7BC340]" />
                  Mutuelle
                </li>
              </ul>
            </div>

            {/* 🧭 Accompagnement humain */}
            <div className="bg-white/10 p-8 rounded-2xl hover:bg-white/15 transition-all duration-300">
              <div className="w-16 h-16 bg-[#7BC340] rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Accompagnement humain</h3>
              <p className="text-white/80 text-lg">
                Un interlocuteur dédié.<br />
                <span className="text-[#7BC340] font-semibold">Pas un call center robotisé.</span>
              </p>
            </div>

            {/* 🚀 Pensé pour les consultants IT */}
            <div className="bg-white/10 p-8 rounded-2xl hover:bg-white/15 transition-all duration-300">
              <div className="w-16 h-16 bg-[#0065B3] rounded-full flex items-center justify-center mb-6">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Pensé pour les consultants IT ambitieux</h3>
              <p className="text-white/80 text-lg">
                Développeurs, ingénieurs, data, cloud, cybersécurité, experts tech indépendants.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Button href="/simulation" size="lg" variant="secondary" icon="rocket">
              Estimer mon salaire
            </Button>
          </div>
        </Container>
      </Section>

      {/* 🗺 COMMENT ÇA MARCHE ? */}
      <Section background="white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A1A2E] font-spartan">
              Comment ça marche ?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Step 1 */}
            <div className="relative bg-white p-8 rounded-2xl shadow-lg">
              <div className="absolute -top-4 -left-4 w-14 h-14 bg-[#0065B3] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                1
              </div>
              <div className="pt-6">
                <h3 className="text-xl font-bold text-[#0A1A2E] mb-4">Tu trouves ta mission</h3>
                <p className="text-[#364557] text-lg">
                  Tu négocies ton TJM librement.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative bg-white p-8 rounded-2xl shadow-lg">
              <div className="absolute -top-4 -left-4 w-14 h-14 bg-[#7BC340] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                2
              </div>
              <div className="pt-6">
                <h3 className="text-xl font-bold text-[#0A1A2E] mb-4">On contractualise</h3>
                <p className="text-[#364557] text-lg">
                  On signe avec ton client.<br />
                  Tu deviens salarié en portage.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative bg-white p-8 rounded-2xl shadow-lg">
              <div className="absolute -top-4 -left-4 w-14 h-14 bg-[#0065B3] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                3
              </div>
              <div className="pt-6">
                <h3 className="text-xl font-bold text-[#0A1A2E] mb-4">Tu es payé</h3>
                <p className="text-[#364557] text-lg">
                  On facture, on encaisse, on transforme en salaire.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-2xl font-bold text-[#0A1A2E] mb-8">
              Simple. Clair. Efficace.
            </p>
            <Button href="/simulation" size="lg" variant="secondary" icon="rocket">
              Simuler mon salaire
            </Button>
          </div>
        </Container>
      </Section>

      {/* 💬 TÉMOIGNAGES */}
      <Section background="light">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A1A2E] font-spartan">
              Témoignages
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-[#F0F3F5] p-8 rounded-2xl">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-[#7BC340]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-[#364557] text-lg mb-6 italic">
                &quot;Je voulais la liberté du freelance sans l&apos;angoisse administrative. Captain a tout simplifié.&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#0065B3] rounded-full flex items-center justify-center text-white font-bold">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold text-[#0A1A2E]">— Consultant IT</p>
                </div>
              </div>
            </div>

            <div className="bg-[#F0F3F5] p-8 rounded-2xl">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-[#7BC340]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-[#364557] text-lg mb-6 italic">
                &quot;Les 300€ fixes m&apos;ont convaincu. Transparent et efficace.&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#7BC340] rounded-full flex items-center justify-center text-white font-bold">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold text-[#0A1A2E]">— Ingénieur Data</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 🎯 SECTION FINALE */}
      <section className="bg-[#0A1A2E] py-20">
        <Container className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 font-spartan">
            Prêt à naviguer autrement ?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/simulation" variant="secondary" size="lg" icon="rocket">
              Faire ma simulation
            </Button>
            <Button href="/contact" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-[#0A1A2E]">
              <Anchor className="w-5 h-5 mr-2" />
              Monter à bord
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
