import { NavLink, Outlet } from 'react-router'
import {
  Alert,
  AppBar,
  Box,
  Button,
  Container,
  MenuItem,
  Stack,
  TextField,
  Toolbar,
  Typography,
} from '@mui/material'
import { LIBELLES_ROLES, ROLES, filtrerRoles, type Role } from '../auth/roles'
import { useSession } from '../auth/contexte'
import { navigationPour } from './navigation'

function SelecteurRolesDemo({ roles, changer }: { roles: Role[]; changer: (r: Role[]) => void }) {
  return (
    <Alert severity="info" sx={{ borderRadius: 0, alignItems: 'center' }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { sm: 'center' } }}>
        <span>Mode démo, sans Keycloak. Rôles simulés :</span>
        <TextField
          id="roles-demo"
          select
          size="small"
          value={roles}
          onChange={(e) => changer(filtrerRoles([e.target.value].flat()))}
          slotProps={{ select: { multiple: true } }}
          sx={{ minWidth: 260, bgcolor: 'background.paper' }}
        >
          {Object.values(ROLES).map((r) => (
            <MenuItem key={r} value={r}>
              {LIBELLES_ROLES[r]}
            </MenuItem>
          ))}
        </TextField>
      </Stack>
    </Alert>
  )
}

export function AppLayout() {
  const session = useSession()
  const liens = navigationPour(session.roles)

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" elevation={0}>
        <Toolbar sx={{ gap: 2, flexWrap: 'wrap' }}>
          <Typography variant="h6" component={NavLink} to="/" sx={{ color: 'inherit', textDecoration: 'none', mr: 2 }}>
            Plateforme SIGL
          </Typography>
          <Stack component="nav" direction="row" spacing={1} sx={{ flexGrow: 1 }} aria-label="Navigation principale">
            {liens.map((l) => (
              <Button key={l.chemin} component={NavLink} to={l.chemin} color="inherit">
                {l.libelle}
              </Button>
            ))}
          </Stack>
          <Typography variant="body2">{session.nom}</Typography>
          <Button color="inherit" variant="outlined" onClick={session.deconnecter}>
            Se déconnecter
          </Button>
        </Toolbar>
      </AppBar>
      {session.changerRoles && <SelecteurRolesDemo roles={session.roles} changer={session.changerRoles} />}
      <Container component="main" maxWidth="lg" sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </Box>
  )
}
