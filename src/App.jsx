import { Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Shop from './pages/Shop.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
// import OrderConfirmation from './hooks/orderConfirmation.js'
import useCart from './hooks/useCart.js'
import './styles/global.scss'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
export default function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
          <Route path='/useCart' element={<useCart />} />
          <Route path='/Login' element={<Login/>} />
          <Route path="/register" element={<Register />} />
          {/* <Route path="/order-confirmation" element={<OrderConfirmation />} /> */}
        </Route>
      </Routes>
      <ToastContainer position="bottom-right" />
    </>
  )
}
