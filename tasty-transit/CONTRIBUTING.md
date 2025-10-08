# Guide de contribution

Merci de votre intérêt pour contribuer au blog Personnages Historiques !

## Comment contribuer

### Ajouter un nouvel article

1. **Forkez le repository**

2. **Créez un nouveau fichier Markdown** dans `src/content/personnages/`
   - Nommez-le avec le slug du personnage (ex: `alexandre-le-grand.md`)

3. **Respectez le format du frontmatter**

```markdown
---
id: [numéro unique]
title: "Nom du personnage"
date: "YYYY-MM-DD"
continent: "Continent"
religion: "Religion"
keywords: ["mot-clé 1", "mot-clé 2", "mot-clé 3"]
cover: "/images/nom-fichier.jpg"
summary: "Résumé en une phrase du personnage"
---
```

4. **Rédigez l'article en Markdown**
   - Utilisez `##` pour les sections principales
   - Utilisez `###` pour les sous-sections
   - Incluez des listes, du gras, etc.

5. **Ajoutez une image de qualité**
   - Format : JPEG ou PNG
   - Résolution : minimum 1200x630px
   - Placez-la dans `public/images/`
   - Assurez-vous que l'image est libre de droits

6. **Testez localement**

```bash
npm run dev
```

7. **Soumettez une Pull Request**

## Standards de qualité

### Contenu
- **Exactitude historique** : Vérifiez vos sources
- **Sources citées** : Mentionnez vos références principales
- **Langue** : Français correct, sans fautes d'orthographe
- **Longueur** : Minimum 800 mots, idéalement 1500-2500 mots
- **Structure** : Introduction, développement en sections, conclusion

### Style
- Ton neutre et objectif
- Éviter le jargon technique excessif
- Accessibilité : écrivez pour un public général cultivé
- Utilisation appropriée du Markdown

### Images
- Haute qualité
- Libres de droits ou domaine public
- Pertinentes pour le sujet

## Code de conduite

- Soyez respectueux envers tous les contributeurs
- Acceptez les critiques constructives
- Concentrez-vous sur ce qui est le mieux pour la communauté

## Questions ?

N'hésitez pas à ouvrir une issue pour toute question.

Merci de contribuer ! 🙏
