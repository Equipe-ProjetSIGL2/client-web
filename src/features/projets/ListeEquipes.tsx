import { Chip, List, ListItem, ListItemText, Stack, Typography } from '@mui/material'
import type { Equipe } from '../../api/types-projets'

export function ListeEquipes({ equipes }: { equipes: Equipe[] }) {
  return (
    <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
      {equipes.map((e) => (
        <Stack key={e.id} sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            {e.nom} ({e.membres.length})
          </Typography>
          <List dense disablePadding aria-label={`Membres de l'équipe ${e.nom}`}>
            {e.membres.map((m) => (
              <ListItem key={m.id} disableGutters>
                <ListItemText primary={`${m.prenom} ${m.nom}`} secondary={m.role} />
                {m.estApprenti && <Chip label="Apprenti" size="small" color="primary" variant="outlined" />}
              </ListItem>
            ))}
          </List>
        </Stack>
      ))}
    </Stack>
  )
}
