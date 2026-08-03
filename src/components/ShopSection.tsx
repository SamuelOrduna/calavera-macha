import { motion } from 'framer-motion'
import { Plus, Check, Minus, Flame } from 'lucide-react'
import { useState } from 'react'
import emblem from '../assets/brand/emblem.png'
import { patternZigzag } from '../assets/patterns'
import PatternDivider from './PatternDivider'
import { products, type Product, type Presentation } from '../data/products'
import { categories } from '../data/categories'
import { useCart } from '../context/CartContext'
import { shop } from '../data/content'
import EmberSweep from './EmberSweep'

function PresentationRow({ product, presentation }: { product: Product; presentation: Presentation }) {
  const { add, increment, decrement, qtyFor, lineKey } = useCart()
  const key = lineKey(product.id, presentation.id)
  const qty = qtyFor(key)
  const [justAdded, setJustAdded] = useState(false)

  function handleAdd() {
    add(product, presentation)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1400)
  }

  return (
    <div className="flex items-center justify-between gap-3 border-t border-cream-100/10 py-2.5 first:border-t-0 light:border-cacao-900/10">
      <div className="min-w-0">
        <p className="truncate font-body text-sm text-cream-100 light:text-cacao-900/85">{presentation.label}</p>
        <p className="font-mono text-sm text-ember-500 light:text-chile-600">
          ${presentation.price.toLocaleString('es-MX')}
        </p>
      </div>

      {qty === 0 ? (
        <button
          onClick={handleAdd}
          className={`relative flex shrink-0 items-center gap-1.5 overflow-hidden rounded-full border px-3.5 py-2 font-eyebrow text-[0.65rem] transition ${
            justAdded
              ? 'border-ember-500 bg-cacao-900 text-ember-500 light:bg-cream-50 light:text-chile-600'
              : 'border-transparent bg-ember-500 text-cacao-900 hover:bg-ember-300'
          }`}
        >
          {justAdded && <EmberSweep triggerKey={`${key}-added`} />}
          {justAdded ? (
            <>
              <Check size={13} strokeWidth={2.5} />
              Listo
            </>
          ) : (
            <>
              <Plus size={13} strokeWidth={2.5} />
              Agregar
            </>
          )}
        </button>
      ) : (
        <div className="flex shrink-0 items-center gap-2 rounded-full bg-cream-50/10 px-1.5 py-1.5 light:bg-cacao-900/8">
          <button
            onClick={() => decrement(key)}
            aria-label="Quitar uno"
            className="flex h-6 w-6 items-center justify-center rounded-full text-cream-100 hover:bg-cream-50/15 light:text-cacao-900 light:hover:bg-cacao-900/10"
          >
            <Minus size={12} strokeWidth={2.5} />
          </button>
          <span className="w-4 text-center font-mono text-xs text-cream-50 light:text-cacao-900">{qty}</span>
          <button
            onClick={() => increment(key)}
            aria-label="Agregar uno"
            className="flex h-6 w-6 items-center justify-center rounded-full text-cream-100 hover:bg-cream-50/15 light:text-cacao-900 light:hover:bg-cacao-900/10"
          >
            <Plus size={12} strokeWidth={2.5} />
          </button>
        </div>
      )}
    </div>
  )
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.05 * index }}
      className="flex flex-col overflow-hidden rounded-2xl bg-cacao-800 light:bg-white light:shadow-lg"
    >
      <div className="flex aspect-[16/10] items-center justify-center overflow-hidden bg-char-950/40 light:bg-cacao-900/6">
        {product.image ? (
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <img src={emblem} alt="Calavera Macha" className="w-20 opacity-90" />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg text-cream-50 light:text-cacao-900">{product.name}</h3>
          <span
            className={`mt-0.5 flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-eyebrow text-[0.6rem] ${
              product.spicy
                ? 'bg-chile-500/15 text-chile-500'
                : 'bg-turquoise-500/15 text-turquoise-500'
            }`}
          >
            {product.spicy ? <Flame size={11} /> : null}
            {product.spicy ? 'Picoso' : 'No picoso'}
          </span>
        </div>
        <p className="mt-1.5 font-body text-sm font-semibold leading-snug text-ember-500 light:text-chile-600">
          {product.tagline}
        </p>
        <p className="mt-2 font-body text-xs leading-relaxed text-cream-200 light:text-cacao-900/70">
          {product.description}
        </p>

        <div className="mt-3">
          {product.presentations.map((p) => (
            <PresentationRow key={p.id} product={product} presentation={p} />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function CategoryBlock({ categoryId, index }: { categoryId: string; index: number }) {
  const category = categories.find((c) => c.id === categoryId)
  const items = products.filter((p) => p.category === categoryId)
  if (!category || items.length === 0) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: 0.05 * index }}
      className="mt-16 first:mt-12"
    >
      <div className="flex items-center gap-4">
        <img
          src={category.image}
          alt={category.name}
          className="h-16 w-16 shrink-0 rounded-2xl object-cover shadow-lg shadow-black/30 sm:h-20 sm:w-20"
        />
        <div>
          <h3 className="text-xl text-cream-50 light:text-cacao-900 sm:text-2xl">{category.name}</h3>
          <p className="mt-0.5 font-body text-xs text-cream-200/80 light:text-cacao-900/65 sm:text-sm">
            {category.blurb}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </motion.div>
  )
}

export default function ShopSection() {
  return (
    <section id="sabores" className="bg-cacao-900 py-20 light:bg-cream-50 sm:py-28">
      <PatternDivider src={patternZigzag} height={14} className="opacity-70 light:opacity-60" />

      <div className="mx-auto max-w-5xl px-6 pt-16">
        <p className="text-center font-eyebrow text-xs text-ember-500 light:text-chile-600">{shop.eyebrow}</p>
        <h2 className="mt-3 text-center text-3xl text-cream-50 light:text-cacao-900 sm:text-4xl">{shop.title}</h2>
        <p className="mx-auto mt-4 max-w-md text-center font-body text-sm text-cream-200 light:text-cacao-900/70">
          {shop.subtitle}
        </p>

        {categories.map((c, i) => (
          <CategoryBlock key={c.id} categoryId={c.id} index={i} />
        ))}
      </div>
    </section>
  )
}
