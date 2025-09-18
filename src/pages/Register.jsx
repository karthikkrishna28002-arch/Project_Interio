import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
} from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const errs = {}
    if (!form.name) errs.name = 'Full name is required'
    if (!form.email) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email format'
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
      // Perform registration logic here
      navigate('/login')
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
            REGISTER
          </Typography>
          <Typography variant="body2" sx={{ mb: 4, color: 'text.secondary' }}>
            Create your account to get started!
          </Typography>

          <TextField
            fullWidth
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            error={!!errors.name}
            helperText={errors.name}
            variant="outlined"
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            error={!!errors.email}
            helperText={errors.email}
            variant="outlined"
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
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
            Register Now
          </Button>

          <Typography variant="body2" sx={{ mt: 3, textAlign: 'center' }}>
            Already have an account?{' '}
            <Link
              to="/login"
              style={{
                textDecoration: 'none',
                color: '#6366f1',
                fontWeight: 'bold',
              }}
            >
              Login here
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
        }}
      >
        <Box sx={{ textAlign: 'center', maxWidth: 400 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
            Join us today
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Start your journey now!
          </Typography>
          <Box
            component="img"
            src="https://img.freepik.com/premium-photo/hd-art-wallpaper-background_783884-208499.jpg?semt=ais_incoming&w=740&q=80"
            alt="register illustration"
            sx={{ width: '100%', mt: 3, borderRadius: 3 }}
          />
        </Box>
      </Grid>
    </Grid>
  )
}
