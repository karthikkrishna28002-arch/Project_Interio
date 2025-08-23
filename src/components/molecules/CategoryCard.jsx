import AppCard from './AppCard.jsx'
import { Link } from 'react-router-dom'
import AppButton from '../atoms/AppButton.jsx'

export default function CategoryCard({ category }) {
  return (
    <AppCard
      image={category.image}
      title={category.name}
      actions={<AppButton component={Link} to={`/shop?category=${category.id}`} variant="outlined">Explore</AppButton>}
    />
  )
}
