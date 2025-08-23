import { Box, Typography, Link as MLink } from '@mui/material'

export default function Footer() {
  return (
    <Box component="footer" sx={{ mt: 8, py: 6, borderTop: '1px solid #eee' }}>
      <div className="container">
        <Typography variant="body2">
          © {new Date().getFullYear()} Interio. Built with MUI + Vite.
        </Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>
          Mock images via <MLink href="https://picsum.photos" target="_blank" rel="noreferrer">Picsum</MLink>.
        </Typography>
      </div>
    </Box>
  )
}
