import { Card, CardContent, Typography, CardActions, CardMedia } from '@mui/material'

export default function AppCard({ image, title, subtitle, actions, children }) {
  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
      {image && (
        <CardMedia
          component="img"
          src={image}
          alt={title}
          sx={{
            height: 200,
            width: 600,
            objectFit: '', // 👈 fix zoom issue here
            bgcolor: '#f5f5f5',
            p: 2,
          }}
        />
      )}
      <CardContent>
        <Typography variant="h6">{title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
        {children}
      </CardContent>
      {actions && <CardActions>{actions}</CardActions>}
    </Card>
  )
}
