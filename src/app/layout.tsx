import type { Metadata } from "next";
import { League_Spartan, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const leagueSpartan = League_Spartan({
  variable: "--font-league-spartan",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Captain Portage | Portage Salarial pour Consultants IT",
  description: "Freelance dans l'âme. Salarié dans le statut. Captain Portage vous offre la liberté du freelance avec la sécurité du salariat. 300€/mois, sans surprise.",
  keywords: "portage salarial, freelance, consultant IT, salaire, sécurité sociale, indépendant",
  openGraph: {
    title: "Captain Portage | Portage Salarial pour Consultants IT",
    description: "Freelance dans l'âme. Salarié dans le statut. 300€/mois, sans surprise.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${leagueSpartan.variable} ${poppins.variable} antialiased font-poppins`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
