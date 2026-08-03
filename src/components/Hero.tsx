import { motion } from 'framer-motion'
import { MessageCircle, ArrowDown } from 'lucide-react'
import heroPhoto from '../assets/photos/hero-producto.jpg'
import PatternDivider from './PatternDivider'
import { patternScallop } from '../assets/patterns'
import { hero, waLink } from '../data/content'

export default function Hero() {
  return (
    <section
      id="inicio"
      style={{ paddingTop: 'calc(6rem + env(safe-area-inset-top))' }}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-char-950 text-cream-50"
    >
      <img
        src={heroPhoto}
        alt="Frasco de Salsa Macha Calavera Macha junto a un molcajete con chiles, ajo y ajo negro"
        className="absolute inset-0 h-full w-full object-cover object-[50%_35%]"
      />
      <div className="photo-scrim absolute inset-0" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-eyebrow text-xs text-ember-500"
        >
          {hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 max-w-2xl text-5xl leading-[1.05] text-cream-50 drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] sm:text-7xl"
        >
          {hero.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-xl text-balance font-body text-base text-cream-100 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] sm:text-lg"
        >
          {hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a
            href={waLink('Hola Calavera Macha! Quiero hacer un pedido 🌶️💀')}
            target="_blank"
            rel="noopener"
            className="ember-glow flex items-center justify-center gap-2 rounded-full bg-ember-500 px-7 py-3.5 font-eyebrow text-sm text-cacao-900 transition hover:scale-[1.03] hover:bg-ember-300"
          >
            <MessageCircle size={16} strokeWidth={2.5} />
            {hero.ctaPrimary}
          </a>
          <a
            href="#nosotros"
            className="flex items-center justify-center gap-2 rounded-full border border-cream-100/40 bg-char-950/20 px-7 py-3.5 font-eyebrow text-sm text-cream-100 backdrop-blur-sm transition hover:border-ember-500 hover:text-ember-500"
          >
            {hero.ctaSecondary}
            <ArrowDown size={14} />
          </a>
        </motion.div>
      </div>

      <PatternDivider src={patternScallop} height={20} className="relative opacity-90" />
    </section>
  )
}
