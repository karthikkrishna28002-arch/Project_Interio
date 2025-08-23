import { Box, Typography } from '@mui/material'
import Hero from '../components/organisms/Hero.jsx'
import CategoryCard from '../components/molecules/CategoryCard.jsx'
import ProductCard from '../components/molecules/ProductCard.jsx'
import { categories, products } from '../utils/mockData.js'
import useCart from '../hooks/useCart.js'
import { toast } from 'react-toastify'

export default function Home() {
  const { add } = useCart()
  const onAdd = (p) => { add(p); toast.success('Added to cart') }

  return (
    <Box className="container" sx={{ py: 3 }}>
      <Hero />
      <Typography variant="h2" sx={{ mb: 2 }}>Browse Categories</Typography>
      

      <Typography variant="h2" sx={{ mt: 6, mb: 2 }}>Trending Products</Typography>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        {products.slice(0,8).map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}
      </div>
    </Box>
  )
}
