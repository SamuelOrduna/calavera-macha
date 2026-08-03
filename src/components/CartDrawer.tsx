import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { buildOrderLink } from '../lib/cartWhatsapp'
import EmberSweep from './EmberSweep'

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lines, totalPrice, increment, decrement, remove, clear } = useCart()

  // El scroll real corre sobre <html>, no sobre <body> -- hay que bloquear
  // ambos o el fondo se sigue moviendo detrás del panel en mobile.
  useEffect(() => {
    if (!open) return
    const html = document.documentElement
    const body = document.body
    const prevHtml = html.style.overflow
    const prevBody = body.style.overflow
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    return () => {
      html.style.overflow = prevHtml
      body.style.overflow = prevBody
    }
  }, [open])

  // El botón/gesto de "atrás" del celular no cerraba el carrito -- al no
  // haber una entrada de historial propia, "atrás" salía del sitio en vez
  // de cerrar el panel. Empujamos una entrada al abrir y escuchamos
  // popstate para que atrás cierre el carrito como cualquier modal nativo.
  useEffect(() => {
    if (!open) return
    window.history.pushState({ calaveraCart: true }, '')
    const onPopState = () => onClose()
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  function requestClose() {
    if (window.history.state?.calaveraCart) {
      window.history.back()
    } else {
      onClose()
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={requestClose}
            className="fixed inset-0 z-40 bg-char-950/70 backdrop-blur-sm light:bg-cacao-900/20"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="glass-strong fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain p-6 text-cream-50 light:text-cacao-900 sm:inset-y-0 sm:left-auto sm:right-0 sm:w-full sm:max-w-sm sm:rounded-l-3xl"
            style={{ paddingTop: 'calc(1.5rem + env(safe-area-inset-top))' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl text-cream-50 light:text-cacao-900">Tu pedido</h3>
              <button
                onClick={requestClose}
                aria-label="Cerrar pedido"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/15 text-cream-100/80 transition hover:bg-cream-100/10 hover:text-cream-50 light:border-cacao-900/10 light:text-cacao-900/60 light:hover:bg-cacao-900/5 light:hover:text-cacao-900"
              >
                <X size={22} strokeWidth={1.75} />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="mt-10 flex flex-1 flex-col items-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream-50/8 text-ember-500 light:bg-cacao-900/6 light:text-chile-600">
                  <ShoppingBag size={22} strokeWidth={1.75} />
                </span>
                <p className="mt-4 font-body text-sm text-cream-200/70 light:text-cacao-900/60">
                  Todavía no agregaste nada. Elige tus sabores y arma tu pedido.
                </p>
                <a
                  href="#sabores"
                  onClick={requestClose}
                  className="mt-5 flex items-center gap-2 rounded-full bg-ember-500 px-5 py-2.5 font-eyebrow text-xs text-cacao-900 transition hover:bg-ember-300"
                >
                  Ver sabores
                  <ArrowRight size={14} strokeWidth={2.5} />
                </a>
              </div>
            ) : (
              <div className="mt-6 flex-1 space-y-3">
                {lines.map((line) => (
                  <div key={line.key} className="glass rounded-2xl p-3">
                    <div className="flex items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-eyebrow text-xs text-cream-50 light:text-cacao-900">
                          {line.productName}
                        </p>
                        <p className="mt-0.5 font-body text-[0.7rem] text-cream-200/70 light:text-cacao-900/60">
                          {line.presentationLabel}
                        </p>
                        <p className="mt-1 font-mono text-sm text-ember-500 light:text-chile-600">
                          ${(line.price * line.qty).toLocaleString('es-MX')}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 rounded-full bg-cream-50/10 px-1 py-1 light:bg-cacao-900/8">
                        <button
                          onClick={() => decrement(line.key)}
                          aria-label="Quitar uno"
                          className="flex h-6 w-6 items-center justify-center rounded-full text-cream-100 hover:bg-cream-50/15 light:text-cacao-900 light:hover:bg-cacao-900/10"
                        >
                          <Minus size={12} strokeWidth={2.5} />
                        </button>
                        <span className="w-4 text-center font-mono text-xs">{line.qty}</span>
                        <button
                          onClick={() => increment(line.key)}
                          aria-label="Agregar uno"
                          className="flex h-6 w-6 items-center justify-center rounded-full text-cream-100 hover:bg-cream-50/15 light:text-cacao-900 light:hover:bg-cacao-900/10"
                        >
                          <Plus size={12} strokeWidth={2.5} />
                        </button>
                      </div>
                      <button
                        onClick={() => remove(line.key)}
                        aria-label="Quitar del pedido"
                        className="text-cream-100/35 hover:text-chile-500 light:text-cacao-900/30 light:hover:text-chile-600"
                      >
                        <Trash2 size={16} strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 border-t border-cream-100/10 pt-4 light:border-cacao-900/10">
              <div className="flex items-center justify-between">
                <span className="font-eyebrow text-xs text-cream-200/60 light:text-cacao-900/50">Total</span>
                <span className="font-mono text-xl text-ember-500 light:text-chile-600">
                  ${totalPrice.toLocaleString('es-MX')}
                </span>
              </div>

              <a
                href={lines.length > 0 ? buildOrderLink(lines) : undefined}
                target="_blank"
                rel="noopener"
                aria-disabled={lines.length === 0}
                className="ember-glow glass-shine relative mt-4 flex items-center justify-center gap-2 overflow-hidden rounded-full bg-ember-500 px-4 py-3.5 font-eyebrow text-sm text-cacao-900 transition hover:scale-[1.02] hover:bg-ember-300 aria-disabled:pointer-events-none aria-disabled:opacity-40"
              >
                {lines.length > 0 && <EmberSweep triggerKey={lines.length} />}
                <MessageCircle size={16} strokeWidth={2.5} />
                Pedir por WhatsApp
              </a>

              {lines.length > 0 && (
                <button
                  onClick={clear}
                  className="mt-3 flex w-full items-center justify-center gap-1.5 text-center font-eyebrow text-xs text-cream-100/70 transition hover:text-chile-500 light:text-cacao-900/60 light:hover:text-chile-600"
                >
                  <Trash2 size={12} strokeWidth={2} />
                  Vaciar pedido
                </button>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
