import { Card, CardMedia, CardContent, Typography, CardActions } from '@mui/material'

export default function AppCard({ image, title, subtitle, actions, children }) {
  return (
    <Card className="card-shadow">
      {image && <CardMedia component="img" height="180" image={image} alt={title} />}
      <CardContent>
        <Typography variant="h6">{title}</Typography>
        {subtitle && <Typography variant="body2" color="text.secondary">{subtitle}</Typography>}
        {children}
      </CardContent>
      {actions && <CardActions>{actions}</CardActions>}
    </Card>
  )
}
