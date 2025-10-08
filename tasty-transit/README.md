# Personnages Historiques - Blog Astro

Un blog moderne et performant dédié aux biographies de personnages historiques, développé avec Astro et TailwindCSS.

## 📋 Description du projet

Ce blog présente des biographies détaillées de grandes figures de l'histoire mondiale : Jules César, Gengis Khan, Napoléon Bonaparte, Cléopâtre, Saladin, et bien d'autres. Le site est entièrement en français et offre une expérience de lecture optimale avec un design moderne et responsive.

### ✨ Fonctionnalités principales

- **Articles en Markdown** : Contenu facile à gérer et à éditer
- **Système de filtrage avancé** : Par continent, religion et mots-clés
- **Recherche en temps réel** : Recherche client-side rapide et efficace
- **Pagination intelligente** : Chargement progressif par tranches de 10 articles
- **Dark mode / Light mode** : Basculement avec persistance localStorage
- **SEO optimisé** : Balises meta, Open Graph, Twitter Cards, JSON-LD
- **Design responsive** : Adapté à tous les écrans
- **Performance optimale** : Images optimisées, CSS minifié

## 🚀 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** version 18 ou supérieure
- **npm** version 9 ou supérieure

Vérifiez vos versions avec :

```bash
node --version
npm --version
```

## 📦 Installation

1. **Cloner ou télécharger le projet**

```bash
cd tasty-transit
```

2. **Installer les dépendances**

```bash
npm install
```

3. **Ajouter les images**

Placez vos images dans le dossier `public/images/`. Les images requises sont :
- `cesar.jpg`
- `gengis-khan.jpg`
- `napoleon.jpg`
- `cleopatre.jpg`
- `saladin.jpg`
- `og-default.jpg` (image par défaut pour les partages sociaux)

Format recommandé : JPEG ou PNG, résolution 1200x630px

## 🎯 Lancement du projet

### Mode développement

```bash
npm run dev
```

Le site sera accessible sur `http://localhost:4321`

### Build de production

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`

### Prévisualiser le build

```bash
npm run preview
```

## 📁 Structure du projet

```
tasty-transit/
├── public/
│   ├── images/           # Images des personnages
│   └── favicon.svg       # Icône du site
├── src/
│   ├── components/       # Composants réutilisables
│   │   ├── ArticleCard.astro
│   │   ├── FilterSidebar.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── LoadMoreButton.astro
│   │   ├── SearchBar.astro
│   │   └── ThemeToggle.astro
│   ├── content/
│   │   └── personnages/  # Articles Markdown
│   │       ├── jules-cesar.md
│   │       ├── gengis-khan.md
│   │       ├── napoleon-bonaparte.md
│   │       ├── cleopatre.md
│   │       └── saladin.md
│   ├── data/
│   │   ├── config/
│   │   │   └── site.js   # Configuration globale
│   │   ├── menu.js       # Menu de navigation
│   │   └── footer.js     # Liens footer et réseaux sociaux
│   ├── layouts/
│   │   ├── BaseLayout.astro     # Layout de base
│   │   └── ArticleLayout.astro  # Layout article
│   ├── pages/
│   │   ├── index.astro          # Page d'accueil
│   │   ├── articles.astro       # Liste des articles
│   │   ├── personnage/
│   │   │   └── [id].astro       # Page dynamique article
│   │   └── articlesIndex.json.ts # API JSON pour recherche
│   └── styles/
│       └── global.css    # Styles globaux Tailwind
├── astro.config.mjs      # Configuration Astro
├── tailwind.config.mjs   # Configuration Tailwind
├── tsconfig.json         # Configuration TypeScript
└── package.json          # Dépendances du projet
```

## ✍️ Ajouter un nouvel article

1. **Créer un nouveau fichier Markdown**

Créez un fichier dans `src/content/personnages/` avec le nom du personnage (ex: `alexandre-le-grand.md`)

2. **Ajouter le frontmatter**

```markdown
---
id: 6
title: "Alexandre le Grand"
date: "2025-01-25"
continent: "Asie"
religion: "Polythéisme grec"
keywords: ["Macédoine", "Conquête", "Empire", "Grèce"]
cover: "/images/alexandre.jpg"
summary: "Roi de Macédoine, Alexandre le Grand a créé l'un des plus vastes empires de l'Antiquité."
---

## Introduction

Votre contenu en Markdown...
```

3. **Rédiger le contenu**

Utilisez Markdown pour structurer votre article :
- `##` pour les titres de niveau 2
- `###` pour les titres de niveau 3
- `**texte**` pour le gras
- `- liste` pour les listes
- etc.

4. **Ajouter l'image**

Placez l'image correspondante dans `public/images/` avec le nom spécifié dans `cover`

## 🎨 Personnalisation

### Modifier la configuration du site

Éditez `src/data/config/site.js` :

```javascript
export const siteConfig = {
  name: 'Votre Nom de Site',
  title: 'Votre Titre',
  description: 'Votre description',
  author: 'Votre Nom',
  siteUrl: 'https://votre-site.com',
  // ...
};
```

### Modifier le menu de navigation

Éditez `src/data/menu.js` :

```javascript
export const menuItems = [
  { name: 'Accueil', href: '/' },
  { name: 'Articles', href: '/articles' },
  { name: 'Contact', href: '/contact' }, // Nouveau lien
];
```

### Modifier les réseaux sociaux

Éditez `src/data/footer.js` :

```javascript
export const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/votre-profil',
    icon: 'github',
    ariaLabel: 'Visitez notre GitHub',
  },
  // Ajoutez ou modifiez vos liens...
];
```

### Personnaliser les couleurs

Éditez `tailwind.config.mjs` pour modifier la palette de couleurs primaires.

## 🌐 Déploiement

### Netlify

1. Connectez votre repository GitHub
2. Configuration de build :
   - Build command: `npm run build`
   - Publish directory: `dist`

### Vercel

1. Importez votre projet
2. Vercel détectera automatiquement Astro
3. Déployez !

### Autres plateformes

Consultez la [documentation officielle Astro](https://docs.astro.build/en/guides/deploy/)

## 🛠️ Technologies utilisées

- **[Astro](https://astro.build/)** - Framework web moderne
- **[TailwindCSS](https://tailwindcss.com/)** - Framework CSS utility-first
- **[TypeScript](https://www.typescriptlang.org/)** - Typage statique
- **Markdown** - Rédaction de contenu

## 📝 Licence

Ce projet est libre d'utilisation pour vos projets personnels ou commerciaux.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :

1. Fork le projet
2. Créer une branche pour votre fonctionnalité
3. Commit vos changements
4. Push vers la branche
5. Ouvrir une Pull Request

## 📧 Contact

Pour toute question ou suggestion, contactez-nous via les réseaux sociaux indiqués sur le site.

---

Développé avec ❤️ et [Claude Code](https://claude.com/claude-code)
