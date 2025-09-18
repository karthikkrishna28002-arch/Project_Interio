import { Box, Typography } from '@mui/material'
import AppButton from '../atoms/AppButton.jsx'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <Box sx={{
      position:'relative',
      borderRadius: 1,
      overflow:'hidden',
      mb: 4
    }}>
      <Box component="img" src="https://cdn.mos.cms.futurecdn.net/x4RnqAU6f9mSgLVomm7Nqe.jpg" alt="hero" sx={{ width:'100%', height: { xs: 240, md: 420 }, objectFit:'cover' }} />
      <Box sx={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <Box sx={{ backdropFilter:'blur(2px)', p: 3, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.7)' }}>
          <Typography variant="h2" align="center">Interior Elegance</Typography>
          <Typography align="center" sx={{ mt: 1, mb: 2 }}>Curated pieces to elevate your home.</Typography>
          <Box sx={{ display:'flex', gap:2, justifyContent:'center' }}>
            <AppButton component={Link} to="/shop">Shop Now</AppButton>
            <AppButton component={Link} to="/about" variant="outlined">Learn More</AppButton>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
