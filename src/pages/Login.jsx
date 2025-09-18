import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Divider,
} from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import GoogleIcon from '@mui/icons-material/Google'
import FacebookIcon from '@mui/icons-material/Facebook'
import { useState } from 'react'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const errs = {}
    if (!form.username) errs.username = 'Username is required'
    if (!form.password) errs.password = 'Password is required'
    else if (form.password.length < 6)
      errs.password = 'Password must be at least 6 characters'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      // Perform login logic here
      navigate('/')
    }
  }

  return (
    <Grid container sx={{ minHeight: '100vh' }}>
      {/* Left Side - Form */}
      <Grid
        item
        xs={12}
        md={6}
        sx={{ p: 6, display: 'flex', alignItems: 'center' }}
      >
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ width: '100%', maxWidth: 400, mx: 'auto' }}
        >
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
            LOGIN
          </Typography>
          <Typography variant="body2" sx={{ mb: 4, color: 'text.secondary' }}>
            How do I get started? Please login to continue.
          </Typography>

          <TextField
            fullWidth
            label="Username"
            name="username"
            value={form.username}
            onChange={handleChange}
            error={!!errors.username}
            helperText={errors.username}
            variant="outlined"
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            error={!!errors.password}
            helperText={errors.password}
            variant="outlined"
            sx={{ mb: 3 }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              bgcolor: '#6366f1',
              color: 'white',
              py: 1.2,
              fontWeight: 'bold',
              mb: 3,
              '&:hover': { bgcolor: '#4f46e5' },
            }}
          >
            Login Now
          </Button>

          <Divider sx={{ my: 2 }}>Login with Others</Divider>

          <Button
            fullWidth
            variant="outlined"
            startIcon={<GoogleIcon />}
            sx={{ mb: 2, textTransform: 'none' }}
          >
            Login with Google
          </Button>

          <Button
            fullWidth
            variant="outlined"
            startIcon={<FacebookIcon />}
            sx={{ textTransform: 'none' }}
          >
            Login with Facebook
          </Button>

          <Typography variant="body2" sx={{ mt: 3, textAlign: 'center' }}>
            Don’t have an account?{' '}
            <Link
              to="/register"
              style={{
                textDecoration: 'none',
                color: '#6366f1',
                fontWeight: 'bold',
              }}
            >
              Register here
            </Link>
          </Typography>
        </Box>
      </Grid>

      {/* Right Side */}
      <Grid
        item
        xs={12}
        md={6}
        sx={{
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 6,
          borderRadius:'5px',
          paddingRight:'10px'

        }}
      >
        <Box sx={{ textAlign: 'center', maxWidth: 400 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
            Welcome to Interio, Experience interior 
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Login Now!!!
          </Typography>
          <Box
            component="img"
            src="https://img.freepik.com/premium-photo/hd-art-wallpaper-background_783884-208499.jpg?semt=ais_incoming&w=740&q=80"
            alt="login illustration"
            sx={{ width: '100%', mt: 3, borderRadius: 3 }}
          />
        </Box>
      </Grid>
    </Grid>
  )
}
