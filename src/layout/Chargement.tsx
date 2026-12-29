import { Box, CircularProgress } from '@mui/material'

export function Chargement() {
  return (
    <Box sx={{ display: 'grid', placeItems: 'center', py: 6 }} role="status" aria-label="Chargement">
      <CircularProgress />
    </Box>
  )
}
