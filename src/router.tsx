import type { RouteObject } from 'react-router'
import { RequireRole } from './auth/RequireRole'
import { ROLES } from './auth/roles'
import { ApprentisPage } from './features/apprentis/ApprentisPage'
import { FicheApprentiPage } from './features/apprentis/FicheApprentiPage'
import { NouvelApprentiPage } from './features/apprentis/NouvelApprentiPage'
import { PageProjet } from './features/projets/PageProjet'
import { ProjetsPage } from './features/projets/ProjetsPage'
import { MonEmploiDuTempsPage } from './features/calendrier/MonEmploiDuTempsPage'
import { AppLayout } from './layout/AppLayout'
import { AccueilPage } from './pages/AccueilPage'
import { PageIntrouvable } from './pages/PageIntrouvable'

const lecteursApprentis = [ROLES.RH, ROLES.MAITRE, ROLES.ECOLE, ROLES.ADMIN]
/** L'école n'a jamais accès au contenu des projets. */
const lecteursProjets = [ROLES.ADMIN, ROLES.RH, ROLES.DIRECTION, ROLES.CHEF_PROJET, ROLES.APPRENTI, ROLES.MAITRE, ROLES.COLLABORATEUR]

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <AccueilPage /> },
      {
        path: 'emploi-du-temps',
        element: (
          <RequireRole roles={[ROLES.APPRENTI]}>
            <MonEmploiDuTempsPage />
          </RequireRole>
        ),
      },
      {
        path: 'apprentis',
        element: (
          <RequireRole roles={lecteursApprentis}>
            <ApprentisPage />
          </RequireRole>
        ),
      },
      {
        path: 'apprentis/nouveau',
        element: (
          <RequireRole roles={[ROLES.RH, ROLES.ADMIN]}>
            <NouvelApprentiPage />
          </RequireRole>
        ),
      },
      {
        path: 'apprentis/:id',
        element: (
          <RequireRole roles={lecteursApprentis}>
            <FicheApprentiPage />
          </RequireRole>
        ),
      },
      {
        path: 'projets',
        element: (
          <RequireRole roles={lecteursProjets}>
            <ProjetsPage />
          </RequireRole>
        ),
      },
      {
        path: 'projets/:id',
        element: (
          <RequireRole roles={lecteursProjets}>
            <PageProjet />
          </RequireRole>
        ),
      },
      { path: '*', element: <PageIntrouvable /> },
    ],
  },
]
