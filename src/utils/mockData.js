export const categories = [
  { id: 'furniture', name: 'Furniture', image: 'https://picsum.photos/seed/furniture/600/400' },
  { id: 'lighting', name: 'Lighting', image: 'https://picsum.photos/seed/lighting/600/400' },
  { id: 'decor', name: 'Decor', image: 'https://picsum.photos/seed/decor/600/400' }
]

export const products = Array.from({ length: 12 }).map((_, i) => ({
  id: String(i + 1),
  name: `Modern Chair ${i + 1}`,
  price: 99 + i * 10,
  rating: (i % 5) + 1,
  image: `https://picsum.photos/seed/prod${i+1}/800/600`,
  category: ['furniture','lighting','decor'][i % 3],
  description: 'A stylish, comfortable piece that suits any interior.'
}))
