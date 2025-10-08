# Guide de Personnalisation

Ce guide explique comment personnaliser les couleurs, la typographie et le design du blog.

## Système de Couleurs

Le blog utilise un système simplifié basé sur **3 variables CSS uniquement** :

```css
:root {
  --color-text: #1D32BF;    /* Couleur du texte principal */
  --color-accent: #F21D39;   /* Couleur d'accentuation (boutons, liens) */
  --color-bg: #EDEFFC;       /* Couleur de fond */
}
```

### Modification des Couleurs

Pour changer les couleurs du site entier, modifiez simplement ces 3 variables dans `src/styles/global.css` :

1. **Couleur du texte** (`--color-text`) : Utilisée pour tout le texte, les titres, les bordures principales
2. **Couleur d'accent** (`--color-accent`) : Utilisée pour les boutons, les liens, les éléments cliquables
3. **Couleur de fond** (`--color-bg`) : Utilisée pour l'arrière-plan du site et le texte sur les boutons

**Exemple :**
```css
:root {
  --color-text: #2C3E50;
  --color-accent: #E74C3C;
  --color-bg: #ECF0F1;
}
```

### Configuration Tailwind

Les mêmes couleurs sont également définies dans `tailwind.config.mjs` pour utilisation avec les classes Tailwind :

```javascript
colors: {
  text: '#1D32BF',
  accent: '#F21D39',
  bg: '#EDEFFC',
}
```

### Utilisation dans les Composants

Les composants utilisent les variables CSS via l'attribut `style` pour garantir la cohérence :

```astro
<button style="background-color: var(--color-accent); color: var(--color-bg);">
  Mon bouton
</button>

<p style="color: var(--color-text);">
  Mon texte
</p>
```

## Typographie

Le blog utilise deux polices Google Fonts :

- **Titres** : Antic Didone (serif, poids normal uniquement)
- **Texte** : Libre Franklin (sans-serif, poids 300-700)

### Modification des Polices

1. Modifiez l'import dans `src/styles/global.css` :
```css
@import url('https://fonts.googleapis.com/css2?family=VotrePolice:wght@400;700&display=swap');
```

2. Mettez à jour les classes dans `tailwind.config.mjs` :
```javascript
fontFamily: {
  title: ['Votre Police Titre', 'serif'],
  body: ['Votre Police Texte', 'sans-serif'],
}
```

3. Modifiez les styles globaux dans `src/styles/global.css` :
```css
body {
  font-family: 'Votre Police Texte', sans-serif;
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Votre Police Titre', serif;
}
```

## Design des Composants

### Cards (ArticleCard)

Les cartes utilisent une ombre légère au lieu d'un fond coloré :

```astro
<article class="shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
```

Pour modifier l'effet d'ombre :
- Ombre normale : `shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)]`
- Ombre au survol : `hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)]`

### Sidebar (FilterSidebar)

La sidebar n'a pas de fond, elle se fond dans le design général. Les boutons utilisent la couleur d'accent :

```astro
<button style="background-color: var(--color-accent); color: var(--color-bg);">
  Réinitialiser
</button>
```

### Header

Le header a un fond semi-transparent avec effet de flou :

```astro
<header style="background-color: rgba(237, 239, 252, 0.8);" class="backdrop-blur-sm">
```

Pour changer la transparence, modifiez la valeur alpha (0.8) dans `rgba()`.

### Hero

Le hero utilise un dégradé basé sur la couleur du texte :

```astro
<section style="background: linear-gradient(to bottom right, var(--color-text), #0d1f7a);">
```

## Animations et Transitions

### Smooth Scroll (Lenis)

Le scroll fluide est configuré dans `src/components/SmoothScroll.astro` :

```javascript
const lenis = new Lenis({
  duration: 1.2,      // Durée de l'animation
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  smoothWheel: true,
});
```

Pour modifier la vitesse, changez la valeur `duration` (1.2 = vitesse moyenne).

### Transitions

Les transitions de couleur sont gérées globalement :

```css
body {
  @apply transition-colors duration-200;
}
```

## Mode Sombre

**Note importante** : Le mode sombre a été supprimé de ce projet pour simplifier l'architecture. Le site utilise uniquement les 3 couleurs définies ci-dessus.

Si vous souhaitez réimplémenter un mode sombre :

1. Ajoutez les variables pour le mode sombre dans `global.css`
2. Créez un composant ThemeToggle
3. Ajoutez `darkMode: 'class'` dans `tailwind.config.mjs`
4. Utilisez les classes `dark:` de Tailwind dans vos composants

## Responsive Design

Le blog utilise les breakpoints Tailwind par défaut :

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

Exemple d'utilisation :
```astro
<h1 class="text-4xl md:text-6xl">
  Titre responsive
</h1>
```

## Performance

### Optimisations Appliquées

1. **Images** : Optimisation automatique avec Astro Image
2. **Fonts** : Chargement optimisé avec `display=swap`
3. **CSS** : Purge automatique des classes inutilisées par Tailwind
4. **JavaScript** : Lenis (~17KB gzippé) pour le smooth scroll uniquement
5. **Couleurs simplifiées** : Utilisation de 3 variables CSS uniquement pour réduire la complexité

### Build

Pour générer une version de production optimisée :

```bash
npm run build
```

Le site sera généré dans le dossier `dist/` avec toutes les optimisations appliquées.

## Support

Pour toute question ou problème de personnalisation, consultez :
- [Documentation Astro](https://docs.astro.build)
- [Documentation TailwindCSS](https://tailwindcss.com/docs)
- [Documentation Lenis](https://lenis.darkroom.engineering/)
