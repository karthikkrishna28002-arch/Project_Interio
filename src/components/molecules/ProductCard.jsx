import { Rating, Typography } from '@mui/material'
import AppCard from './AppCard.jsx'
import AppButton from '../atoms/AppButton.jsx'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function ProductCard({ product, onAdd }) {
  const navigate = useNavigate()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    onAdd(product)
    setAdded(true)
  }

  return (
    <AppCard
      image={product.image}   
      title={
        <Link
          to={`/product/${product.id}`}
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          {product.name}
        </Link>
      }
      subtitle={`₹${product.price.toFixed(2)}`}
      actions={
        !added ? (
          <AppButton onClick={handleAdd}>Add to Cart</AppButton>
        ) : (
          <AppButton color="secondary" onClick={() => navigate('/cart')}>
            Go to Cart
          </AppButton>
        )
      }
    >
      <Typography variant="body2" sx={{ mt: 1 }}>
        {product.description}
      </Typography>
      <Rating value={product.rating} readOnly size="small" sx={{ mt: 1 }} />
    </AppCard>
  )
}
