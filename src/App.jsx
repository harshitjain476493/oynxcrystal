import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { LazyMotion, MotionConfig, domMax } from 'framer-motion'
import { ToastProvider } from './context/ToastContext'
import { UIProvider } from './context/UIContext'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import Layout from './components/layout/Layout'
import Loader from './components/Loader'
import Home from './pages/Home'

const Shop = lazy(() => import('./pages/Shop'))
const ProductDetails = lazy(() => import('./pages/ProductDetails'))
const Cart = lazy(() => import('./pages/Cart'))
const Checkout = lazy(() => import('./pages/Checkout'))
const OrderSent = lazy(() => import('./pages/OrderSent'))
const Wishlist = lazy(() => import('./pages/Wishlist'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const FAQ = lazy(() => import('./pages/FAQ'))
const ShippingReturns = lazy(() => import('./pages/ShippingReturns'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const Terms = lazy(() => import('./pages/Terms'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <LazyMotion features={domMax} strict>
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <UIProvider>
          <WishlistProvider>
            <CartProvider>
              <Routes>
                <Route element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="shop" element={<Lazy><Shop /></Lazy>} />
                  <Route path="collections/:category" element={<Lazy><Shop /></Lazy>} />
                  <Route path="product/:slug" element={<Lazy><ProductDetails /></Lazy>} />
                  <Route path="cart" element={<Lazy><Cart /></Lazy>} />
                  <Route path="checkout" element={<Lazy><Checkout /></Lazy>} />
                  <Route path="order-sent" element={<Lazy><OrderSent /></Lazy>} />
                  <Route path="wishlist" element={<Lazy><Wishlist /></Lazy>} />
                  <Route path="about" element={<Lazy><About /></Lazy>} />
                  <Route path="contact" element={<Lazy><Contact /></Lazy>} />
                  <Route path="faq" element={<Lazy><FAQ /></Lazy>} />
                  <Route path="shipping-returns" element={<Lazy><ShippingReturns /></Lazy>} />
                  <Route path="privacy-policy" element={<Lazy><PrivacyPolicy /></Lazy>} />
                  <Route path="terms" element={<Lazy><Terms /></Lazy>} />
                  <Route path="*" element={<Lazy><NotFound /></Lazy>} />
                </Route>
              </Routes>
            </CartProvider>
          </WishlistProvider>
        </UIProvider>
      </ToastProvider>
    </MotionConfig>
    </LazyMotion>
  )
}

function Lazy({ children }) {
  return <Suspense fallback={<Loader />}>{children}</Suspense>
}
