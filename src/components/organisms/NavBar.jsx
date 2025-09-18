import { useState } from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Badge,
  Drawer,
  List,
  ListItemButton,
  Menu,
  MenuItem,
  Divider,
} from '@mui/material'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import StorefrontIcon from '@mui/icons-material/Storefront'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'

export default function NavBar({ cartCount = 0 }) {
  const [open, setOpen] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)
  const navigate = useNavigate()

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)

  const linkStyle = ({ isActive }) => ({
    color: 'inherit',
    textDecoration: 'none',
    marginInline: 12,
    padding: '6px 0',
    borderBottom: isActive ? '2px solid currentColor' : '2px solid transparent',
  })

  const NavLinks = () => (
    <>
      <NavLink to="/" style={linkStyle} end>
        Home
      </NavLink>
      <NavLink to="/shop" style={linkStyle}>
        Shop
      </NavLink>
      <NavLink to="/about" style={linkStyle}>
        About
      </NavLink>
      <NavLink to="/contact" style={linkStyle}>
        Contact
      </NavLink>
    </>
  )

  return (
    <>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{ borderBottom: '1px solid', borderColor: 'divider' }}
      >
        <Toolbar
          className="container"
          sx={{ display: 'flex', gap: 2, minHeight: { xs: 64, md: 72 } }}
        >
          {/* Brand */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            <StorefrontIcon />
            <Typography variant="h6" fontWeight={800}>
              Interio
            </Typography>
          </Box>

          {/* Desktop nav */}
          <Box
            sx={{
              flex: 1,
              display: { xs: 'none', md: 'flex' },
              justifyContent: 'center',
            }}
          >
            <NavLinks />
          </Box>

          {/* Cart + Account + Mobile toggle */}
          <Box
            sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 'auto' }}
          >
            {/* Cart */}
            <IconButton component={Link} to="/cart" size="large" aria-label="cart">
              <Badge badgeContent={cartCount} color="primary">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>

            {/* Account Dropdown */}
            <IconButton
              size="large"
              aria-label="account"
              onClick={handleMenuOpen}
            >
              <AccountCircleIcon />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <MenuItem
                onClick={() => {
                  handleMenuClose()
                  navigate('/login')
                }}
              >
                Login
              </MenuItem>
              <MenuItem
                onClick={() => {
                  handleMenuClose()
                  navigate('/register')
                }}
              >
                Register
              </MenuItem>
              <Divider />
              <MenuItem
                onClick={() => {
                  handleMenuClose()
                  navigate('/profile') // create profile page if needed
                }}
              >
                Profile
              </MenuItem>
              <MenuItem
                onClick={() => {
                  handleMenuClose()
                  // TODO: add logout logic
                  navigate('/')
                }}
              >
                Logout
              </MenuItem>
            </Menu>

            {/* Mobile menu toggle */}
            <IconButton
              onClick={() => setOpen(true)}
              sx={{ display: { xs: 'inline-flex', md: 'none' } }}
              aria-label="menu"
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{
            width: 280,
            p: 2,
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 1,
            }}
          >
            <Typography variant="h6" fontWeight={800}>
              Menu
            </Typography>
            <IconButton onClick={() => setOpen(false)} aria-label="close">
              <CloseIcon />
            </IconButton>
          </Box>
          <List sx={{ display: 'grid', gap: 1 }}>
            <ListItemButton component={Link} to="/" onClick={() => setOpen(false)}>
              Home
            </ListItemButton>
            <ListItemButton component={Link} to="/shop" onClick={() => setOpen(false)}>
              Shop
            </ListItemButton>
            <ListItemButton component={Link} to="/about" onClick={() => setOpen(false)}>
              About
            </ListItemButton>
            <ListItemButton component={Link} to="/contact" onClick={() => setOpen(false)}>
              Contact
            </ListItemButton>
            <ListItemButton component={Link} to="/cart" onClick={() => setOpen(false)}>
              Cart
            </ListItemButton>
            <ListItemButton component={Link} to="/login" onClick={() => setOpen(false)}>
              Account
            </ListItemButton>
          </List>
          <Box
            sx={{
              mt: 'auto',
              pt: 2,
              borderTop: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography variant="body2" color="text.secondary">
              © {new Date().getFullYear()} Interio
            </Typography>
          </Box>
        </Box>
      </Drawer>
    </>
  )
}
