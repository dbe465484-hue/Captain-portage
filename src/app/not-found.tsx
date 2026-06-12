import Image from "next/image";
import Link from "next/link";
import { Container, AbstractShape } from "@/components";
import { Home, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center overflow-hidden bg-dark">
      {/* Mesh gradient layer */}
      <div className="absolute inset-0 about-mesh-bg" />

      {/* Dot-grid overlay */}
      <div className="absolute inset-0 about-dot-grid opacity-60" />

      {/* Decorative orbs */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-secondary/10 blur-[100px]" />
      <div className="absolute -bottom-40 -left-40 w-[450px] h-[450px] rounded-full bg-primary/15 blur-[120px]" />

      {/* Giant watermark 404 */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="text-[200px] md:text-[320px] lg:text-[400px] font-bold font-spartan text-white/[0.03] leading-none">
          404
        </span>
      </div>

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-20">
          {/* Copy */}
          <div className="text-center lg:text-left space-y-8 max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-sm text-white/80">
              <Compass className="w-4 h-4 text-secondary" />
              Erreur 404
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-spartan text-white">
              Oups !{" "}
              <span className="text-secondary">Page introuvable</span>
            </h1>

            <p className="text-xl text-white/70 leading-relaxed">
              On dirait que tu t&apos;es perdu en mer… Cette page n&apos;existe pas ou a été déplacée.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-secondary text-white font-semibold rounded-xl hover:bg-secondary/90 transition-colors shadow-lg shadow-secondary/25"
              >
                <Home className="w-5 h-5" />
                Retour à l&apos;accueil
              </Link>
              <Link
                href="mailto:contact@captain-portage.fr"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 backdrop-blur-sm transition-colors"
              >
                Nous contacter
              </Link>
            </div>
          </div>

          {/* Illustration */}
          <div className="relative flex justify-center">
            <AbstractShape variant={3} className="absolute -inset-10 w-[calc(100%+80px)] h-[calc(100%+80px)] opacity-25" />
            {/* Glass card behind character */}
            <div className="absolute inset-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10" />
            <Image
              src="/images/5.png"
              alt="Captain Portage triste — Page non trouvée"
              width={400}
              height={400}
              className="relative z-10 w-auto h-auto max-h-[420px] object-contain drop-shadow-2xl"
              priority
            />
          </div>
        </div>
      </Container>
    </div>
  );
}
