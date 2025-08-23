import { Box, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import AppButton from '../components/atoms/AppButton.jsx'

export default function NotFound() {
  return (
    <Box className="container" sx={{ py: 6, textAlign:'center' }}>
      <Typography variant="h1">404</Typography>
      <Typography sx={{ mb: 2 }}>The page you were looking for doesn’t exist.</Typography>
      <AppButton component={Link} to="/">Go Home</AppButton>
    </Box>
  )
}
