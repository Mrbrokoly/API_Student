# express-ts-api

API REST **Express + TypeScript + PostgreSQL**, architecture **MVC**, rechargement à chaud avec **nodemon**, avec une petite page d'accueil statique.

## Stack

| Outil       | Rôle                                   |
|-------------|-----------------------------------------|
| Node.js 20  | Runtime                                 |
| Express     | Framework HTTP                          |
| TypeScript  | Typage statique                         |
| nodemon     | Rechargement automatique en dev         |
| dotenv      | Variables d'environnement               |
| pg          | Driver PostgreSQL                       |
| Postman     | Collection de tests d'API (`/postman`)  |

## Architecture (MVC)

```
public/                # Front-end statique (visuel uniquement)
├── index.html
├── style.css
└── script.js
src/
├── config/            # Configuration (connexion PostgreSQL)
│   └── database.ts
├── controllers/        # Logique métier (Controller)
│   ├── home.controller.ts
│   └── etudiant.controller.ts
├── models/              # Accès aux données (Model)
│   └── etudiant.model.ts
├── routes/              # Définition des routes
│   ├── home.routes.ts
│   ├── etudiant.routes.ts
│   └── index.ts
├── middlewares/
│   └── errorHandler.ts  # Gestion centralisée des erreurs
├── utils/
│   ├── ApiError.ts       # Erreur applicative typée (statusCode)
│   └── asyncHandler.ts   # Évite les try/catch répétés
├── app.ts               # Configuration Express (middlewares, routes, static)
└── server.ts             # Point d'entrée, démarre le serveur
```

## Installation

Utilise Node **20** (voir `.nvmrc`) :

```bash
nvm use
npm install
cp .env.example .env
```

Crée la base et la table `etudiants` :

```bash
psql -U postgres -d express_ts_api -f sql/init.sql
```

## Démarrage

```bash
npm run dev     # développement, avec nodemon + ts-node
npm run build    # compile en JS dans dist/
npm start        # lance la version compilée (dist/server.js)
```

Le serveur démarre sur **http://localhost:3000**.

- `http://localhost:3000/` → page d'accueil visuelle (statique)
- `GET /api/hello` → `{ "message": "Hello world" }`
- `GET /api/health` → `{ "status": "ok", "uptime": ... }`

## Endpoints REST — Étudiants

CRUD complet, conforme aux conventions REST, avec gestion d'erreurs centralisée (`ApiError` + middleware unique).

| Action                          | Méthode | URL              | Code de succès |
|----------------------------------|---------|------------------|-----------------|
| Lister toutes les ressources     | GET     | `/etudiants`     | 200             |
| Lire une ressource précise       | GET     | `/etudiants/:id` | 200             |
| Créer une ressource              | POST    | `/etudiants`     | 201             |
| Modifier une ressource (complète)| PUT     | `/etudiants/:id` | 200             |
| Modifier une ressource (partielle)| PATCH  | `/etudiants/:id` | 200             |
| Supprimer une ressource          | DELETE  | `/etudiants/:id` | 204             |

Corps attendu pour `POST` / `PUT` :
```json
{ "nom": "Dupont", "prenom": "Marie", "email": "marie.dupont@example.com" }
```

Corps pour `PATCH` (au moins un champ) :
```json
{ "nom": "Durand" }
```

Erreurs renvoyées (gérées de façon centralisée) :
- `400` — identifiant ou corps de requête invalide
- `404` — étudiant introuvable

## Postman

Importe `postman/express-ts-api.postman_collection.json` dans Postman. La variable `baseUrl` pointe par défaut sur `http://localhost:3000`.

## Conventional Commits

Les messages de commit sont validés par **commitlint** via un hook **husky** (`.husky/commit-msg`), selon la convention [Conventional Commits](https://www.conventionalcommits.org/) :

```
<type>(<scope optionnel>): <description>
```

Types courants : `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `build`, `ci`.

Exemples :

```
feat: ajoute la route hello world
fix(db): corrige la config de connexion pg
docs: met à jour le README
```

Après `npm install`, husky s'active automatiquement via le script `prepare`.
