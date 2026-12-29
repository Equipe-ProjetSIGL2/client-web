import { useState } from 'react'
import { Box, Typography } from '@mui/material'
import type { Architecture } from '../../api/types-projets'
import { formaterDate } from '../../utils/dates'
import { disposerArchitecture, HAUTEUR_BOITE, LARGEUR_BOITE } from './calculs'
import { TYPES_COMPOSANT } from './libelles'

const COULEURS: Record<string, string> = {
  FRONT: '#1d4ed8',
  PASSERELLE: '#7c3aed',
  SERVICE: '#0f766e',
  BASE: '#b45309',
  COURTIER: '#be185d',
  EXTERNE: '#475569',
}

/** Schéma de l'architecture en cours : clients, passerelle, services, données (C07). */
export function SchemaArchitecture({ architecture }: { architecture: Architecture }) {
  const { boites, liens, largeur, hauteur } = disposerArchitecture(architecture.composants)
  const [choisi, setChoisi] = useState<string | null>(null)
  const detail = architecture.composants.find((c) => c.id === choisi)

  return (
    <Box>
      {architecture.description && <Typography sx={{ mb: 2 }}>{architecture.description}</Typography>}
      <Box sx={{ overflowX: 'auto' }}>
        <svg
          viewBox={`0 0 ${largeur} ${hauteur}`}
          width={largeur}
          height={hauteur}
          role="img"
          aria-label="Schéma de l'architecture"
          style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
        >
          <defs>
            <marker id="fleche" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10z" fill="#94a3b8" />
            </marker>
          </defs>
          {liens.map(({ de, vers }) => {
            const x1 = de.x + LARGEUR_BOITE
            const y1 = de.y + HAUTEUR_BOITE / 2
            const x2 = vers.x
            const y2 = vers.y + HAUTEUR_BOITE / 2
            const milieu = (x1 + x2) / 2
            return (
              <path
                key={`${de.composant.id}-${vers.composant.id}`}
                d={`M${x1} ${y1} C${milieu} ${y1} ${milieu} ${y2} ${x2} ${y2}`}
                fill="none"
                stroke="#94a3b8"
                strokeWidth="1.5"
                markerEnd="url(#fleche)"
              />
            )
          })}
          {boites.map(({ composant: c, x, y }) => (
            <g
              key={c.id}
              role="button"
              tabIndex={0}
              aria-label={`${c.nom}, ${TYPES_COMPOSANT[c.type]}`}
              onClick={() => setChoisi(c.id === choisi ? null : c.id)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setChoisi(c.id === choisi ? null : c.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={x}
                y={y}
                width={LARGEUR_BOITE}
                height={HAUTEUR_BOITE}
                rx="8"
                fill={COULEURS[c.type]}
                fillOpacity={c.id === choisi ? 0.25 : 0.1}
                stroke={COULEURS[c.type]}
                strokeWidth={c.id === choisi ? 2 : 1.25}
              />
              <text x={x + LARGEUR_BOITE / 2} y={y + 21} textAnchor="middle" fontSize="13" fontWeight="600" fill="#0f172a">
                {c.nom}
              </text>
              <text x={x + LARGEUR_BOITE / 2} y={y + 37} textAnchor="middle" fontSize="11" fill="#475569">
                {TYPES_COMPOSANT[c.type]}
              </text>
            </g>
          ))}
        </svg>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        {detail ? `${detail.nom} : ${detail.description}` : 'Cliquez sur un composant pour voir sa description.'} Mis à jour le{' '}
        {formaterDate(architecture.miseAJour)}.
      </Typography>
    </Box>
  )
}
