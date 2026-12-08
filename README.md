# Mon carnet de notes React

Gestionnaire de recettes en une page, réalisé pendant la mission « React.js, les fondamentaux » : ajouter une recette (titre, catégorie, temps, ingrédients, étapes), la voir en détail, la supprimer, filtrer les recettes et les compter.

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée par Vite (http://localhost:5173).

## Scripts

| Commande          | Rôle                               |
| ----------------- | ---------------------------------- |
| `npm run dev`     | serveur de développement           |
| `npm run build`   | version de production dans `dist/` |
| `npm run preview` | aperçu de la version de production |
| `npm run lint`    | analyse du code avec ESLint        |
| `npm run format`  | mise en forme avec Prettier        |

## Organisation

```text
gestionnaire-recettes/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx                    point d'entrée (StrictMode, createRoot)
    ├── index.css                   styles globaux
    ├── App.jsx                     composant racine : l'état des notes et les fonctions qui le modifient
    ├── App.module.css
    └── components/
        ├── Header.jsx              en-tête (titre, sous-titre)
        ├── FilterBar.jsx           filtre des recettes selon la catégorie
        ├── RecipeForm.jsx          formulaire contrôlé d'ajout
        ├── RecipeList.jsx          liste des recettes
        ├── RecipeCard.jsx          carte d'une recette
        └── RecipeDetail.jsx        détail d'une recette

```

Chaque composant a sa feuille de style (CSS Module) à côté de lui.

## Technologies

React 19, Vite 8, CSS Modules, ESLint, Prettier. Les recettes sont gardées en mémoire : elles disparaissent quand on recharge la page.
