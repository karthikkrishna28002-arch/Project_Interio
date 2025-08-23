import { Outlet, useLocation } from 'react-router-dom'
import { useMemo } from 'react'
import NavBar from '../organisms/NavBar.jsx'
import Footer from '../organisms/Footer.jsx'

export default function Layout() {
  // derive cart count from localStorage on route change (simple approach for demo)
  const location = useLocation()
  const cartCount = useMemo(() => {
    try {
      const items = JSON.parse(localStorage.getItem('mui-ecom-cart')) || []
      return items.reduce((n, i) => n + (i.qty || 0), 0)
    } catch {
      return 0
    }
  }, [location])
  return (
    <>
      <NavBar cartCount={cartCount} />
      <Outlet />
      <Footer />
    </>
  )
}
