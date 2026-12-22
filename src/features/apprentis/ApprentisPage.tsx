import { Link as RouterLink } from 'react-router'
import {
  Alert,
  Button,
  Link,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { useApprentis } from '../../api/apprentis'
import { aUnRole, ROLES } from '../../auth/roles'
import { useSession } from '../../auth/contexte'
import { Chargement } from '../../layout/Chargement'
import { formaterDate } from '../../utils/dates'

/** Liste des apprentis visibles par l'utilisateur (RH, maître, école). */
export function ApprentisPage() {
  const { roles } = useSession()
  const { data, isPending, error } = useApprentis()

  return (
    <Stack spacing={3}>
      <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <Typography variant="h4" component="h1">
          Apprentis
        </Typography>
        {aUnRole(roles, ROLES.RH, ROLES.ADMIN) && (
          <Button component={RouterLink} to="/apprentis/nouveau" variant="contained">
            Nouvel apprenti
          </Button>
        )}
      </Stack>

      {isPending && <Chargement />}
      {error && <Alert severity="error">Impossible de charger les apprentis : {error.message}</Alert>}
      {data && data.length === 0 && <Alert severity="info">Aucun apprenti enregistré pour le moment.</Alert>}
      {data && data.length > 0 && (
        <TableContainer component={Paper} variant="outlined">
          <Table aria-label="Liste des apprentis">
            <TableHead>
              <TableRow>
                <TableCell>Apprenti</TableCell>
                <TableCell>École</TableCell>
                <TableCell>Maître d'apprentissage</TableCell>
                <TableCell>Contrat</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((a) => (
                <TableRow key={a.id} hover>
                  <TableCell>
                    <Link component={RouterLink} to={`/apprentis/${a.id}`}>
                      {a.prenom} {a.nom}
                    </Link>
                  </TableCell>
                  <TableCell>{a.ecole.nom}</TableCell>
                  <TableCell>
                    {a.maitre.prenom} {a.maitre.nom}
                  </TableCell>
                  <TableCell>
                    {formaterDate(a.dateDebutContrat)} au {formaterDate(a.dateFinContrat)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Stack>
  )
}
