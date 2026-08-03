import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { CartProvider } from './context/CartContext'
import Splash from './components/Splash'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StorySection from './components/StorySection'
import GallerySection from './components/GallerySection'
import ProcessSection from './components/ProcessSection'
import LandscapeBanner from './components/LandscapeBanner'
import EventsSection from './components/EventsSection'
import ShopSection from './components/ShopSection'
import InstallSection from './components/InstallSection'
import ContactFooter from './components/ContactFooter'
import CartDrawer from './components/CartDrawer'
import CartBar from './components/CartBar'
import InstallToast from './components/InstallToast'
import MenuPage from './pages/MenuPage'

function HomeApp() {
  const [showSplash, setShowSplash] = useState(true)
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <CartProvider>
      <AnimatePresence>{showSplash && <Splash onFinish={() => setShowSplash(false)} />}</AnimatePresence>
      <Navbar onCartClick={() => setCartOpen(true)} />
      <main>
        <Hero />
        <ShopSection />
        <StorySection />
        <GallerySection />
        <ProcessSection />
        <LandscapeBanner />
        <EventsSection />
        <InstallSection />
      </main>
      <ContactFooter />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      {!cartOpen && <CartBar onOpen={() => setCartOpen(true)} />}
      {!showSplash && <InstallToast />}
    </CartProvider>
  )
}

export default function App() {
  // El sitio es de una sola página con enlaces ancla + un /menu de solo
  // lectura -- no hace falta un router, ese enlace siempre navega con <a
  // href> (recarga completa), así que basta con leer el pathname una vez.
  const isMenuRoute = window.location.pathname.replace(/\/$/, '') === '/menu'
  return isMenuRoute ? <MenuPage /> : <HomeApp />
}
