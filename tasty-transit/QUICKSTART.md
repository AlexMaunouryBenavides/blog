# 🚀 Guide de démarrage rapide

Bienvenue ! Voici comment démarrer avec votre blog en moins de 5 minutes.

## 📦 Installation (2 minutes)

```bash
cd tasty-transit
npm install
```

## ▶️ Lancer le site (30 secondes)

```bash
npm run dev
```

Ouvrez votre navigateur sur **http://localhost:4321**

## 🎨 Personnaliser (5 minutes)

### 1. Modifier le nom du site

Éditez `src/data/config/site.js` :

```javascript
export const siteConfig = {
  name: 'MON BLOG',  // ← Changez ici
  author: 'Votre Nom',  // ← Et ici
  // ...
};
```

### 2. Modifier les liens sociaux

Éditez `src/data/footer.js` et mettez vos liens GitHub, Twitter, etc.

### 3. Ajouter vos propres images

Placez vos images dans `public/images/` avec les noms suivants :
- `cesar.jpg`
- `gengis-khan.jpg`
- `napoleon.jpg`
- `cleopatre.jpg`
- `saladin.jpg`

**Astuce** : Utilisez des images en 1200x630px pour un meilleur rendu.

## ✍️ Ajouter votre premier article (3 minutes)

1. Créez un fichier `src/content/personnages/votre-personnage.md`

2. Copiez ce template :

```markdown
---
id: 6
title: "Marie Curie"
date: "2025-01-28"
continent: "Europe"
religion: "Catholicisme"
keywords: ["Science", "Physique", "Nobel", "Radioactivité"]
cover: "/images/marie-curie.jpg"
summary: "Physicienne et chimiste, première femme à recevoir un prix Nobel."
---

## Introduction

Votre contenu ici...

## Parcours

Plus de contenu...

## Héritage

Conclusion...
```

3. Ajoutez l'image `public/images/marie-curie.jpg`

4. Rechargez votre navigateur → Votre article apparaît !

## 🌙 Tester le dark mode

Cliquez sur l'icône lune/soleil en haut à droite du site.

## 🔍 Tester les filtres et la recherche

1. Allez sur la page "Articles"
2. Utilisez la barre de recherche
3. Cochez des filtres (Continent, Religion, Mots-clés)
4. Cliquez sur "Afficher plus" pour charger plus d'articles

## 🏗️ Construire pour la production

```bash
npm run build
```

Les fichiers optimisés sont dans le dossier `dist/`

## 🌐 Déployer

### Sur Netlify (le plus simple)

1. Push votre code sur GitHub
2. Connectez-vous sur [Netlify](https://netlify.com)
3. "Add new site" → "Import from Git"
4. Sélectionnez votre repository
5. Build command : `npm run build`
6. Publish directory : `dist`
7. Cliquez "Deploy" !

Votre site sera en ligne en ~2 minutes ! 🎉

## 📚 Documentation complète

- [README.md](README.md) - Documentation complète
- [FEATURES.md](FEATURES.md) - Liste des fonctionnalités
- [CONTRIBUTING.md](CONTRIBUTING.md) - Guide de contribution

## ❓ Problèmes ?

- Vérifiez que Node.js 18+ est installé : `node --version`
- Supprimez `node_modules/` et réinstallez : `rm -rf node_modules && npm install`
- Consultez la [documentation Astro](https://docs.astro.build)

## 🎉 C'est tout !

Vous êtes prêt à créer votre blog historique !

---

Bon développement ! 🚀
