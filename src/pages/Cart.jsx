import { Box, Typography, IconButton, TextField } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import AppButton from '../components/atoms/AppButton.jsx'
import useCart from '../hooks/useCart.js'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { items, remove, update, total, clear } = useCart()

  return (
    <Box className="container" sx={{ py: 3 }}>
      <Typography variant="h1">Your Cart</Typography>
      {items.length === 0 ? (
        <Typography sx={{ my: 2 }}>Cart is empty. <Link to="/shop">Go shopping</Link></Typography>
      ) : (
        <>
          <div className="grid" style={{ gridTemplateColumns:'1fr auto auto auto', alignItems:'center' }}>
            {items.map(item => (
              <>
                <Box key={item.id} sx={{ display:'flex', gap:2, alignItems:'center', py:1, borderBottom:'1px solid #eee' }}>
                  <img src={item.image} alt={item.name} style={{ width:72, height:72, objectFit:'cover', borderRadius:8 }} />
                  <div>
                    <Typography fontWeight={600}>{item.name}</Typography>
                    <Typography variant="body2" color="text.secondary">₹{item.price.toFixed(2)}</Typography>
                  </div>
                </Box>
                <TextField
                  type="number" size="small" value={item.qty}
                  onChange={e => update(item.id, Math.max(1, Number(e.target.value)))}
                  inputProps={{ min: 1, style: { width: 70 } }}
                />
                <Typography>₹{(item.price * item.qty).toFixed(2)}</Typography>
                <IconButton onClick={() => remove(item.id)}><DeleteIcon /></IconButton>
              </>
            ))}
          </div>
          <Box sx={{ display:'flex', justifyContent:'space-between', alignItems:'center', mt: 2 }}>
            <AppButton variant="outlined" onClick={clear}>Clear Cart</AppButton>
            <Typography variant="h5">Total: ₹{total.toFixed(2)}</Typography>
          </Box>
          <Box sx={{ textAlign:'right', mt: 2 }}>
            <AppButton component={Link} to="/checkout">Proceed to Checkout</AppButton>
          </Box>
        </>
      )}
    </Box>
  )
}
