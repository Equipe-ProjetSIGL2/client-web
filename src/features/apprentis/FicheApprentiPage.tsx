import { useParams } from 'react-router'
import { Alert, Card, CardContent, Stack, Typography } from '@mui/material'
import { useApprenti } from '../../api/apprentis'
import { Chargement } from '../../layout/Chargement'
import { formaterDate } from '../../utils/dates'
import { CalendrierAlternance } from '../calendrier/CalendrierAlternance'

function Bloc({ titre, lignes }: { titre: string; lignes: string[] }) {
  return (
    <Card variant="outlined" sx={{ flex: 1, minWidth: 220 }}>
      <CardContent>
        <Typography variant="overline" color="text.secondary">
          {titre}
        </Typography>
        {lignes.map((l) => (
          <Typography key={l}>{l}</Typography>
        ))}
      </CardContent>
    </Card>
  )
}

/** M01 et E01 : fiche et calendrier d'alternance d'un apprenti. */
export function FicheApprentiPage() {
  const { id = '' } = useParams()
  const { data: a, isPending, error } = useApprenti(id)

  if (isPending) return <Chargement />
  if (error) return <Alert severity="error">Apprenti introuvable : {error.message}</Alert>

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        {a.prenom} {a.nom}
      </Typography>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
        <Bloc
          titre="Contrat"
          lignes={[
            `Du ${formaterDate(a.dateDebutContrat)} au ${formaterDate(a.dateFinContrat)}`,
            `Service : ${a.serviceAccueil}`,
            a.email,
          ]}
        />
        <Bloc titre="École" lignes={[a.ecole.nom, a.ecole.ville]} />
        <Bloc titre="Maître d'apprentissage" lignes={[`${a.maitre.prenom} ${a.maitre.nom}`, a.maitre.service, a.maitre.email]} />
      </Stack>
      <Typography variant="h5" component="h2">
        Calendrier d'alternance
      </Typography>
      <CalendrierAlternance apprentiId={a.id} />
    </Stack>
  )
}
