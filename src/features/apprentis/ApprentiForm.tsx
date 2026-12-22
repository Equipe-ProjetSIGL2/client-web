import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Alert, Box, Button, MenuItem, Stack, TextField, Typography } from '@mui/material'
import type { Ecole, Employe, NouvelApprenti } from '../../api/types'
import {
  NOUVELLE_ECOLE,
  validerApprenti,
  valeursVides,
  versNouvelApprenti,
  type ErreursFormulaire,
  type ValeursFormulaire,
} from './validation'

interface Props {
  ecoles: Ecole[]
  maitres: Employe[]
  enCours?: boolean
  erreurServeur?: string
  onSubmit: (apprenti: NouvelApprenti) => void
}

/** Formulaire RH d'enregistrement d'un apprenti, de son école et de son maître (R01, R02, R04). */
export function ApprentiForm({ ecoles, maitres, enCours = false, erreurServeur, onSubmit }: Props) {
  const [valeurs, setValeurs] = useState<ValeursFormulaire>(valeursVides)
  const [erreurs, setErreurs] = useState<ErreursFormulaire>({})

  const changer = (champ: keyof ValeursFormulaire) => (e: ChangeEvent<HTMLInputElement>) => {
    setValeurs((v) => ({ ...v, [champ]: e.target.value }))
    setErreurs((er) => ({ ...er, [champ]: undefined }))
  }

  const soumettre = (e: FormEvent) => {
    e.preventDefault()
    const trouvees = validerApprenti(valeurs)
    setErreurs(trouvees)
    if (Object.keys(trouvees).length === 0) onSubmit(versNouvelApprenti(valeurs))
  }

  const champ = (nom: keyof ValeursFormulaire, label: string, extra: Record<string, unknown> = {}) => (
    <TextField
      id={`apprenti-${nom}`}
      label={label}
      value={valeurs[nom]}
      onChange={changer(nom)}
      error={Boolean(erreurs[nom])}
      helperText={erreurs[nom]}
      fullWidth
      {...extra}
    />
  )

  const date = { type: 'date', slotProps: { inputLabel: { shrink: true } } }

  return (
    <Box component="form" noValidate onSubmit={soumettre} sx={{ display: 'grid', gap: 3, maxWidth: 760 }}>
      {erreurServeur && <Alert severity="error">{erreurServeur}</Alert>}

      <Typography variant="h6">Identité et contrat</Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        {champ('prenom', 'Prénom')}
        {champ('nom', 'Nom')}
      </Stack>
      {champ('email', 'Adresse e-mail', { type: 'email' })}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        {champ('dateDebutContrat', 'Début du contrat', date)}
        {champ('dateFinContrat', 'Fin du contrat', date)}
      </Stack>
      {champ('serviceAccueil', "Service d'accueil")}

      <Typography variant="h6">École</Typography>
      {champ('ecoleId', 'École', {
        select: true,
        children: [
          ...ecoles.map((e) => (
            <MenuItem key={e.id} value={e.id}>
              {e.nom} ({e.ville})
            </MenuItem>
          )),
          <MenuItem key={NOUVELLE_ECOLE} value={NOUVELLE_ECOLE}>
            Ajouter une nouvelle école…
          </MenuItem>,
        ],
      })}
      {valeurs.ecoleId === NOUVELLE_ECOLE && (
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          {champ('nouvelleEcoleNom', "Nom de l'école")}
          {champ('nouvelleEcoleVille', 'Ville')}
        </Stack>
      )}

      <Typography variant="h6">Maître d'apprentissage</Typography>
      {champ('maitreId', "Maître d'apprentissage", {
        select: true,
        children: maitres.map((m) => (
          <MenuItem key={m.id} value={m.id}>
            {m.prenom} {m.nom}, {m.service}
          </MenuItem>
        )),
      })}

      <Box>
        <Button type="submit" variant="contained" size="large" disabled={enCours}>
          {enCours ? 'Enregistrement…' : "Enregistrer l'apprenti"}
        </Button>
      </Box>
    </Box>
  )
}
