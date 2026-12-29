# client-web

Client React de la plate-forme de pilotage des projets et de suivi des apprentis (projet SIGL 2026/2027, équipe 3).

React 19, TypeScript, Vite, React Router, TanStack Query, MUI, FullCalendar. Connexion par Keycloak (OpenID Connect). Tests avec Vitest, Testing Library et MSW.

## Démarrer

```bash
npm ci
npm run dev:demo    # sans backend ni Keycloak : API simulée et rôles au choix
npm run dev         # avec la passerelle et Keycloak (voir .env.example)
```

En mode démo, un bandeau permet de changer de rôle pour tester les écrans (RH, apprenti, maître…). L'API est servie par MSW à partir de `src/mocks/`.

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` / `dev:demo` | Serveur de développement sur http://localhost:5173 |
| `npm run lint` | Analyse avec oxlint |
| `npm test` | Tests en continu |
| `npm run test:ci` | Tests une fois, avec couverture (seuil 70 %) : c'est ce que lance la CI |
| `npm run build` | Contrôle des types puis build de production dans `dist/` |

## Configuration

Variables lues au build (fichier `.env.local`, jamais commité, ou variables du pipeline) :

| Variable | Rôle | Exemple |
| --- | --- | --- |
| `VITE_API_URL` | Adresse de la passerelle d'API | `http://localhost:8080` |
| `VITE_KEYCLOAK_URL` | Adresse de Keycloak. Vide : mode démo | `http://localhost:8180` |
| `VITE_KEYCLOAK_REALM` | Realm | `sigl` |
| `VITE_KEYCLOAK_CLIENT_ID` | Client public du front | `client-web` |
| `VITE_API_MOCK` | `true` : API simulée par MSW | `false` |
| `VITE_DEMO_ROLES` | Rôles du mode démo | `RH,APPRENTI` |

Côté Keycloak, le client `client-web` doit être public, avec PKCE, et autoriser `http://localhost:5173/*` comme adresse de redirection. Les rôles du realm doivent porter les noms de `src/auth/roles.ts`.

## Organisation du code

```
src/
  api/          appels à la passerelle (client.ts), types du contrat, hooks TanStack Query
  auth/         session Keycloak ou démo, rôles, garde d'écran par rôle
  features/
    apprentis/  liste, fiche, formulaire RH (R01 à R04, M01, E01)
    calendrier/ calendrier d'alternance et Mon emploi du temps (P01)
    projets/    liste des projets (L01) et page projet (P04)
  layout/       barre de navigation, menu filtré par rôle
  mocks/        API simulée (MSW) et données de démonstration
  pages/        accueil, page introuvable
  test/         configuration des tests
```

## Contrat d'API utilisé

À aligner avec l'OpenAPI du service Apprentis (T05) :

| Méthode | Chemin | Usage |
| --- | --- | --- |
| GET | `/api/apprentis` | Liste des apprentis visibles par l'utilisateur |
| GET | `/api/apprentis/moi` | Dossier de l'apprenti connecté |
| GET | `/api/apprentis/{id}` | Fiche d'un apprenti |
| POST | `/api/apprentis` | Création, avec `ecoleId` ou `nouvelleEcole` |
| GET | `/api/apprentis/{id}/calendrier?debut=&fin=` | Événements du calendrier d'alternance |
| GET | `/api/ecoles` | Écoles connues |
| GET | `/api/employes` | Employés pouvant être maîtres d'apprentissage |

Services Projets et Ressources (page projet, à valider avec Stéphane, Steve et Naulan) :

| Méthode | Chemin | Usage |
| --- | --- | --- |
| GET | `/api/projets?recherche=` | Projets visibles par l'utilisateur, filtrés côté serveur |
| GET | `/api/projets/{id}` | Projet, chef de projet et équipes. 403 si l'utilisateur n'y a pas accès |
| GET | `/api/projets/{id}/taches` | Tâches du projet |
| GET | `/api/projets/{id}/jalons` | Jalons du projet |
| GET | `/api/ressources/projets/{id}/architecture` | Architecture en cours (service Ressources) |
| GET | `/api/ressources/projets/{id}` | Ressources du projet (service Ressources) |

Le détail des champs est dans `src/api/types.ts` et `src/api/types-projets.ts`.

## Sécurité

Les écrans sont masqués selon les rôles, mais ce n'est qu'un confort : chaque contrôle d'accès doit aussi être fait côté serveur (passerelle et services).
