import { describe, expect, it } from 'vitest'
import { NOUVELLE_ECOLE, validerApprenti, valeursVides, versNouvelApprenti, type ValeursFormulaire } from './validation'

const valide: ValeursFormulaire = {
  ...valeursVides,
  nom: 'Martin',
  prenom: 'Camille',
  email: 'Camille.Martin@entreprise.test ',
  dateDebutContrat: '2026-09-01',
  dateFinContrat: '2029-08-31',
  serviceAccueil: 'Études',
  ecoleId: 'e1',
  maitreId: 'm1',
}

describe('validerApprenti (R01 à R04)', () => {
  it('accepte un formulaire complet', () => {
    expect(validerApprenti(valide)).toEqual({})
  })

  it('signale chaque champ obligatoire manquant', () => {
    const erreurs = validerApprenti(valeursVides)
    expect(Object.keys(erreurs).sort()).toEqual(
      ['dateDebutContrat', 'dateFinContrat', 'ecoleId', 'email', 'maitreId', 'nom', 'prenom', 'serviceAccueil'].sort(),
    )
  })

  it('refuse une adresse e-mail mal formée', () => {
    expect(validerApprenti({ ...valide, email: 'camille@' }).email).toMatch(/pas valide/)
  })

  it('refuse un contrat qui finit avant ou le jour de son début', () => {
    expect(validerApprenti({ ...valide, dateFinContrat: '2026-09-01' }).dateFinContrat).toBeDefined()
    expect(validerApprenti({ ...valide, dateFinContrat: '2026-08-01' }).dateFinContrat).toBeDefined()
  })

  it('exige le nom et la ville quand la RH ajoute une nouvelle école (R02)', () => {
    const erreurs = validerApprenti({ ...valide, ecoleId: NOUVELLE_ECOLE })
    expect(erreurs.nouvelleEcoleNom).toBeDefined()
    expect(erreurs.nouvelleEcoleVille).toBeDefined()
  })
})

describe('versNouvelApprenti', () => {
  it("envoie l'identifiant de l'école existante et nettoie la saisie", () => {
    expect(versNouvelApprenti(valide)).toEqual({
      nom: 'Martin',
      prenom: 'Camille',
      email: 'camille.martin@entreprise.test',
      dateDebutContrat: '2026-09-01',
      dateFinContrat: '2029-08-31',
      serviceAccueil: 'Études',
      ecoleId: 'e1',
      maitreId: 'm1',
    })
  })

  it("envoie la nouvelle école à la place de l'identifiant", () => {
    const corps = versNouvelApprenti({
      ...valide,
      ecoleId: NOUVELLE_ECOLE,
      nouvelleEcoleNom: ' IMT ',
      nouvelleEcoleVille: 'Nantes',
    })
    expect(corps.ecoleId).toBeUndefined()
    expect(corps.nouvelleEcole).toEqual({ nom: 'IMT', ville: 'Nantes' })
  })
})
