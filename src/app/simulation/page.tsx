"use client";

import { useState, useEffect } from "react";
import { Container, Button } from "@/components";
import {
  Calculator,
  MapPin,
  HelpCircle,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function Simulation() {
  // Inputs
  const [tjm, setTjm] = useState<number>(500);
  const [joursParMois, setJoursParMois] = useState<number>(20);
  const [fraisPro, setFraisPro] = useState<number>(500);
  const [tauxPrelevement, setTauxPrelevement] = useState<number>(0);

  // Results
  const [results, setResults] = useState({
    ca: 0,
    fraisGestion: 300,
    fraisComplementaires: 0,
    masseSalariale: 0,
    salaireBrut: 0,
    chargesPatronales: 0,
    reserveFinanciere: 0,
    chargesSociales: 0,
    salaireNet: 0,
    impots: 0,
    fraisRembourses: 0,
    percuNet: 0,
    tauxTransformation: 0,
    allocationChomage: 0,
    salaireAnnuelBrut: 0,
  });

  const calculateSalary = () => {
    const ca = tjm * joursParMois;
    const fraisGestion = 300; // Captain Portage: 300€ fixe
    const fraisComplementaires = ca * 0.02; // ~2% frais complémentaires (RC Pro, médecine travail, etc.)
    
    const montantDisponible = ca - fraisGestion - fraisComplementaires;
    
    // Répartition standard portage salarial
    const tauxChargesPatronales = 0.32;
    const tauxChargesSalariales = 0.22;
    const tauxReserve = 0.06;
    
    const masseSalariale = montantDisponible * 0.7;
    const chargesPatronales = masseSalariale * tauxChargesPatronales;
    const reserveFinanciere = masseSalariale * tauxReserve;
    const salaireBrut = masseSalariale - chargesPatronales - reserveFinanciere;
    
    const chargesSociales = salaireBrut * tauxChargesSalariales;
    const salaireNetAvantImpots = salaireBrut - chargesSociales;
    
    const impots = salaireNetAvantImpots * (tauxPrelevement / 100);
    const salaireNet = salaireNetAvantImpots - impots;
    
    const percuNet = salaireNet + fraisPro;
    
    const tauxTransformation = ca > 0 ? (percuNet / ca) * 100 : 0;
    
    // Estimation allocation chômage (~57% du brut)
    const allocationChomage = salaireBrut * 0.57;
    
    const salaireAnnuelBrut = salaireBrut * 12;

    setResults({
      ca,
      fraisGestion,
      fraisComplementaires: Math.round(fraisComplementaires),
      masseSalariale: Math.round(masseSalariale),
      salaireBrut: Math.round(salaireBrut),
      chargesPatronales: Math.round(chargesPatronales),
      reserveFinanciere: Math.round(reserveFinanciere),
      chargesSociales: Math.round(chargesSociales),
      salaireNet: Math.round(salaireNet),
      impots: Math.round(impots),
      fraisRembourses: fraisPro,
      percuNet: Math.round(percuNet),
      tauxTransformation: Math.round(tauxTransformation * 100) / 100,
      allocationChomage: Math.round(allocationChomage),
      salaireAnnuelBrut: Math.round(salaireAnnuelBrut),
    });
  };

  useEffect(() => {
    calculateSalary();
  }, [tjm, joursParMois, fraisPro, tauxPrelevement]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <>
      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden bg-dark">
        {/* Mesh gradient layer */}
        <div className="absolute inset-0 about-mesh-bg" />

        {/* Dot-grid overlay */}
        <div className="absolute inset-0 about-dot-grid opacity-60" />

        {/* Decorative orbs */}
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-secondary/10 blur-[100px]" />
        <div className="absolute -bottom-40 -left-40 w-[450px] h-[450px] rounded-full bg-primary/15 blur-[120px]" />

        <Container className="relative z-10 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            {/* Badge pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-sm text-white/80">
              <Calculator className="w-4 h-4 text-secondary" />
              Simulateur de salaire
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-spartan text-white">
              Simulation portage salarial&nbsp;:{" "}
              <span className="text-secondary">zéro frais cachés</span>
            </h1>

            {/* Floating tags */}
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <span className="about-float-tag inline-flex items-center gap-2 px-5 py-2.5 bg-secondary/15 backdrop-blur-sm border border-secondary/25 rounded-xl text-secondary font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                Frais fixes 300€/mois
              </span>
              <span className="about-float-tag-delay inline-flex items-center gap-2 px-5 py-2.5 bg-primary/15 backdrop-blur-sm border border-primary/25 rounded-xl text-sky-300 font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                Accompagnement personnalisé
              </span>
              <span className="about-float-tag inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl text-white/80 font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4 text-secondary" />
                Label Zéro Frais Caché
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════ CALCULATOR ═══════════════════ */}
      <section className="relative bg-light py-16 md:py-20">
        {/* Watermark */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 text-[120px] md:text-[180px] font-bold font-spartan text-dark/[0.02] select-none pointer-events-none leading-none">
          SIMULATEUR
        </div>

        <Container className="relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">

            {/* ────── Inputs ────── */}
            <div className="bg-white rounded-2xl shadow-xl border border-slate/10 overflow-hidden">
              {/* Card header */}
              <div className="bg-dark px-6 py-5">
                <h2 className="text-xl font-bold text-white font-spartan flex items-center gap-3">
                  <Calculator className="w-5 h-5 text-secondary" />
                  Vos paramètres
                </h2>
              </div>

              <div className="p-6 md:p-8 space-y-7">
                {/* TJM */}
                <div>
                  <label className="block text-xs font-semibold text-slate uppercase tracking-widest mb-2">
                    Taux Journalier Moyen (TJM)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={tjm}
                      onChange={(e) => setTjm(Number(e.target.value))}
                      className="w-full px-4 py-4 text-2xl font-bold text-dark border-2 border-primary/30 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate font-semibold">€</span>
                  </div>
                  <input
                    type="range"
                    min="200"
                    max="1500"
                    value={tjm}
                    onChange={(e) => setTjm(Number(e.target.value))}
                    className="w-full mt-3 accent-primary"
                  />
                  <div className="flex justify-between text-xs text-slate/60 mt-1">
                    <span>200 €</span>
                    <span>1 500 €</span>
                  </div>
                </div>

                {/* Nombre de jours */}
                <div>
                  <label className="block text-xs font-semibold text-slate uppercase tracking-widest mb-2">
                    Nombre de jours travaillés
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={joursParMois}
                      onChange={(e) => setJoursParMois(Number(e.target.value))}
                      className="w-full px-4 py-4 text-2xl font-bold text-dark border-2 border-slate/20 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate font-semibold">jours</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="25"
                    value={joursParMois}
                    onChange={(e) => setJoursParMois(Number(e.target.value))}
                    className="w-full mt-3 accent-primary"
                  />
                  <div className="flex justify-between text-xs text-slate/60 mt-1">
                    <span>1 jour</span>
                    <span>25 jours</span>
                  </div>
                </div>

                {/* Frais professionnels */}
                <div>
                  <label className="block text-xs font-semibold text-slate uppercase tracking-widest mb-2">
                    Frais professionnels
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={fraisPro}
                      onChange={(e) => setFraisPro(Number(e.target.value))}
                      className="w-full px-4 py-4 text-2xl font-bold text-dark border-2 border-slate/20 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate font-semibold">€</span>
                  </div>
                </div>

                {/* Taux de prélèvement */}
                <div>
                  <label className="block text-xs font-semibold text-slate uppercase tracking-widest mb-2">
                    Taux de prélèvement à la source
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={tauxPrelevement}
                      onChange={(e) => setTauxPrelevement(Number(e.target.value))}
                      className="w-full px-4 py-4 text-2xl font-bold text-dark border-2 border-slate/20 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      min="0"
                      max="45"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate font-semibold">%</span>
                  </div>
                </div>

                {/* Frais de gestion fixe highlight */}
                <div className="p-5 bg-secondary/10 rounded-xl border border-secondary/30">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-dark">Frais de gestion Captain Portage</span>
                    <span className="text-2xl font-bold text-secondary">300 €/mois</span>
                  </div>
                  <p className="text-sm text-slate mt-2">
                    Frais fixes, sans pourcentage ni surprise !
                  </p>
                </div>
              </div>
            </div>

            {/* ────── Results ────── */}
            <div className="bg-white rounded-2xl shadow-xl border border-slate/10 overflow-hidden">
              {/* Card header */}
              <div className="bg-primary px-6 py-5">
                <h2 className="text-xl font-bold text-white font-spartan flex items-center gap-3">
                  <ArrowRight className="w-5 h-5 text-secondary" />
                  Votre simulation
                </h2>
              </div>

              <div className="p-6 md:p-8 space-y-4">
                {/* CA */}
                <div className="flex justify-between items-center py-3 border-b border-slate/10">
                  <span className="text-slate font-medium">Chiffre d&apos;affaires</span>
                  <span className="text-xl font-bold text-dark">{formatCurrency(results.ca)}</span>
                </div>

                {/* Frais de gestion */}
                <div className="flex justify-between items-center py-3 border-b border-slate/10">
                  <div>
                    <span className="text-slate font-medium">Frais de gestion</span>
                    <p className="text-xs text-slate/60">Frais fixes Captain Portage</p>
                  </div>
                  <span className="text-lg font-semibold text-red-500">-{formatCurrency(results.fraisGestion)}</span>
                </div>

                {/* Frais complémentaires */}
                <div className="flex justify-between items-center py-3 border-b border-slate/10">
                  <div>
                    <span className="text-slate font-medium">Frais complémentaires **</span>
                  </div>
                  <span className="text-lg font-semibold text-red-500">-{formatCurrency(results.fraisComplementaires)}</span>
                </div>

                {/* Masse Salariale */}
                <div className="flex justify-between items-center py-3 bg-light rounded-lg px-4">
                  <span className="text-dark font-semibold">Masse Salariale</span>
                  <span className="text-xl font-bold text-dark">{formatCurrency(results.masseSalariale)}</span>
                </div>

                {/* Salaire Brut */}
                <div className="flex justify-between items-center py-3 border-b border-slate/10">
                  <span className="text-slate font-medium">Salaire BRUT</span>
                  <span className="text-lg font-semibold text-dark">{formatCurrency(results.salaireBrut)}</span>
                </div>

                {/* Charges patronales */}
                <div className="flex justify-between items-center py-3 border-b border-slate/10">
                  <span className="text-slate font-medium">Charges patronales</span>
                  <span className="text-lg font-semibold text-slate">{formatCurrency(results.chargesPatronales)}</span>
                </div>

                {/* Réserve financière */}
                <div className="flex justify-between items-center py-3 border-b border-slate/10">
                  <span className="text-slate font-medium">Réserve financière</span>
                  <span className="text-lg font-semibold text-slate">{formatCurrency(results.reserveFinanciere)}</span>
                </div>

                {/* Separator */}
                <div className="border-t-2 border-primary my-4" />

                {/* PERÇU NET – Big highlight */}
                <div className="bg-linear-to-r from-secondary to-secondary/80 rounded-xl p-6 text-white">
                  <p className="text-sm opacity-90 mb-1">PERÇU NET (Salaire + Frais − Impôts)</p>
                  <p className="text-4xl font-bold">{formatCurrency(results.percuNet)}</p>
                </div>

                {/* Details */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between py-2">
                    <span className="text-slate">Charges sociales</span>
                    <span className="font-medium">{formatCurrency(results.chargesSociales)}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-slate">Salaire NET (avant impôts)</span>
                    <span className="font-medium">{formatCurrency(results.salaireNet + results.impots)}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-slate">Impôts sur le revenu</span>
                    <span className="font-medium text-red-500">-{formatCurrency(results.impots)}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-slate">Frais remboursés</span>
                    <span className="font-medium text-secondary">+{formatCurrency(results.fraisRembourses)}</span>
                  </div>
                </div>

                {/* Taux transformation */}
                <div className="bg-primary/5 rounded-xl p-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-primary font-semibold">Taux transformation</span>
                    <span className="text-2xl font-bold text-primary">{results.tauxTransformation}%</span>
                  </div>
                </div>

                {/* Allocation chômage */}
                <div className="bg-light rounded-xl p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate font-medium">Allocation chômage estimée (intercontrat)</span>
                    <span className="text-lg font-bold text-dark">{formatCurrency(results.allocationChomage)}</span>
                  </div>
                </div>

                {/* Salaire annuel */}
                <div className="bg-light rounded-xl p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate font-medium">Salaire annuel BRUT</span>
                    <span className="text-lg font-bold text-dark">{formatCurrency(results.salaireAnnuelBrut)}</span>
                  </div>
                </div>

                {/* CTA */}
                <Button href="mailto:contact@captain-portage.fr" variant="secondary" size="lg" className="w-full mt-4">
                  Contacter un conseiller
                </Button>

                {/* Disclaimer */}
                <p className="text-xs text-slate/60 mt-4">
                  * Ce simulateur est fourni à titre informatif. Les résultats ne constituent en aucun cas un engagement contractuel.
                </p>
                <p className="text-xs text-slate/60">
                  ** RC Pro: 0.1% | Médecine Travail: 0.1% | Garantie: 1.55% | CVAE: 0.25%
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════ EXPLICATIONS ═══════════════════ */}
      <section className="relative bg-white py-20 md:py-28 overflow-hidden">
        {/* Watermark */}
        <div className="absolute top-10 right-10 text-[200px] font-bold font-spartan text-dark/[0.02] select-none pointer-events-none leading-none">
          TJM
        </div>

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Section header */}
            <div className="mb-14">
              <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-4">
                Comprendre le portage
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-dark font-spartan mb-4">
                L&apos;outil de simulation Captain&nbsp;Portage, pour un portage serein
              </h2>
              <div className="w-16 h-1 bg-secondary rounded-full" />
            </div>

            <p className="text-slate text-lg mb-12 leading-relaxed">
              Spécialement conçu pour les professionnels, l&apos;outil de simulation pour portage salarial
              Captain Portage vous permet de calculer les charges et frais quant à la gestion de votre
              activité de manière simple, rapide et personnalisée. De plus, Captain Portage a à cœur
              d&apos;œuvrer pour un portage éthique. Ainsi, notre simulateur est garanti Zéro Frais Cachés
              et vous assure une totale transparence.
            </p>

            {/* Focus TJM */}
            <div className="mb-14">
              <h3 className="text-2xl font-bold text-dark mb-4 font-spartan">
                Focus sur le Taux Journalier Moyen ou TJM
              </h3>
              <p className="text-slate mb-4 leading-relaxed">
                Le TJM, c&apos;est le Taux Journalier Moyen. Il est égal au chiffre d&apos;affaires mensuel
                divisé par le nombre de jours effectifs travaillés sur un mois. Vous êtes consultant
                indépendant, freelance ? Alors effectuez une simulation de portage salarial pour estimer
                votre salaire à partir du TJM !
              </p>

              <h4 className="text-xl font-semibold text-dark mb-3 mt-8">
                Comment calculer son TJM ?
              </h4>
              <p className="text-slate mb-4 leading-relaxed">
                En situation de portage, le salarié doit fonctionner avec un nombre de jours travaillés
                prédéterminé. Le simulateur Captain Portage est un excellent moyen de comparer la meilleure
                configuration en fonction de vos missions et de vos besoins. Vous pouvez effectuer cette
                simulation en vous appuyant sur :
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3 text-slate">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  Le nombre de jours travaillés dans le mois
                </li>
                <li className="flex items-start gap-3 text-slate">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  Le prix du marché en termes de portage salarial
                </li>
                <li className="flex items-start gap-3 text-slate">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  Votre statut et votre régime social
                </li>
              </ul>
            </div>

            {/* Focus Salaire */}
            <div className="mb-14">
              <h3 className="text-2xl font-bold text-dark mb-4 font-spartan">
                Focus sur le salaire en portage salarial
              </h3>

              <h4 className="text-xl font-semibold text-dark mb-3">
                Existe-t-il un salaire minimum en portage salarial ?
              </h4>
              <p className="text-slate mb-6 leading-relaxed">
                Le Code du travail ainsi que la convention collective des salariés en portage salarial
                encadrent le secteur du portage salarial. Ainsi, ils imposent une rémunération minimale
                qui conditionne le salaire versé par l&apos;entreprise de portage.
              </p>

              <h4 className="text-xl font-semibold text-dark mb-3">
                Comment calculer le salaire d&apos;un salarié porté ?
              </h4>
              <p className="text-slate mb-4 leading-relaxed">
                Le salaire mensuel d&apos;une personne en portage salarial se compose de :
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3 text-slate">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  Salaire net, après paiement des cotisations sociales et impôts sur le revenu
                </li>
                <li className="flex items-start gap-3 text-slate">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  Frais professionnels exonérés de charges, recrédités au salarié
                </li>
                <li className="flex items-start gap-3 text-slate">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  Divers avantages financiers et primes
                </li>
              </ul>
              <div className="bg-primary/5 p-5 rounded-xl border-l-4 border-primary">
                <p className="text-dark font-medium">
                  <strong>Formule :</strong> Montant disponible – Cotisations patronales et salariales – Impôt sur le revenu = net à payer
                </p>
              </div>
            </div>

            {/* Avantages */}
            <div className="mb-14">
              <h3 className="text-2xl font-bold text-dark mb-4 font-spartan">
                Quels avantages à opter pour le portage salarial ?
              </h3>
              <p className="text-slate mb-6 leading-relaxed">
                Le fait de déclarer vos frais professionnels, exonérés de l&apos;impôt sur le revenu et
                des cotisations sociales, constitue un avantage majeur en termes de fiscalité. En résumé,
                pour le salarié porté, le portage salarial permet :
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-slate">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  La souplesse de l&apos;indépendance liée à la protection du salariat
                </li>
                <li className="flex items-start gap-3 text-slate">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  La prise en charge de la gestion administrative
                </li>
                <li className="flex items-start gap-3 text-slate">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  La sécurité juridique
                </li>
                <li className="flex items-start gap-3 text-slate">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  L&apos;accès à une couverture sociale complète
                </li>
                <li className="flex items-start gap-3 text-slate">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  La limitation des risques qu&apos;engendre une activité indépendante
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════ CONTACT CARDS ═══════════════════ */}
      <section className="bg-light py-16 md:py-20">
        <Container>
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-4">
              Besoin d&apos;aide ?
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-dark font-spartan mb-4">
              On est là pour vous
            </h2>
            <div className="w-16 h-1 bg-secondary rounded-full mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors">
                <MapPin className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-dark mb-2 font-spartan">
                Notre adresse
              </h3>
              <p className="text-slate mb-5">
                51 Av. du Maréchal Joffre, 92000 Nanterre, France
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=51+Av.+du+Mar%C3%A9chal+Joffre%2C+92000+Nanterre%2C+France"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors"
              >
                Voir sur la carte
              </a>
            </div>

            <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-secondary/20 transition-colors">
                <HelpCircle className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-dark mb-2 font-spartan">
                Des questions ?
              </h3>
              <p className="text-slate mb-5">
                Consultez notre FAQ pour en savoir plus
              </p>
              <Button href="/faq" variant="outline" className="hover:text-white">
                Voir la FAQ
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════ CTA FINAL ═══════════════════ */}
      <section className="relative bg-primary overflow-hidden py-20 md:py-24">
        {/* Dot-grid + orbs */}
        <div className="absolute inset-0 about-dot-grid opacity-10" />
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-secondary/20 rounded-full blur-[100px]" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-[100px]" />

        <Container className="relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 font-spartan">
            Prêt à transformer votre avenir avec Captain&nbsp;Portage ?
          </h2>
          <p className="text-white/80 mb-10 max-w-2xl mx-auto text-lg">
            Rejoignez-nous dès aujourd&apos;hui pour vivre la vie que vous méritez.
            Nous avons hâte de vous accueillir à bord !
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="mailto:contact@captain-portage.fr" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              Nous contacter
            </Button>
            <Button href="/simulation" variant="secondary" size="lg" icon="rocket">
              Simulez votre revenu
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
