import { useEffect, useState } from 'react'
import { Menu, X, ShoppingBag, Sun, Moon } from 'lucide-react'
import emblem from '../assets/brand/emblem.png'
import { nav } from '../data/content'
import { useCart } from '../context/CartContext'
import { useTheme } from '../hooks/useTheme'
import EmberSweep from './EmberSweep'

export default function Navbar({ onCartClick }: { onCartClick: () => void }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { totalCount } = useCart()
  const { theme, toggle } = useTheme()

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const CartButton = ({ className = '', hideLabel = false }: { className?: string; hideLabel?: boolean }) => (
    <button
      onClick={onCartClick}
      aria-label="Ver pedido"
      className={`relative flex items-center gap-2 overflow-hidden rounded-full bg-ember-500 px-4 py-2 font-eyebrow text-xs text-cacao-900 transition hover:bg-ember-300 ${className}`}
    >
      {totalCount > 0 && <EmberSweep triggerKey={totalCount} />}
      <ShoppingBag size={14} strokeWidth={2.5} />
      <span className={hideLabel ? 'hidden' : ''}>Pedido</span>
      {totalCount > 0 && (
        <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-cacao-900 px-1 font-mono text-[0.6rem] text-ember-500">
          {totalCount}
        </span>
      )}
    </button>
  )

  const ThemeButton = ({ className = '' }: { className?: string }) => (
    <button
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      className={`flex h-9 w-9 items-center justify-center rounded-full border border-cream-100/25 text-cream-100 transition hover:border-ember-500 hover:text-ember-500 light:border-cacao-900/15 light:text-cacao-900 light:hover:border-chile-600 light:hover:text-chile-600 ${className}`}
    >
      {theme === 'dark' ? <Sun size={15} strokeWidth={2.25} /> : <Moon size={15} strokeWidth={2.25} />}
    </button>
  )

  return (
    <header
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-cacao-900/95 shadow-lg backdrop-blur light:bg-cream-50/95' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#inicio" className="flex min-w-0 shrink items-center gap-1.5 sm:shrink-0 sm:gap-2.5">
          <img src={emblem} alt="Calavera Macha" className="h-8 w-auto shrink-0 sm:h-11" />
          {/* El wordmark en cursiva es ancho -- en mobile compite por espacio
              con tema/carrito/hamburguesa. En vez de ocultarlo se achica
              bastante (queda chico pero legible) y se libera espacio extra
              quitando el texto "Pedido" del botón compacto, para que nunca
              se recorte el ícono de menú por el overflow-x:clip global. */}
          <span className="truncate font-script text-base leading-none text-cream-50 light:text-cacao-900 sm:text-2xl">
            Calavera Macha
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) =>
            item.highlight ? (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-ember-500 px-4 py-1.5 font-eyebrow text-xs text-ember-500 transition hover:bg-ember-500 hover:text-cacao-900 light:border-chile-600 light:text-chile-600 light:hover:bg-chile-600 light:hover:text-cream-50"
              >
                {item.label}
              </a>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="font-eyebrow text-xs text-cream-100/90 transition hover:text-ember-500 light:text-cacao-900/80 light:hover:text-chile-600"
              >
                {item.label}
              </a>
            ),
          )}
          <ThemeButton />
          <CartButton />
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 md:hidden">
          <ThemeButton className="shrink-0" />
          <CartButton className="shrink-0 px-2.5 py-1.5" hideLabel />
          <button
            className="shrink-0 text-cream-50 light:text-cacao-900"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-cream-100/10 bg-cacao-900 px-6 py-4 light:border-cacao-900/10 light:bg-cream-50 md:hidden">
          <div className="flex flex-col gap-4">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={
                  item.highlight
                    ? 'font-eyebrow text-sm text-ember-500 light:text-chile-600'
                    : 'font-eyebrow text-sm text-cream-100/90 light:text-cacao-900/80'
                }
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
