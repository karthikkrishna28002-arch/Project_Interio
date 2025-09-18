import { Box, Grid, Typography, TextField, Button } from '@mui/material'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <Box sx={{ bgcolor: '#fefefe', mt: 6, py: 6, px: { xs: 3, md: 10 } }}>
      <Grid container spacing={4}>
        {/* Brand / Address */}
        <Grid item xs={12} md={3}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
            Interio.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            333, Kingston Avenue, Brigade Road, <br />
            Bengaluru, Karnataka
          </Typography>
        </Grid>

        {/* Links */}
        <Grid item xs={6} md={3}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2 }}>
            Links
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              Home
            </Link>
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            <Link to="/shop" style={{ textDecoration: 'none', color: 'inherit' }}>
              Shop
            </Link>
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            <Link to="/about" style={{ textDecoration: 'none', color: 'inherit' }}>
              About
            </Link>
          </Typography>
          <Typography variant="body2">
            <Link to="/contact" style={{ textDecoration: 'none', color: 'inherit' }}>
              Contact
            </Link>
          </Typography>
        </Grid>

        {/* Help */}
        <Grid item xs={6} md={3}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2 }}>
            Help
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            <Link to="/payment" style={{ textDecoration: 'none', color: 'inherit' }}>
              Payment Options
            </Link>
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            <Link to="/returns" style={{ textDecoration: 'none', color: 'inherit' }}>
              Returns
            </Link>
          </Typography>
          <Typography variant="body2">
            <Link to="/privacy" style={{ textDecoration: 'none', color: 'inherit' }}>
              Privacy Policies
            </Link>
          </Typography>
        </Grid>

        {/* Newsletter */}
        <Grid item xs={12} md={3}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2 }}>
            Newsletter
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <TextField
              placeholder="Enter Your Email Address"
              variant="standard"
              fullWidth
            />
            <Button variant="text" sx={{ fontWeight: 'bold' }}>
              SUBSCRIBE
            </Button>
          </Box>
        </Grid>
      </Grid>

      {/* Bottom note */}
      <Box sx={{ borderTop: '1px solid #ddd', mt: 4, pt: 2 }}>
        <Typography variant="body2" color="text.secondary">
          2025 Interio. All rights reserved
        </Typography>
      </Box>
    </Box>
  )
}
