# Captain Portage - Site Marketing

Site marketing moderne pour Captain Portage, société de portage salarial pour consultants IT.

## Lancer le projet

```bash
# Installation des dépendances
npm install

# Lancer en développement
npm run dev

# Build production
npm run build

# Lancer en production
npm run start
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans le navigateur.

## Structure du projet

```
captain-portage-site/
├── public/
│   └── images/           # Assets (logo + illustrations 1-20.png)
├── src/
│   ├── app/
│   │   ├── page.tsx              # Page Accueil (/)
│   │   ├── comment-ca-marche/    # Page Comment ça marche
│   │   ├── simulation/           # Page Simulation (calculateur)
│   │   ├── nos-frais/            # Page Nos frais
│   │   ├── a-propos/             # Page À propos
│   │   ├── faq/                  # Page FAQ
│   │   ├── layout.tsx            # Layout global + Header/Footer
│   │   └── globals.css           # Styles globaux + variables CSS
│   └── components/
│       ├── Button.tsx            # Bouton réutilisable avec icônes
│       ├── Card.tsx              # Carte avantage
│       ├── Container.tsx         # Conteneur centré
│       ├── FAQAccordion.tsx      # Accordéon FAQ
│       ├── Footer.tsx            # Footer commun
│       ├── Header.tsx            # Header avec navigation
│       ├── Section.tsx           # Section avec fond coloré
│       ├── Step.tsx              # Étape numérotée
│       ├── Testimonial.tsx       # Témoignage client
│       └── index.ts              # Exports
```

## Assets utilisés

Les assets proviennent du dossier `/assets` du projet parent :
- `logo.png` - Logo Captain Portage
- `1.png` à `20.png` - Illustrations marketing

Ils sont copiés dans `public/images/` pour être servis statiquement.

## Charte graphique

### Couleurs
| Couleur | Hex | Usage |
|---------|-----|-------|
| Primary Blue | `#0065B3` | CTA principal, liens, accents |
| Secondary Green | `#7BC340` | CTA secondaire, succès, validation |
| White | `#FFFFFF` | Fonds de section |
| Dark Navy | `#0A1A2E` | Texte principal, fonds foncés |
| Slate | `#364557` | Texte secondaire |
| Light Gray | `#F0F3F5` | Fonds de section alternatifs |

### Typographie
- **League Spartan** : Titres (H1-H6)
- **Poppins** : Corps de texte, UI

## Simulation - Hypothèses

La page `/simulation` propose un calculateur de salaire estimé.

**⚠️ Estimation indicative** - Aucune formule exacte n'a été fournie dans les documents PDF. La formule utilisée est une approximation basée sur les taux moyens du portage salarial :

```
CA = TJM × Jours travaillés
CA après frais = CA - 300€ (frais fixes)
Charges sociales ≈ 45% du CA après frais
Salaire brut ≈ CA après frais - charges patronales
Salaire net ≈ Salaire brut × 0.78 (après cotisations salariales)
```

Cette estimation est présentée avec un disclaimer clair à l'utilisateur.

## Décisions & Hypothèses

1. **Formule de simulation** : Estimation basée sur des taux moyens (45% charges, 22% cotisations salariales) - pas de formule exacte dans les PDF
2. **Contact** : Utilisation des coordonnées trouvées dans la brochure : +33 7 56 10 70 53 / contact@captain-portage.fr
3. **Illustrations** : Attribution arbitraire des images 1-9.png aux différentes sections (pas de mapping spécifié)
4. **"Monter à bord"** : Redirige vers `/a-propos` avec informations de contact
5. **Responsive** : Mobile-first avec breakpoints Tailwind standards

## Stack technique

- **Framework** : Next.js 16 (App Router)
- **TypeScript** : Oui
- **Styling** : Tailwind CSS 4
- **Icônes** : Lucide React
- **Fonts** : next/font (Google Fonts)
- **Images** : next/image avec optimisation automatique

## SEO

Chaque page inclut :
- Metadata (title, description)
- Structure sémantique (H1 unique par page)
- OpenGraph basique
- Lang="fr"


## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
