import {
  Box,
  Grid,
  Typography,
  IconButton,
  TextField,
  Button,
  Card,
  CardContent,
  Divider
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import useCart from '../hooks/useCart.js'
import { useNavigate } from 'react-router-dom'

export default function Cart() {
  const { items, remove, update, total } = useCart()
  const navigate = useNavigate()

  const goToCheckout = () => {
    navigate('/checkout')
  }

  return (
    <Box className="container" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        {/* Cart Items Section */}
        <Grid item xs={12} md={7}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Shopping Cart
          </Typography>

          {items.length === 0 ? (
            <Typography>Your cart is empty.</Typography>
          ) : (
            items.map((item) => (
              <Card
                key={item.id}
                sx={{ mb: 2, display: 'flex', alignItems: 'center', p: 2 }}
              >
                <Box
                  component="img"
                  src={item.image || 'https://via.placeholder.com/80'}
                  alt={item.name}
                  sx={{ width: 80, height: 80, borderRadius: 2, mr: 2 }}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="subtitle1">{item.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    ₹{item.price.toFixed(2)}
                  </Typography>
                </CardContent>

                {/* Quantity */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => update(item.id, item.qty - 1)}
                    disabled={item.qty <= 1}
                  >
                    -
                  </Button>
                  <Typography>{item.qty}</Typography>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => update(item.id, item.qty + 1)}
                  >
                    +
                  </Button>
                </Box>

                {/* Price */}
                <Typography sx={{ mx: 2, fontWeight: 'bold' }}>
                  ₹{(item.price * item.qty).toFixed(2)}
                </Typography>

                {/* Delete */}
                <IconButton onClick={() => remove(item.id)}>
                  <DeleteIcon />
                </IconButton>
              </Card>
            ))
          )}

          {/* Normal Checkout Button */}
          {items.length > 0 && (
            <Button
              variant="contained"
              color="primary"
              sx={{ mt: 2 }}
              onClick={goToCheckout}
            >
              Proceed to Checkout →
            </Button>
          )}
        </Grid>

        {/* Payment Panel Section */}
        {items.length > 0 && (
          <Grid item xs={12} md={5}>
            <Box
              sx={{
                bgcolor: '#4f46e5',
                color: 'white',
                borderRadius: 3,
                p: 3,
                display: 'flex',
                flexDirection: 'column',
                gap: 2
              }}
            >
              <Typography variant="h6">Card Details</Typography>

              {/* Card Logos */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <img
                  src="https://img.icons8.com/color/48/mastercard-logo.png"
                  alt="MasterCard"
                  height={28}
                />
                <img
                  src="https://img.icons8.com/color/48/visa.png"
                  alt="Visa"
                  height={28}
                />
                <img
                  src="https://img.icons8.com/color/48/rupay.png"
                  alt="RuPay"
                  height={28}
                />
              </Box>

              {/* Card Form */}
              <TextField
                fullWidth
                label="Name on Card"
                variant="filled"
                placeholder="Enter card holder name"
                sx={{ bgcolor: 'white', borderRadius: 1 }}
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                fullWidth
                label="Card Number"
                variant="filled"
                placeholder="1111 2222 3333 4444"
                sx={{ bgcolor: 'white', borderRadius: 1 }}
                InputLabelProps={{ shrink: true }}
              />
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Expiration Date"
                    variant="filled"
                    placeholder="MM/YY"
                    sx={{ bgcolor: 'white', borderRadius: 1 }}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="CVV"
                    variant="filled"
                    placeholder="123"
                    sx={{ bgcolor: 'white', borderRadius: 1 }}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
              </Grid>

              <Divider sx={{ bgcolor: 'rgba(255,255,255,0.3)' }} />

              {/* Totals */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Subtotal</Typography>
                <Typography>₹{total.toFixed(2)}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Shipping</Typography>
                <Typography>₹50</Typography>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontWeight: 'bold'
                }}
              >
                <Typography>Total</Typography>
                <Typography>₹{(total + 50).toFixed(2)}</Typography>
              </Box>

              {/* Payment Checkout */}
              <Button
                fullWidth
                variant="contained"
                sx={{
                  bgcolor: '#10b981',
                  '&:hover': { bgcolor: '#059669' },
                  fontWeight: 'bold',
                  mt: 1
                }}
                onClick={goToCheckout}
              >
                Pay & Checkout →
              </Button>
            </Box>
          </Grid>
        )}
      </Grid>
    </Box>
  )
}
