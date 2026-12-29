import { Box, LinearProgress, Stack, Typography } from '@mui/material'
import type { Tache } from '../../api/types-projets'
import { formaterDate } from '../../utils/dates'
import { avancement, compterTaches, ORDRE_STATUTS } from './calculs'
import { STATUTS_TACHE } from './libelles'

/** Avancement des tâches du projet. Le Kanban modifiable arrive avec la tâche #7 (P05). */
export function ResumeTaches({ taches }: { taches: Tache[] }) {
  const compte = compterTaches(taches)
  const pourcentage = avancement(taches)
  const prochaines = taches
    .filter((t) => t.statut !== 'TERMINEE' && t.echeance)
    .sort((a, b) => (a.echeance ?? '').localeCompare(b.echeance ?? ''))
    .slice(0, 3)

  return (
    <Stack spacing={2}>
      <Box>
        <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 0.5 }}>
          <Typography variant="body2">Avancement</Typography>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {pourcentage} %
          </Typography>
        </Stack>
        <LinearProgress variant="determinate" value={pourcentage} aria-label="Avancement des tâches" sx={{ height: 8, borderRadius: 4 }} />
      </Box>
      <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: 'wrap' }}>
        {ORDRE_STATUTS.map((s) => (
          <Box key={s}>
            <Typography variant="h5" component="p" sx={{ fontWeight: 700 }}>
              {compte[s]}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {STATUTS_TACHE[s]}
            </Typography>
          </Box>
        ))}
      </Stack>
      {prochaines.length > 0 && (
        <Box>
          <Typography variant="subtitle2">Prochaines échéances</Typography>
          {prochaines.map((t) => (
            <Typography key={t.id} variant="body2">
              {formaterDate(t.echeance ?? '')} · {t.titre}
              {t.assigne ? ` · ${t.assigne.prenom} ${t.assigne.nom}` : ''}
            </Typography>
          ))}
        </Box>
      )}
    </Stack>
  )
}
