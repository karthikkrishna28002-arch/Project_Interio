import { Box, Typography, ToggleButton, ToggleButtonGroup, TextField, MenuItem } from '@mui/material'
import { useMemo, useState } from 'react'
import ProductCard from '../components/molecules/ProductCard.jsx'
import { products, categories } from '../utils/mockData.js'
import useCart from '../hooks/useCart.js'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'

export default function Shop() {
  const { add } = useCart()
  const onAdd = (p) => { add(p); toast.success('Added to cart') }
  const [params, setParams] = useSearchParams()
  const initialCategory = params.get('category') || 'all'

  const [category, setCategory] = useState(initialCategory)
  const [sort, setSort] = useState('popular')
  const [q, setQ] = useState('')

  const filtered = useMemo(() => {
    let list = [...products]
    if (category !== 'all') list = list.filter(p => p.category === category)
    if (q) list = list.filter(p => p.name.toLowerCase().includes(q.toLowerCase()))
    if (sort === 'priceAsc') list.sort((a,b) => a.price - b.price)
    if (sort === 'priceDesc') list.sort((a,b) => b.price - a.price)
    return list
  }, [category, sort, q])

  const handleCategory = (_, val) => { if (val) { setCategory(val); setParams({ category: val }) } }

  return (
    <Box className="container" sx={{ py: 3 }}>
      <Typography variant="h1">Shop</Typography>

      <Box sx={{ display:'flex', gap:2, flexWrap:'wrap', alignItems:'center', my: 2 }}>
        <ToggleButtonGroup value={category} exclusive onChange={handleCategory} size="small">
          <ToggleButton value="all">All</ToggleButton>
          {categories.map(c => <ToggleButton key={c.id} value={c.id}>{c.name}</ToggleButton>)}
        </ToggleButtonGroup>
        <TextField
          placeholder="Search products..."
          size="small"
          value={q}
          onChange={e=>setQ(e.target.value)}
        />
        <TextField
          select size="small" value={sort} onChange={e=>setSort(e.target.value)} label="Sort By"
        >
          <MenuItem value="popular">Popular</MenuItem>
          <MenuItem value="priceAsc">Price: Low to High</MenuItem>
          <MenuItem value="priceDesc">Price: High to Low</MenuItem>
        </TextField>
      </Box>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        {filtered.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}
      </div>
    </Box>
  )
}
