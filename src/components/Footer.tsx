import Link from "next/link";
import Image from "next/image";
import { Mail, Linkedin } from "lucide-react";
import { MapPinCustom } from "./MapPinCustom";
import Container from "./Container";

const footerColumns = [
  {
    title: "Portage Salarial",
    links: [
      { href: "/comment-ca-marche", label: "Comment ça marche" },
      { href: "/simulation", label: "Simulateur portage salarial" },
      { href: "/nos-frais", label: "Tarification" },
      { href: "/a-propos", label: "Notre histoire" },
    ],
  },
  {
    title: "Ressources",
    links: [
      { href: "/faq", label: "FAQ" },
      { href: "/a-propos", label: "À propos" },
      { href: "/simulation", label: "Simulation salaire" },
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A1A2E]">
      {/* Main Footer */}
      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
            <Image
              src="/images/logo.png"
              alt="Captain Portage"
              width={180}
              height={50}
              className="h-12 w-auto mb-6"
            />
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              La société de portage salarial Triple S : Simplicité, Sécurité, Sérénité. 
              300€/mois fixe, zéro frais cachés.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#0065B3] transition-colors"
              >
                <Linkedin className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-white font-semibold text-lg mb-6 font-spartan">
                {column.title}
              </h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-white/60 hover:text-[#7BC340] transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 font-spartan">
              Contact
            </h3>
            <ul className="space-y-4">
              {/* Adresse */}
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <div className="w-9 h-9 bg-primary/20 rounded-full flex items-center justify-center p-1.5">
                  <MapPinCustom className="w-6 h-6 text-secondary" strokeWidth={2.2} />
                </div>
                51 Av. du Maréchal Joffre, 92000 Nanterre, France
              </li>
              <li>
                <a 
                  href="mailto:contact@captain-portage.fr" 
                  className="flex items-center gap-3 text-white/60 hover:text-secondary transition-colors text-sm"
                >
                  <div className="w-9 h-9 bg-primary/20 rounded-full flex items-center justify-center p-1.5">
                    <Mail className="w-6 h-6 text-secondary" strokeWidth={2.2} />
                  </div>
                  contact@captain-portage.fr
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <Container className="py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © {currentYear} Captain Portage. Tous droits réservés.
            </p>
            <div className="flex gap-6 text-sm">
              <Link
                href="#"
                className="text-white/40 hover:text-white/70 transition-colors"
              >
                Conditions d&apos;utilisation
              </Link>
              <Link
                href="#"
                className="text-white/40 hover:text-white/70 transition-colors"
              >
                Politique de confidentialité
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
