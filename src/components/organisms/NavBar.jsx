import { AppBar, Toolbar, Typography, Box, IconButton, Badge } from '@mui/material'
import { Link, NavLink } from 'react-router-dom'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import StorefrontIcon from '@mui/icons-material/Storefront'

export default function NavBar({ cartCount=0 }) {
  const linkStyle = ({isActive}) => ({
    color: 'inherit',
    textDecoration: 'none',
    marginInline: 12,
    borderBottom: isActive ? '2px solid currentColor' : '2px solid transparent',
    paddingBottom: 4
  })
  return (
    <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: '1px solid #eee' }}>
      <Toolbar className="container" sx={{ display:'flex', gap: 2 }}>
        <Box component={Link} to="/" sx={{ display:'flex', alignItems:'center', gap:1, color:'inherit', textDecoration:'none' }}>
          <StorefrontIcon />
          <Typography variant="h6" fontWeight={700}>Interio</Typography>
        </Box>
        <Box sx={{ flex: 3 }} />
        <nav>
          <NavLink to="/" style={linkStyle} end>Home</NavLink>
          <NavLink to="/shop" style={linkStyle}>Shop</NavLink>
          <NavLink to="/about" style={linkStyle}>About</NavLink>
          <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
        </nav>
        <IconButton component={Link} to="/cart" size="large" aria-label="cart">
          <Badge badgeContent={cartCount} color="primary">
            <ShoppingCartIcon />
          </Badge>
        </IconButton>
      </Toolbar>
    </AppBar>
  )
}
