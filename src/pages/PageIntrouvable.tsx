import { Link as RouterLink } from 'react-router'
import { Button, Stack, Typography } from '@mui/material'

export function PageIntrouvable() {
  return (
    <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
      <Typography variant="h4" component="h1">
        Page introuvable
      </Typography>
      <Button component={RouterLink} to="/" variant="contained">
        Retour à l'accueil
      </Button>
    </Stack>
  )
}
