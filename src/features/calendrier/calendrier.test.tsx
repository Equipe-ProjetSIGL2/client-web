import { useEffect } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import { rendreApplication } from '../../test/rendu'

// FullCalendar ne s'affiche pas dans jsdom : on le remplace par une liste,
// en simulant l'affichage du mois de janvier 2027.
function CalendrierFactice({ events, datesSet }: { events: { id: string; title: string }[]; datesSet: (i: object) => void }) {
  useEffect(() => {
    datesSet({ startStr: '2026-12-28T00:00:00', endStr: '2027-02-08T00:00:00' })
  }, [datesSet])
  return (
    <ul aria-label="Événements">
      {events.map((e) => (
        <li key={e.id}>{e.title}</li>
      ))}
    </ul>
  )
}
vi.mock('@fullcalendar/react', () => ({ default: CalendrierFactice }))
vi.mock('@fullcalendar/react/daygrid', () => ({ default: {} }))
vi.mock('@fullcalendar/react/timegrid', () => ({ default: {} }))
vi.mock('@fullcalendar/react/themes/classic', () => ({ default: {} }))
vi.mock('@fullcalendar/react/locales/fr', () => ({ default: {} }))

describe('Calendrier', () => {
  it("l'apprenti voit ses examens, ses jalons et ses réunions (P01)", async () => {
    rendreApplication('/emploi-du-temps', ['APPRENTI'])
    expect(await screen.findByText('Examens du semestre')).toBeInTheDocument()
    expect(screen.getByText('Recette V1')).toBeInTheDocument()
    expect(screen.getByText('Point projet Refonte intranet')).toBeInTheDocument()
    expect(screen.getAllByText('En entreprise').length).toBeGreaterThan(0)
  })

  it("le maître voit la fiche et le calendrier de l'apprenti (M01)", async () => {
    rendreApplication('/apprentis/a1', ['MAITRE'])
    expect(await screen.findByRole('heading', { name: 'Camille Martin' })).toBeInTheDocument()
    expect(screen.getByText('Hugo Petit')).toBeInTheDocument()
    expect(await screen.findByText('Examens du semestre')).toBeInTheDocument()
  })

  it('signale un apprenti introuvable', async () => {
    rendreApplication('/apprentis/inconnu', ['RH'])
    expect(await screen.findByText(/Apprenti introuvable/)).toBeInTheDocument()
  })
})
