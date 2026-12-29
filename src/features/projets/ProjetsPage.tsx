import { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router'
import {
  Alert,
  Chip,
  InputAdornment,
  Link,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material'
import { useProjets } from '../../api/projets'
import { Chargement } from '../../layout/Chargement'
import { formaterDate } from '../../utils/dates'
import { STATUTS_PROJET, VISIBILITES } from './libelles'

/** L01 : rechercher et consulter les projets, dans la limite de leur visibilité (filtrée côté serveur). */
export function ProjetsPage() {
  const [saisie, setSaisie] = useState('')
  const [recherche, setRecherche] = useState('')
  useEffect(() => {
    const minuteur = setTimeout(() => setRecherche(saisie.trim()), 300)
    return () => clearTimeout(minuteur)
  }, [saisie])
  const { data, isPending, error } = useProjets(recherche)

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        Projets
      </Typography>
      <TextField
        id="recherche-projets"
        label="Rechercher un projet"
        placeholder="Nom, client ou chef de projet"
        value={saisie}
        onChange={(e) => setSaisie(e.target.value)}
        sx={{ maxWidth: 480 }}
        slotProps={{ input: { startAdornment: <InputAdornment position="start">⌕</InputAdornment> } }}
      />
      {isPending && <Chargement />}
      {error && <Alert severity="error">Impossible de charger les projets : {error.message}</Alert>}
      {data && data.length === 0 && <Alert severity="info">Aucun projet ne correspond.</Alert>}
      {data && data.length > 0 && (
        <TableContainer component={Paper} variant="outlined">
          <Table aria-label="Liste des projets">
            <TableHead>
              <TableRow>
                <TableCell>Projet</TableCell>
                <TableCell>Client</TableCell>
                <TableCell>Chef de projet</TableCell>
                <TableCell>Période</TableCell>
                <TableCell>Statut</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((p) => (
                <TableRow key={p.id} hover>
                  <TableCell>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <Link component={RouterLink} to={`/projets/${p.id}`}>
                        {p.nom}
                      </Link>
                      <Chip label={VISIBILITES[p.visibilite].libelle} color={VISIBILITES[p.visibilite].couleur} size="small" variant="outlined" />
                    </Stack>
                  </TableCell>
                  <TableCell>{p.client}</TableCell>
                  <TableCell>
                    {p.chefDeProjet.prenom} {p.chefDeProjet.nom}
                  </TableCell>
                  <TableCell>
                    {formaterDate(p.dateDebut)} au {formaterDate(p.dateFin)}
                  </TableCell>
                  <TableCell>{STATUTS_PROJET[p.statut]}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Stack>
  )
}
