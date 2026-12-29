import { useMemo, useState } from 'react'
import FullCalendar, { type DatesSetInfo } from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/react/daygrid'
import timeGridPlugin from '@fullcalendar/react/timegrid'
import classicThemePlugin from '@fullcalendar/react/themes/classic'
import frLocale from '@fullcalendar/react/locales/fr'
import '@fullcalendar/react/skeleton.css'
import '@fullcalendar/react/themes/classic/theme.css'
import '@fullcalendar/react/themes/classic/palette.css'
import { Alert, Box, Chip, LinearProgress, Stack } from '@mui/material'
import { useCalendrier } from '../../api/apprentis'
import { STYLES_EVENEMENTS, versEvenementsCalendrier } from './evenements'

/**
 * Calendrier d'alternance d'un apprenti : école, entreprise, examens, réunions, jalons.
 * La période affichée pilote l'appel GET /api/apprentis/{id}/calendrier?debut=&fin=.
 */
export function CalendrierAlternance({ apprentiId }: { apprentiId: string }) {
  const [periode, setPeriode] = useState({ debut: '', fin: '' })
  const { data, isFetching, error } = useCalendrier(apprentiId, periode.debut, periode.fin)
  const evenements = useMemo(() => versEvenementsCalendrier(data ?? []), [data])

  const changerPeriode = (info: DatesSetInfo) => {
    const debut = info.startStr.slice(0, 10)
    const fin = info.endStr.slice(0, 10)
    setPeriode((p) => (p.debut === debut && p.fin === fin ? p : { debut, fin }))
  }

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }} aria-label="Légende">
        {Object.entries(STYLES_EVENEMENTS).map(([type, s]) => (
          <Chip key={type} label={s.libelle} size="small" sx={{ bgcolor: s.couleur, color: '#fff' }} />
        ))}
      </Stack>
      {error && <Alert severity="error">Impossible de charger le calendrier : {error.message}</Alert>}
      <Box sx={{ position: 'relative' }}>
        {isFetching && <LinearProgress sx={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 1 }} />}
        <FullCalendar
          plugins={[classicThemePlugin, dayGridPlugin, timeGridPlugin]}
          locale={frLocale}
          initialView="dayGridMonth"
          headerToolbar={{ start: 'prev,next today', center: 'title', end: 'dayGridMonth,timeGridWeek' }}
          height="auto"
          weekends={false}
          events={evenements}
          datesSet={changerPeriode}
        />
      </Box>
    </Stack>
  )
}
