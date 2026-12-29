import { http, HttpResponse } from 'msw'
import type { Ecole, NouvelApprenti } from '../api/types'
import { architectures, jalons, projets, projetsInterdits, ressources, taches } from './donnees-projets'
import { ajouterApprenti, ajouterEcole, apprentis, calendrierDemo, ecoles, maitres } from './donnees'

/** API simulée du service Apprentis, en attendant la passerelle et les vrais services. */
export const handlers = [
  http.get('*/api/apprentis', () => HttpResponse.json(apprentis)),

  http.get('*/api/apprentis/moi', () => HttpResponse.json(apprentis[0])),

  http.get('*/api/apprentis/:id', ({ params }) => {
    const a = apprentis.find((x) => x.id === params.id)
    return a ? HttpResponse.json(a) : HttpResponse.json({ message: 'Apprenti introuvable' }, { status: 404 })
  }),

  http.get('*/api/apprentis/:id/calendrier', ({ request }) => {
    const url = new URL(request.url)
    const debut = url.searchParams.get('debut')
    const fin = url.searchParams.get('fin')
    if (!debut || !fin) return HttpResponse.json({ message: 'debut et fin sont obligatoires' }, { status: 400 })
    return HttpResponse.json(calendrierDemo(debut, fin))
  }),

  http.get('*/api/ecoles', () => HttpResponse.json(ecoles)),

  http.get('*/api/employes', () => HttpResponse.json(maitres)),

  http.post('*/api/apprentis', async ({ request }) => {
    const corps = (await request.json()) as NouvelApprenti
    if (apprentis.some((a) => a.email === corps.email))
      return HttpResponse.json({ message: 'Un apprenti avec cette adresse existe déjà' }, { status: 409 })
    const maitre = maitres.find((m) => m.id === corps.maitreId)
    let ecole: Ecole | undefined = ecoles.find((e) => e.id === corps.ecoleId)
    if (!ecole && corps.nouvelleEcole) {
      ecole = ajouterEcole(corps.nouvelleEcole)
    }
    if (!maitre || !ecole) return HttpResponse.json({ message: 'École ou maître inconnu' }, { status: 400 })
    const { ecoleId: _e, nouvelleEcole: _n, maitreId: _m, ...identite } = corps
    return HttpResponse.json(ajouterApprenti({ ...identite, ecole, maitre }), { status: 201 })
  }),

  // Service Ressources (avant Projets : « */api/projets/:id » capterait aussi ces adresses)
  http.get('*/api/ressources/projets/:id/architecture', ({ params }) => {
    const a = architectures[String(params.id)]
    return a ? HttpResponse.json(a) : HttpResponse.json({ message: 'Architecture introuvable' }, { status: 404 })
  }),

  http.get('*/api/ressources/projets/:id', ({ params }) => HttpResponse.json(ressources[String(params.id)] ?? [])),

  // Service Projets
  http.get('*/api/projets', ({ request }) => {
    const q = (new URL(request.url).searchParams.get('recherche') ?? '').toLowerCase()
    const liste = projets
      .filter((p) => !projetsInterdits.has(p.id))
      .filter((p) => !q || `${p.nom} ${p.client} ${p.chefDeProjet.prenom} ${p.chefDeProjet.nom}`.toLowerCase().includes(q))
      .map(({ description: _d, equipes: _e, ...resume }) => resume)
    return HttpResponse.json(liste)
  }),

  http.get('*/api/projets/:id', ({ params }) => {
    const id = String(params.id)
    if (projetsInterdits.has(id)) return HttpResponse.json({ message: 'Accès refusé' }, { status: 403 })
    const p = projets.find((x) => x.id === id)
    return p ? HttpResponse.json(p) : HttpResponse.json({ message: 'Projet introuvable' }, { status: 404 })
  }),

  http.get('*/api/projets/:id/taches', ({ params }) => HttpResponse.json(taches[String(params.id)] ?? [])),

  http.get('*/api/projets/:id/jalons', ({ params }) => HttpResponse.json(jalons[String(params.id)] ?? [])),

]
