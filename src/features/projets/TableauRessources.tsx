import { Link, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import type { Ressource } from '../../api/types-projets'
import { TYPES_RESSOURCE } from './libelles'

/** Ressources mobilisées par le projet : serveurs, environnements, cloud, licences, dépôts (C08). */
export function TableauRessources({ ressources }: { ressources: Ressource[] }) {
  return (
    <TableContainer>
      <Table size="small" aria-label="Ressources du projet">
        <TableHead>
          <TableRow>
            <TableCell>Ressource</TableCell>
            <TableCell>Type</TableCell>
            <TableCell>Détail</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {ressources.map((r) => (
            <TableRow key={r.id}>
              <TableCell>
                {r.url ? (
                  <Link href={r.url} target="_blank" rel="noreferrer">
                    {r.nom}
                  </Link>
                ) : (
                  r.nom
                )}
              </TableCell>
              <TableCell>{TYPES_RESSOURCE[r.type]}</TableCell>
              <TableCell>{r.detail}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
