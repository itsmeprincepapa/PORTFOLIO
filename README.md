# Portfolio — Papa Mbacké Ndiaye (React + Vite + Tailwind CSS)

## Prérequis
- Node.js 20.19+ ou 22.12+
- npm

## Installation
```bash
npm install
```

## Démarrer en développement
```bash
npm run dev
```
Puis ouvrir l’adresse affichée dans le terminal (généralement http://localhost:5173).

## Générer la version de production
```bash
npm run build
```
Le site compilé sera dans le dossier `dist/`.

## Structure
- `src/App.jsx` : composant React et interactions (texte animé, compteurs, scroll, cartes, copie du contact).
- `src/portfolio.html` : contenu HTML du portfolio conservé.
- `src/portfolio.css` : styles du design existant.
- `src/index.css` : directives Tailwind et styles globaux.
- `public/images/` : captures des projets extraites du HTML d’origine.

Le contenu, les liens, les quatre projets et leurs captures sont repris depuis le fichier HTML fourni. Tailwind CSS est installé et prêt à être utilisé pour les prochaines évolutions.
