import { useNavigate } from 'react-router'
import { Alert, Stack, Typography } from '@mui/material'
import { useCreerApprenti, useEcoles, useMaitres } from '../../api/apprentis'
import { Chargement } from '../../layout/Chargement'
import { ApprentiForm } from './ApprentiForm'

/** R01 à R04 : la RH enregistre un apprenti, son école et son maître. */
export function NouvelApprentiPage() {
  const navigate = useNavigate()
  const ecoles = useEcoles()
  const maitres = useMaitres()
  const creation = useCreerApprenti()

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        Nouvel apprenti
      </Typography>
      {(ecoles.isPending || maitres.isPending) && <Chargement />}
      {(ecoles.error || maitres.error) && (
        <Alert severity="error">Impossible de charger les écoles ou les maîtres d'apprentissage.</Alert>
      )}
      {ecoles.data && maitres.data && (
        <ApprentiForm
          ecoles={ecoles.data}
          maitres={maitres.data}
          enCours={creation.isPending}
          erreurServeur={creation.error?.message}
          onSubmit={(apprenti) =>
            creation.mutate(apprenti, { onSuccess: (cree) => navigate(`/apprentis/${cree.id}`) })
          }
        />
      )}
    </Stack>
  )
}
