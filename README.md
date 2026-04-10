# Musée International de la Faïence

Site institutionnel premium multi-pages en **Next.js 16**, **React 19**, **TypeScript** et **Tailwind CSS**, conçu en français pour un musée patrimonial semi-fictif situé aux portes de Strasbourg.

## Lancer le projet

```bash
npm install
npm run dev
```

Application locale: `http://localhost:3000`

Pour une vérification de production:

```bash
npm run lint
npm run build
npm run start
```

## Stack et choix techniques

- **Next.js App Router**
- **TypeScript strict**
- **Tailwind CSS**
- **react-hook-form + zod** pour les formulaires et la validation
- **API routes simulées** pour `contact`, `newsletter` et `tickets`
- **Données structurées locales** dans `data/` pour faciliter un futur branchement CMS

## Pages livrées

- `/` Accueil
- `/musee`
- `/collections`
- `/collections/[slug]`
- `/expositions`
- `/expositions/[slug]`
- `/visiter`
- `/ateliers-evenements`
- `/actualites`
- `/actualites/[slug]`
- `/billetterie`
- `/contact`
- `/mentions-legales`

## Fonctionnalités

- navigation desktop et mobile avec header fixe
- footer complet
- design system cohérent et responsive
- pages de détail pour collections, expositions et actualités
- filtres client sur collections et actualités
- formulaires fonctionnels avec validation
- tunnel de billetterie simulé avec confirmation et persistance locale
- SEO de base avec `metadata`, `sitemap.xml`, `robots.txt`
- favicon et logo temporaire

## Structure

```text
app/
  api/
  actualites/
  ateliers-evenements/
  billetterie/
  collections/
  contact/
  expositions/
  mentions-legales/
  musee/
  visiter/
components/
  forms/
  sections/
data/
lib/
public/
  images/
  patterns/
```

## Contenus et administration

Les contenus éditoriaux sont centralisés dans des fichiers TypeScript simples:

- `data/site.ts`
- `data/collections.ts`
- `data/exhibitions.ts`
- `data/news.ts`
- `data/events.ts`
- `data/images.ts`

Cette structure permet de remplacer facilement la source des données par un CMS ultérieurement.

## Images

Les visuels sont stockés localement dans `public/images`.  
Ils proviennent majoritairement de **Wikimedia Commons** et de sources ouvertes identifiées lors d’une recherche visuelle dédiée.

Le manifeste de crédits est exposé dans:

- `data/images.ts`
- la page `/mentions-legales`

Un placeholder premium de secours est disponible dans `public/images/placeholder-premium.svg`.

## Notes

- Le musée et certaines informations pratiques sont **semi-fictifs mais crédibles**, pensés pour une démonstration institutionnelle sérieuse.
- Les formulaires n’envoient pas d’e-mail réel et n’écrivent pas en base de données.
- Les scripts `dev` et `build` utilisent l’option `--webpack` pour éviter un problème Turbopack rencontré dans cet environnement.
