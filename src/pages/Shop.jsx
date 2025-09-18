import { useState, useMemo } from 'react'
import {
  Box,
  Grid,
  Typography,
  TextField,
  InputAdornment,
  Button,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Rating,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import FilterAltIcon from '@mui/icons-material/FilterAlt'
import products from '../utils/mockData.js'
import ProductCard from '../components/molecules/ProductCard.jsx'
import useCart from '../hooks/useCart.js'

export default function Shop() {
  const { add } = useCart()

  // States
  const [query, setQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(9)
  const [category, setCategory] = useState('all')
  const [priceRange, setPriceRange] = useState([0, 40000])
  const [rating, setRating] = useState(0)
  const [sortBy, setSortBy] = useState('default')

  // Categories for filter
  const categories = ['all', 'chairs', 'lamps', 'tables', 'others']

  // Filter logic
  const filtered = useMemo(() => {
    let result = products
      .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
      .filter((p) => (category === 'all' ? true : p.category === category))
      .filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])
      .filter((p) => (rating === 0 ? true : p.rating >= rating))

    if (sortBy === 'low-high') result = [...result].sort((a, b) => a.price - b.price)
    if (sortBy === 'high-low') result = [...result].sort((a, b) => b.price - a.price)
    if (sortBy === 'popular') result = [...result].sort((a, b) => b.rating - a.rating)

    return result
  }, [query, category, priceRange, rating, sortBy])

  // Load More handler
  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 6, filtered.length))
  }

  return (
    <Box sx={{ py: 6, px: { xs: 2, md: 6 } }}>
      <Typography
        variant="h4"
        sx={{ textAlign: 'center', fontWeight: 'bold', mb: 4 }}
      >
        Shop All Products
      </Typography>

      <Grid container spacing={4}>
        {/* Sidebar Filters */}
        <Grid item xs={12} md={3}>
          <Paper
            sx={{
              p: 2,
              borderRadius: 3,
              boxShadow: 3,
              position: 'sticky',
              top: 100, // stick below navbar
            }}
          >
            <Typography variant="h6" sx={{ mb: 2 }}>
              Categories
            </Typography>
            <List>
              {categories.map((cat) => (
                <ListItem key={cat} disablePadding>
                  <ListItemButton
                    selected={category === cat}
                    onClick={() => setCategory(cat)}
                  >
                    <ListItemText
                      primary={cat.charAt(0).toUpperCase() + cat.slice(1)}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>

            <Divider sx={{ my: 2 }} />

            <Typography variant="h6" sx={{ mb: 2 }}>
              Price Range
            </Typography>
            <Slider
              value={priceRange}
              onChange={(e, newVal) => setPriceRange(newVal)}
              valueLabelDisplay="auto"
              min={0}
              max={40000}
              step={1000}
            />

            <Divider sx={{ my: 2 }} />

            <Typography variant="h6" sx={{ mb: 2 }}>
              Minimum Rating
            </Typography>
            <Rating
              value={rating}
              onChange={(e, newVal) => setRating(newVal)}
              sx={{ mb: 2 }}
            />

            <Divider sx={{ my: 2 }} />

            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Sort By</InputLabel>
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                label="Sort By"
              >
                <MenuItem value="default">Default</MenuItem>
                <MenuItem value="low-high">Price: Low to High</MenuItem>
                <MenuItem value="high-low">Price: High to Low</MenuItem>
                <MenuItem value="popular">Most Popular</MenuItem>
              </Select>
            </FormControl>

            <Button
              variant="contained"
              startIcon={<FilterAltIcon />}
              sx={{ textTransform: 'none', mt: 1 }}
              onClick={() => {
                setCategory('all')
                setPriceRange([0, 40000])
                setRating(0)
                setSortBy('default')
              }}
            >
              Clear Filters
            </Button>
          </Paper>
        </Grid>

        {/* Main Product Grid */}
        <Grid item xs={12} md={9}>
          {/* Search Bar */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
            <TextField
              placeholder="Search products..."
              variant="outlined"
              size="small"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              sx={{
                width: { xs: '100%', md: '60%' },
                bgcolor: 'white',
                borderRadius: 3,
                boxShadow: 2,
              }}
            />
          </Box>

          {/* Products */}
          <Grid container spacing={3}>
            {filtered.slice(0, visibleCount).map((product) => (
              <Grid item xs={12} sm={6} md={4} key={product.id}>
                <ProductCard product={product} onAdd={add} />
              </Grid>
            ))}
          </Grid>

          {/* Load More Button */}
          {visibleCount < filtered.length && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleLoadMore}
              >
                Load More
              </Button>
            </Box>
          )}
        </Grid>
      </Grid>
    </Box>
  )
}
