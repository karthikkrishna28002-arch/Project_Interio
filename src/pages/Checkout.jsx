import { Box, Typography } from '@mui/material'
import AppTextField from '../components/atoms/AppTextField.jsx'
import AppButton from '../components/atoms/AppButton.jsx'
import useCart from '../hooks/useCart.js'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

export default function Checkout() {
  const { items, total, clear } = useCart()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (items.length === 0) return toast.info('Cart is empty')

    clear()
    toast.success('Order placed!')

    // small delay to ensure cart clears from state & localStorage
    setTimeout(() => {
      navigate('/')
    }, 100)
  }

  return (
    <Box className="container" sx={{ py: 3, maxWidth: 800 }}>
      <Typography variant="h1" sx={{ mb: 2 }}>Checkout</Typography>
      <form onSubmit={handleSubmit}>
        <AppTextField label="Full Name" fullWidth required sx={{ mb: 2 }} />
        <AppTextField label="Email" type="email" fullWidth required sx={{ mb: 2 }} />
        <AppTextField label="Address" fullWidth required sx={{ mb: 2 }} />
        <AppTextField label="City" fullWidth required sx={{ mb: 2 }} />
        <AppTextField label="Postal Code" fullWidth required sx={{ mb: 2 }} />
        
        <Typography sx={{ my: 2, fontWeight: 'bold' }}>
          Order Total: ₹{total.toFixed(2)}
        </Typography>
        
        <AppButton type="submit">Place Order</AppButton>
      </form>
    </Box>
  )
}
