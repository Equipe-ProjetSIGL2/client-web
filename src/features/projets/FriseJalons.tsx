import { Box, Stack, Tooltip, Typography } from '@mui/material'
import type { Jalon } from '../../api/types-projets'
import { formaterDate } from '../../utils/dates'
import { aujourdhuiLocal, etatJalon, positionSurFrise, type EtatJalon } from './calculs'

const COULEURS: Record<EtatJalon, string> = { atteint: '#15803d', 'en-retard': '#dc2626', 'a-venir': '#1d4ed8' }
const LIBELLES: Record<EtatJalon, string> = { atteint: 'atteint', 'en-retard': 'en retard', 'a-venir': 'à venir' }

interface Props {
  jalons: Jalon[]
  debut: string
  fin: string
  aujourdhui?: string
}

/** Frise des jalons entre le début et la fin du projet, avec la date du jour. */
export function FriseJalons({ jalons, debut, fin, aujourdhui = aujourdhuiLocal() }: Props) {
  const tries = [...jalons].sort((a, b) => a.date.localeCompare(b.date))
  const posAujourdhui = positionSurFrise(aujourdhui, debut, fin)
  const dansLeProjet = aujourdhui >= debut && aujourdhui <= fin

  return (
    <Stack spacing={2}>
      <Box sx={{ position: 'relative', height: 40, mx: 1 }} aria-hidden="true">
        <Box sx={{ position: 'absolute', top: 19, left: 0, right: 0, height: 2, bgcolor: 'divider' }} />
        {dansLeProjet && (
          <Box sx={{ position: 'absolute', left: `${posAujourdhui}%`, top: 4, bottom: 4, width: 2, bgcolor: 'error.main', opacity: 0.6 }} />
        )}
        {tries.map((j) => {
          const etat = etatJalon(j, aujourdhui)
          return (
            <Tooltip key={j.id} title={`${j.nom}, ${formaterDate(j.date)}`}>
              <Box
                sx={{
                  position: 'absolute',
                  left: `calc(${positionSurFrise(j.date, debut, fin)}% - 8px)`,
                  top: 12,
                  width: 16,
                  height: 16,
                  transform: 'rotate(45deg)',
                  bgcolor: COULEURS[etat],
                }}
              />
            </Tooltip>
          )
        })}
      </Box>
      <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
        <Typography variant="body2" color="text.secondary">
          {formaterDate(debut)}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {formaterDate(fin)}
        </Typography>
      </Stack>
      <Box component="ol" sx={{ m: 0, pl: 0, listStyle: 'none', display: 'grid', gap: 1 }} aria-label="Jalons">
        {tries.map((j) => {
          const etat = etatJalon(j, aujourdhui)
          return (
            <Box component="li" key={j.id} sx={{ display: 'flex', gap: 1.5, alignItems: 'baseline' }}>
              <Typography sx={{ fontWeight: 600, minWidth: 96 }}>{formaterDate(j.date)}</Typography>
              <Typography sx={{ flex: 1 }}>{j.nom}</Typography>
              <Typography variant="body2" sx={{ color: COULEURS[etat], fontWeight: 600 }}>
                {LIBELLES[etat]}
              </Typography>
            </Box>
          )
        })}
      </Box>
    </Stack>
  )
}
