import { Link as RouterLink } from 'react-router'
import { Button, Stack, Typography } from '@mui/material'
import { LIBELLES_ROLES } from '../auth/roles'
import { useSession } from '../auth/contexte'
import { navigationPour } from '../layout/navigation'

export function AccueilPage() {
  const { nom, roles } = useSession()
  const liens = navigationPour(roles)

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        Bonjour {nom}
      </Typography>
      <Typography color="text.secondary">
        {roles.length > 0
          ? `Vous êtes connecté en tant que ${roles.map((r) => LIBELLES_ROLES[r]).join(', ')}.`
          : 'Aucun rôle ne vous est attribué. Contactez un administrateur.'}
      </Typography>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        {liens.map((l) => (
          <Button key={l.chemin} component={RouterLink} to={l.chemin} variant="outlined" size="large">
            {l.libelle}
          </Button>
        ))}
      </Stack>
    </Stack>
  )
}
