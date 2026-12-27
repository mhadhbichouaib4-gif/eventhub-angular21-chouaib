# EventHub — Catalogue d’événements associatifs

Application web Angular 21 (architecture standalone) réalisée côté client pour consulter les activités d’une association étudiante, filtrer le catalogue par catégorie ou recherche, gérer des favoris avec les Signals et naviguer entre les vues.

## Versions utilisées

- **Angular** : `21.2.0` (CLI `21.2.34`)
- **Node.js** : `24.24.0`
- **npm** : `11.21.3`
- **TypeScript** : `5.9.2`
- **Vitest** : `4.0.8`

## Installation et lancement

1. Cloner le dépôt et accéder au dossier du projet :
   ```bash
   git clone <URL_DU_DEPOT>
   cd eventhub-chouaib
   ```
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Lancer le serveur de développement :
   ```bash
   ng serve
   ```
   Puis ouvrir `http://localhost:4200/` dans un navigateur.
4. Autres commandes utiles :
   ```bash
   ng build          # Build de production (dist/eventhub-chouaib)
   ng test           # Exécution des tests unitaires avec Vitest
   ```

## Structure des composants

- **`App`** (`src/app/app.ts`) : Composant racine qui structure la page avec l’en-tête, la zone `<router-outlet />` et le pied de page.
- **`Header`** (`src/app/components/header/`) : Affiche le titre de l’application *EventHub* et la barre de navigation avec mise en évidence du lien actif (`routerLink` et `routerLinkActive`).
- **`EventList`** (`src/app/components/event-list/`) : Contient le catalogue d’événements et les Signals de filtrage et de favoris, affiche la grille de cartes avec `@for`/`@empty` et gère les actions utilisateur.
- **`EventCard`** (`src/app/components/event-card/`) : Reçoit un événement via `input()`, présente ses informations principales avec les pipes Angular (`date`, `currency`, `uppercase`), et émet l’ajout/retrait des favoris vers le parent via `output()`.
- **`EventDetails`** (`src/app/components/event-details/`) : Récupère l’identifiant de la route paramétrée `/events/:id` grâce à `withComponentInputBinding()`, affiche la fiche complète de l’événement ou un message d’erreur si l’identifiant n’existe pas.
- **`About`** (`src/app/components/about/`) : Page de présentation de l’association et de l’architecture du projet, chargée en lazy loading via `loadComponent()`.
- **`NotFound`** (`src/app/components/not-found/`) : Page 404 affichée pour toute URL inconnue (`**`) avec un lien de retour vers le catalogue.

## Fonctionnalités réalisées

- **Signals et réactivité** : utilisation de `signal()`, lecture via `()`, mises à jour avec `set()` (sélection de catégorie, réinitialisation) et `update()` (ajout/retrait des favoris), ainsi que `computed()` pour filtrer les événements et calculer le compteur de favoris.
- **Control flow & Data binding** : `@for (...; track event.id)`, `@empty` (« Aucun événement disponible »), `@if`/`@else`, interpolation, property binding (`[src]`, `[class.active]`), event binding (`(click)`) et two-way binding (`[(ngModel)]` sur la barre de recherche).
- **Pipes intégrés** : `date`, `currency` (locale `fr-FR`) et `uppercase`.
- **Routage et Lazy Loading** : redirection de `''` vers `/events`, routes `/events`, `/events/:id`, `/about` (chargée à la demande avec `loadComponent()`) et `**`.
- **Design responsive** : grille adaptative (3 colonnes sur ordinateur, 2 sur tablette, 1 sur mobile) avec CSS moderne.

## Scénarios de test vérifiés

- Affichage initial du catalogue (7 événements répartis sur 4 catégories dont 3 gratuits) après redirection automatique de `/` vers `/events`.
- Filtrage par catégorie (y compris la catégorie *Exposition* pour vérifier l’état `@empty` « Aucun événement disponible ») et recherche textuelle.
- Ajout et retrait des favoris avec mise à jour du compteur (`♥ Favoris`) et de l’état visuel des boutons.
- Navigation vers `/events/:id` et gestion d’un identifiant inexistant (ex. `/events/999` → « Événement introuvable »).
- Lien actif dans le menu (`routerLinkActive`) et page `NotFound` (`404`) sur une URL inconnue.
- Chargement différé (lazy loading) du chunk `about` (`chunk-F2HJMOHC.js` en développement / `chunk-YNFGDA6J.js` en production) lors du premier accès à `/about`.
- Tests unitaires Vitest : 7 fichiers de test, 12 tests passés (`ng test --watch=false`).

## Captures d’écran

### 1. Catalogue, filtres et favoris (ordinateur)
![Catalogue et filtres](docs/screenshots/01-catalogue.png)

### 2. Page détail d’un événement (`/events/1`)
![Page détail d’un événement](docs/screenshots/02-details.png)

### 3. Page À propos chargée en lazy loading (`/about`)
![Page À propos](docs/screenshots/03-about.png)

### 4. Vue responsive mobile (`390×844`)
![Vue responsive mobile](docs/screenshots/04-mobile.png)

## Publication Git

```bash
git remote add origin URL_DU_DEPOT
git push -u origin main
```
