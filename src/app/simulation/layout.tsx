import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Simulation | Captain Portage",
  description: "Estimez votre salaire en portage salarial en 30 secondes. Entrez votre TJM et vos jours travaillés pour une estimation claire.",
};

export default function SimulationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
