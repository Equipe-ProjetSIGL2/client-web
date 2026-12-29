import type { Architecture, Jalon, Projet, Ressource, Tache } from '../api/types-projets'

/** Données de démonstration des services Projets et Ressources. */

const chef = { id: 'c1', nom: 'Moreau', prenom: 'Julie' }

export const projets: Projet[] = [
  {
    id: 'p1',
    nom: "Refonte de l'intranet",
    client: 'Direction de la communication',
    visibilite: 'RESTREINT',
    statut: 'EN_COURS',
    chefDeProjet: chef,
    dateDebut: '2026-11-02',
    dateFin: '2027-04-30',
    description: "Nouvel intranet en microservices : annuaire, actualités et espace documentaire, déployé sur Azure.",
    equipes: [
      {
        id: 'eq1',
        nom: 'Front',
        membres: [
          { id: 'a1', nom: 'Martin', prenom: 'Camille', role: 'Développeuse front-end', estApprenti: true },
          { id: 'u2', nom: 'Roux', prenom: 'Thomas', role: 'Designer UI', estApprenti: false },
        ],
      },
      {
        id: 'eq2',
        nom: 'Back',
        membres: [
          { id: 'a2', nom: 'Bernard', prenom: 'Lucas', role: 'Développeur back-end', estApprenti: true },
          { id: 'u3', nom: 'Fontaine', prenom: 'Sarah', role: 'Lead développeuse', estApprenti: false },
        ],
      },
    ],
  },
  {
    id: 'p2',
    nom: 'Portail client',
    client: 'Service commercial',
    visibilite: 'PUBLIC_INTERNE',
    statut: 'EN_PREPARATION',
    chefDeProjet: { id: 'c2', nom: 'Garnier', prenom: 'Paul' },
    dateDebut: '2027-01-11',
    dateFin: '2027-06-30',
    description: 'Espace en ligne pour le suivi des commandes et des contrats.',
    equipes: [],
  },
  {
    id: 'p3',
    nom: 'Migration ERP',
    client: 'Direction financière',
    visibilite: 'CONFIDENTIEL',
    statut: 'EN_COURS',
    chefDeProjet: { id: 'c3', nom: 'Lambert', prenom: 'Nora' },
    dateDebut: '2026-09-01',
    dateFin: '2027-09-30',
    description: '',
    equipes: [],
  },
]

/** Projets que l'utilisateur de démonstration ne peut pas ouvrir (403). */
export const projetsInterdits = new Set(['p3'])

export const taches: Record<string, Tache[]> = {
  p1: [
    { id: 't1', titre: 'Maquettes de la page d’accueil', statut: 'TERMINEE', assigne: { id: 'u2', nom: 'Roux', prenom: 'Thomas' } },
    { id: 't2', titre: 'API annuaire', statut: 'TERMINEE', assigne: { id: 'a2', nom: 'Bernard', prenom: 'Lucas' } },
    { id: 't3', titre: 'Écran annuaire', statut: 'EN_REVUE', assigne: { id: 'a1', nom: 'Martin', prenom: 'Camille' }, echeance: '2027-01-08' },
    { id: 't4', titre: 'Fil d’actualités', statut: 'EN_COURS', assigne: { id: 'u3', nom: 'Fontaine', prenom: 'Sarah' }, echeance: '2027-01-15' },
    { id: 't5', titre: 'Espace documentaire', statut: 'A_FAIRE', echeance: '2027-02-12' },
  ],
  p2: [],
}

export const jalons: Record<string, Jalon[]> = {
  p1: [
    { id: 'j1', nom: 'Lancement', date: '2026-11-02', atteint: true },
    { id: 'j2', nom: 'Maquettes validées', date: '2026-12-11', atteint: false },
    { id: 'j3', nom: 'Recette V1', date: '2027-01-22', atteint: false },
    { id: 'j4', nom: 'Mise en production', date: '2027-03-12', atteint: false },
  ],
  p2: [{ id: 'j5', nom: 'Cadrage', date: '2027-01-29', atteint: false }],
}

export const architectures: Record<string, Architecture> = {
  p1: {
    description: 'Client React servi par Azure Static Web Apps, passerelle unique, trois services et leurs bases.',
    miseAJour: '2026-12-15',
    composants: [
      { id: 'web', nom: 'Client React', type: 'FRONT', description: 'Application monopage, connexion Keycloak.', dependances: ['gw'] },
      { id: 'gw', nom: 'API Gateway', type: 'PASSERELLE', description: 'Routage et contrôle des jetons JWT.', dependances: ['annuaire', 'actus', 'docs'] },
      { id: 'annuaire', nom: 'Annuaire', type: 'SERVICE', description: 'Spring Boot, fiches des collaborateurs.', dependances: ['pg'] },
      { id: 'actus', nom: 'Actualités', type: 'SERVICE', description: 'Spring Boot, publication des actualités.', dependances: ['pg', 'bus'] },
      { id: 'docs', nom: 'Documents', type: 'SERVICE', description: 'Spring Boot, versions des documents.', dependances: ['mongo', 'bus'] },
      { id: 'pg', nom: 'PostgreSQL', type: 'BASE', description: 'Azure Database for PostgreSQL.', dependances: [] },
      { id: 'mongo', nom: 'Cosmos DB', type: 'BASE', description: 'API MongoDB, métadonnées des documents.', dependances: [] },
      { id: 'bus', nom: 'Service Bus', type: 'COURTIER', description: 'Événements entre services.', dependances: [] },
    ],
  },
  p2: { description: '', miseAJour: '2027-01-04', composants: [] },
}

export const ressources: Record<string, Ressource[]> = {
  p1: [
    { id: 'r1', nom: 'Recette Azure', type: 'ENVIRONNEMENT', detail: 'Container Apps, mis à jour à chaque fusion' },
    { id: 'r2', nom: 'PostgreSQL Flexible Server', type: 'CLOUD', detail: 'Niveau Burstable B1ms' },
    { id: 'r3', nom: 'intranet-front', type: 'DEPOT', detail: 'Client React', url: 'https://github.com/' },
    { id: 'r4', nom: 'JetBrains', type: 'LICENCE', detail: '4 licences IntelliJ IDEA' },
  ],
  p2: [],
}
