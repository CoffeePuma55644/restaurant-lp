# Page d'atterrissage du restaurant

Bienvenue sur le projet de page d'atterrissage du restaurant ! Il s'agit d'une application monopage moderne construite avec React.js, conçue pour créer une présence en ligne attrayante pour un restaurant.

## Fonctionnalités

*   **Design Épuré**: Conçu avec Tailwind CSS et amélioré avec les composants DaisyUI, il présente une palette de couleurs personnalisée sur le thème du restaurant.
*   **Animations Dynamiques**: Utilise la bibliothèque `motion` (probablement Framer Motion) pour des éléments d'interface utilisateur fluides et interactifs.
*   **Icônes Intuitives**: Intègre Lucide React pour un ensemble complet d'icônes claires et évolutives.
*   **Développement Optimisé**: Alimenté par Vite pour une expérience de développement rapide et efficace.

## Technologies

Ce projet est construit à l'aide d'un ensemble robuste de technologies web modernes :

*   **Framework Frontend**: React.js
*   **Outil de construction**: Vite
*   **Stylisation**: Tailwind CSS & DaisyUI
*   **Animations**: Motion (Framer Motion)
*   **Icônes**: Lucide React
*   **Qualité du code**: ESLint

## Démarrage

Suivez ces étapes pour installer et exécuter le projet sur votre machine locale.

### Prérequis

Assurez-vous d'avoir installé les éléments suivants :

*   [Node.js](https://nodejs.org/) (version LTS recommandée)
*   [pnpm](https://pnpm.io/installation) (un gestionnaire de paquets rapide et efficace en termes d'espace disque)

### Installation

1.  **Cloner le dépôt** :
    ```bash
    git clone <url-du-depot> # Remplacez par l'URL de votre dépôt
    cd restaurant-lp
    ```
2.  **Installer les dépendances** :
    ```bash
    pnpm install
    ```

### Exécution du projet

*   **Serveur de développement** :
    Pour démarrer le serveur de développement local avec rechargement à chaud :
    ```bash
    pnpm dev
    ```
    Ouvrez votre navigateur à l'adresse `http://localhost:5173` (ou l'adresse affichée dans votre terminal).

*   **Construction pour la production** :
    Pour compiler le projet pour le déploiement :
    ```bash
    pnpm build
    ```
    Les fichiers statiques optimisés seront générés dans le répertoire `dist`.

*   **Prévisualisation de la version de production** :
    Pour servir la version de production localement :
    ```bash
    pnpm preview
    ```

*   **Linting** :
    Pour vérifier le code source pour les problèmes de style et de qualité :
    ```bash
    pnpm lint
    ```