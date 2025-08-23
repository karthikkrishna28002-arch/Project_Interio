import { Box, Typography, Rating } from '@mui/material'
import { useParams } from 'react-router-dom'
import { products } from '../utils/mockData.js'
import AppButton from '../components/atoms/AppButton.jsx'
import useCart from '../hooks/useCart.js'
import { toast } from 'react-toastify'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find(p => p.id === id)
  const { add } = useCart()
  if (!product) return <Box className="container" sx={{ py: 3 }}><Typography>Product not found.</Typography></Box>
  return (
    <Box className="container" sx={{ py: 3, display:'grid', gap:3, gridTemplateColumns:{ xs:'1fr', md:'1fr 1fr' } }}>
      <Box>
        <Box component="img" src={product.image} alt={product.name} sx={{ width:'100%', borderRadius: 3 }} />
      </Box>
      <Box>
        <Typography variant="h3">{product.name}</Typography>
        <Rating value={product.rating} readOnly sx={{ my: 1 }} />
        <Typography variant="h4" sx={{ my: 1 }}>₹{product.price.toFixed(2)}</Typography>
        <Typography sx={{ mb: 2 }}>{product.description.repeat(2)}</Typography>
        <AppButton onClick={() => { add(product); toast.success('Added to cart') }}>Add to Cart</AppButton>
      </Box>
    </Box>
  )
}
