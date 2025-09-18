import { Box, Typography } from '@mui/material'

export default function About() {
  return (
    <Box className="container" sx={{ py: 3, maxWidth: 800 }}>
      <Typography variant="h1">About Interio</Typography>
      <Typography sx={{ mt: 2 }}>
       Welcome to our Interior Design E-Commerce Platform, your one-stop destination for creating stylish, functional, and affordable living spaces. This project is designed to combine the convenience of online shopping with the inspiration of professional interior design.

🌟 What We Offer

Curated Furniture Collections – From minimalist sofas to luxury dining sets, our catalog offers products that fit every style and budget.

Decor Essentials – Rugs, lamps, curtains, and wall art to elevate the mood of your interiors.

Smart Shopping Experience – Add items to your cart, view details, and checkout seamlessly with a modern interface.

🎨 Why Interiors Matter

A well-designed space isn’t just about looks – it’s about comfort, creativity, and identity. The right interiors can:

Improve productivity in workspaces

Promote relaxation in homes

Reflect your personality and lifestyle

💻 About the Platform

This platform is built using React + Material UI to provide a clean and responsive experience.

Product Cards allow users to explore items with ratings and descriptions.

Cart & Checkout System ensures a smooth buying journey.

LocalStorage Support keeps your cart safe even after refreshing the page.

🌿 Vision

Our vision is to make interior design accessible to everyone, blending technology with creativity so that you can design your dream home without hassle.

- Karthik Krishna
      </Typography>
    </Box>
  )
}
