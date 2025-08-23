import { Box, Typography } from '@mui/material'

export default function About() {
  return (
    <Box className="container" sx={{ py: 3, maxWidth: 800 }}>
      <Typography variant="h1">About Interio</Typography>
      <Typography sx={{ mt: 2 }}>
        This demo follows a reusable-components approach: atoms → molecules → organisms → pages.
        Swap mock data or connect a real API later.
      </Typography>
    </Box>
  )
}
