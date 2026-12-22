import { config } from '../config'

export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

let fournisseurJeton: () => string | undefined = () => undefined

/** Appelé par la session : donne le jeton Keycloak courant à chaque requête. */
export function definirFournisseurJeton(fournisseur: () => string | undefined) {
  fournisseurJeton = fournisseur
}

async function messageErreur(reponse: Response): Promise<string> {
  try {
    const corps = (await reponse.json()) as { message?: string; detail?: string }
    return corps.message ?? corps.detail ?? reponse.statusText
  } catch {
    return reponse.statusText || `Erreur ${reponse.status}`
  }
}

/** Appel à la passerelle d'API, avec le jeton et un message d'erreur exploitable. */
export async function apiFetch<T>(chemin: string, init: RequestInit = {}): Promise<T> {
  const entetes = new Headers(init.headers)
  entetes.set('Accept', 'application/json')
  if (init.body && !entetes.has('Content-Type')) entetes.set('Content-Type', 'application/json')
  const jeton = fournisseurJeton()
  if (jeton) entetes.set('Authorization', `Bearer ${jeton}`)

  const reponse = await fetch(`${config.apiUrl}${chemin}`, { ...init, headers: entetes })
  if (!reponse.ok) throw new ApiError(reponse.status, await messageErreur(reponse))
  if (reponse.status === 204) return undefined as T
  return (await reponse.json()) as T
}
