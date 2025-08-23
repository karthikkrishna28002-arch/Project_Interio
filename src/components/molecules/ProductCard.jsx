import { Rating, Typography } from '@mui/material'
import AppCard from './AppCard.jsx'
import AppButton from '../atoms/AppButton.jsx'
import { Link } from 'react-router-dom'

export default function ProductCard({ product, onAdd }) {
  return (
    <AppCard
      image={product.image}
      title={<Link to={`/product/${product.id}`} style={{ textDecoration:'none', color:'inherit' }}>{product.name}</Link>}
      subtitle={`₹${product.price.toFixed(2)}`}
      actions={<AppButton onClick={() => onAdd(product)}>Add to Cart</AppButton>}
    >
      <Typography variant="body2" sx={{ mt: 1 }}>
        {product.description}
      </Typography>
      <Rating value={product.rating} readOnly size="small" sx={{ mt: 1 }} />
    </AppCard>
  )
}
