// =============================================
// App.jsx — Root Component
// The "entry" of the whole app.
// - Wraps app in AuthProvider and CartProvider
// - Defines all 7 page routes
// - Applies ProtectedRoute where needed
// =============================================

import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Context Providers
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'

// Route Guard
import ProtectedRoute from './components/ProtectedRoute'

// Pages
import Home from './pages/Home'
import Signin from './pages/Signin'
import Signup from './pages/Signup'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Admin from './pages/Admin'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import ShippingPolicy from './pages/ShippingPolicy'
import GoogleCallback from './pages/GoogleCallback'
import Orders from './pages/Orders'
import OrderTracking from './pages/OrderTracking'
import WhatsAppButton from './components/WhatsAppButton'
import Tasks from './pages/Tasks'

function App() {
  return (
    // AuthProvider must wrap CartProvider and everything else
    // because CartProvider might need user info in the future
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>

            {/* ---- Public Routes (anyone can visit) ---- */}
            <Route path="/" element={<Home />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/shipping" element={<ShippingPolicy />} />
            <Route path="/google-callback" element={<GoogleCallback />} />
            <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
            <Route path="/track/:id" element={<ProtectedRoute><OrderTracking /></ProtectedRoute>} />
            <Route path="/tasks" element={<ProtectedRoute><Tasks /></ProtectedRoute>} />

            {/* ---- Protected Routes (must be logged in) ---- */}
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              }
            />
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              }
            />

            {/* ---- Admin Only Route ---- */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute adminOnly={true}>
                  <Admin />
                </ProtectedRoute>
              }
            />

          </Routes>
          <WhatsAppButton />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  )
}

export default App