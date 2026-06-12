import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nos Frais | Captain Portage",
  description:
    "300€ par mois. Point. Découvrez notre tarification transparente sans pourcentage et sans surprise.",
};

export default function NosFraisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
