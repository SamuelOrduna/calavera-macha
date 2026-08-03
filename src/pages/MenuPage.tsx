import { Flame, MessageCircle, ArrowLeft } from 'lucide-react'
import emblem from '../assets/brand/emblem.png'
import InstagramGlyph from '../components/icons/InstagramGlyph'
import FacebookGlyph from '../components/icons/FacebookGlyph'
import { products } from '../data/products'
import { categories } from '../data/categories'
import { waLink, INSTAGRAM_URL, INSTAGRAM_HANDLE, FACEBOOK_URL, FACEBOOK_HANDLE } from '../data/content'

export default function MenuPage() {
  return (
    <div className="min-h-svh bg-char-950 text-cream-50">
      <div className="mx-auto max-w-2xl px-6 py-10 sm:py-16">
        <a
          href="/"
          className="inline-flex items-center gap-1.5 font-eyebrow text-xs text-cream-200/70 transition hover:text-ember-500"
        >
          <ArrowLeft size={14} />
          Volver al sitio
        </a>

        <div className="mt-8 flex flex-col items-center text-center">
          <img src={emblem} alt="Calavera Macha" className="w-24 sm:w-28" />
          <p className="mt-4 font-eyebrow text-xs text-ember-500">Salsas Artesanales Macha</p>
          <h1 className="mt-2 text-4xl text-cream-50 sm:text-5xl">Menú</h1>
          <p className="mt-3 max-w-sm font-body text-sm text-cream-200/80">
            Todos los sabores y presentaciones. Pedidos directo por WhatsApp — sin cuentas, sin vueltas.
          </p>
        </div>

        <div className="mt-12 space-y-12">
          {categories.map((category) => {
            const items = products.filter((p) => p.category === category.id)
            if (items.length === 0) return null
            return (
              <section key={category.id}>
                <div className="flex items-center gap-3">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-12 w-12 shrink-0 rounded-xl object-cover"
                  />
                  <div>
                    <h2 className="text-xl text-cream-50">{category.name}</h2>
                    <p className="font-body text-xs text-cream-200/60">{category.blurb}</p>
                  </div>
                </div>

                <div className="mt-5 divide-y divide-cream-100/10 rounded-2xl bg-cacao-900">
                  {items.map((product) => (
                    <div key={product.id} className="p-4 sm:p-5">
                      <div className="flex items-center gap-2">
                        <h3 className="font-body text-base font-semibold text-cream-50">{product.name}</h3>
                        {product.spicy && <Flame size={14} className="text-chile-500" />}
                      </div>
                      <p className="mt-1 font-body text-xs text-cream-200/70">{product.tagline}</p>
                      <dl className="mt-3 space-y-1.5">
                        {product.presentations.map((pres) => (
                          <div key={pres.id} className="flex items-center justify-between gap-3">
                            <dt className="font-body text-sm text-cream-100/85">{pres.label}</dt>
                            <dd className="font-mono text-sm text-ember-500">
                              ${pres.price.toLocaleString('es-MX')}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </section>
            )
          })}
        </div>

        <div className="mt-16 flex flex-col items-center gap-5 border-t border-cream-100/10 pt-10 text-center">
          <a
            href={waLink('¡Hola Calavera Macha! Vi el menú y quiero hacer un pedido 🌶️💀')}
            target="_blank"
            rel="noopener"
            className="ember-glow flex items-center justify-center gap-2 rounded-full bg-ember-500 px-7 py-3.5 font-eyebrow text-sm text-cacao-900 transition hover:bg-ember-300"
          >
            <MessageCircle size={16} strokeWidth={2.5} />
            Pedir por WhatsApp
          </a>
          <p className="font-mono text-xs text-cream-200/50">55 2538 4870</p>

          <div className="flex items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-1.5 font-eyebrow text-xs text-cream-200/80 transition hover:text-ember-500"
            >
              <InstagramGlyph size={15} />
              {INSTAGRAM_HANDLE}
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-1.5 font-eyebrow text-xs text-cream-200/80 transition hover:text-ember-500"
            >
              <FacebookGlyph size={15} />
              {FACEBOOK_HANDLE}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
