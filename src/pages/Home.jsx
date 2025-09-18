import Hero from '../components/organisms/Hero.jsx'
import ProductCard from '../components/molecules/ProductCard.jsx'
import products from '../utils/mockData.js'
import { Box, Typography, Grid } from '@mui/material'
import useCart from '../hooks/useCart.js'

export default function Home() {
  const { add } = useCart()

  return (
    <Box>
      {/* Hero Section */}
      <Hero />

      {/* Trending Products Section */}
      <Box sx={{ py: 6, px: { xs: 2, md: 6 } }}>
        <Typography
          variant="h4"
          sx={{ textAlign: 'center', fontWeight: 'bold', mb: 4 }}
        >
          Trending Products
        </Typography>
        <Grid container spacing={3}>
          {products.slice(0, 6).map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <ProductCard product={product} onAdd={add} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  )
}
