import type { ReactNode } from 'react'
import { Alert, Card, CardContent, Skeleton, Stack, Typography } from '@mui/material'

interface Props {
  titre: string
  chargement: boolean
  erreur?: Error | null
  vide?: boolean
  messageVide?: string
  action?: ReactNode
  children?: ReactNode
}

/** Bloc de la page projet : chaque bloc gère son propre chargement et sa propre erreur. */
export function Section({ titre, chargement, erreur, vide, messageVide, action, children }: Props) {
  return (
    <Card variant="outlined" component="section" aria-label={titre}>
      <CardContent>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline', mb: 2, gap: 2 }}>
          <Typography variant="h6" component="h2">
            {titre}
          </Typography>
          {action}
        </Stack>
        {chargement && <Skeleton variant="rounded" height={96} />}
        {!chargement && erreur && <Alert severity="warning">Indisponible pour le moment : {erreur.message}</Alert>}
        {!chargement && !erreur && vide && <Typography color="text.secondary">{messageVide}</Typography>}
        {!chargement && !erreur && !vide && children}
      </CardContent>
    </Card>
  )
}
