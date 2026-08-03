import { motion } from 'framer-motion'
import { Flame, Award, Sparkles, ChefHat } from 'lucide-react'
import founderPhoto from '../assets/photos/story-fundador.jpg'
import { patternDots, patternZigzag } from '../assets/patterns'
import PatternDivider from './PatternDivider'
import { story, founder, mission, vision, values } from '../data/content'

function BalanceGlyph() {
  return (
    <svg viewBox="0 0 64 64" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={3}>
      <path d="M32 6v40M18 12h28" strokeLinecap="round" />
      <path d="M32 46c-6 0-11 4-11 9h22c0-5-5-9-11-9Z" />
      <path d="M18 12 10 26h16l-8-14ZM46 12l-8 14h16l-8-14Z" strokeLinejoin="round" />
    </svg>
  )
}

function EyeGlyph() {
  return (
    <svg viewBox="0 0 64 64" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={3}>
      <circle cx="32" cy="10" r="3" fill="currentColor" stroke="none" />
      <circle cx="20" cy="10" r="3" fill="currentColor" stroke="none" />
      <circle cx="44" cy="10" r="3" fill="currentColor" stroke="none" />
      <path d="M8 30c8-14 40-14 48 0-8 14-40 14-48 0Z" />
      <circle cx="32" cy="30" r="9" />
    </svg>
  )
}

const valueIcons = [Flame, Award, ChefHat]

export default function StorySection() {
  return (
    <section id="nosotros" className="bg-cacao-900 py-20 light:bg-cream-100 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-eyebrow text-xs text-ember-500"
        >
          {story.eyebrow}
        </motion.p>

        <div className="mt-6 max-w-2xl">
          <h2 className="text-3xl text-cream-50 light:text-cacao-900 sm:text-4xl">{story.title}</h2>
          <div className="mt-5 space-y-4 font-body text-base leading-relaxed text-cream-200 light:text-cacao-900/75">
            {story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mt-16 h-[26rem] w-full overflow-hidden sm:h-[30rem]"
      >
        <img
          src={founderPhoto}
          alt="Chef Misael Martínez en su puesto de Calavera Macha, salsas artesanales"
          className="absolute inset-0 h-full w-full object-cover object-[50%_4%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-char-950 via-char-950/40 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-3xl flex-col justify-end px-6 pb-10 text-center sm:pb-14">
          <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-ember-500/15 text-ember-500">
            <Sparkles size={18} />
          </span>
          <p className="mt-3 font-eyebrow text-xs text-ember-500">{founder.eyebrow}</p>
          <h3 className="mt-2 text-2xl text-cream-50 sm:text-3xl">{founder.title}</h3>
          <p className="mx-auto mt-4 max-w-xl font-body text-sm leading-relaxed text-cream-200 sm:text-base">
            {founder.body}
          </p>
        </div>
      </motion.div>

      <div className="mx-auto max-w-5xl px-6">
        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-cream-100/10 bg-cream-50/5 p-6 light:border-cacao-900/10 light:bg-white/70"
          >
            <div className="text-ember-500 light:text-chile-600">
              <BalanceGlyph />
            </div>
            <h3 className="mt-3 font-eyebrow text-sm text-ember-500 light:text-chile-600">{mission.title}</h3>
            <p className="mt-2 font-body text-sm text-cream-200 light:text-cacao-900/75">{mission.body}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-cream-100/10 bg-cream-50/5 p-6 light:border-cacao-900/10 light:bg-white/70"
          >
            <div className="text-ember-500 light:text-chile-600">
              <EyeGlyph />
            </div>
            <h3 className="mt-3 font-eyebrow text-sm text-ember-500 light:text-chile-600">{vision.title}</h3>
            <p className="mt-2 font-body text-sm text-cream-200 light:text-cacao-900/75">{vision.body}</p>
          </motion.div>
        </div>
      </div>

      <div className="mt-12">
        <PatternDivider src={patternZigzag} height={14} className="opacity-80 light:opacity-60" />
      </div>

      <div className="mx-auto max-w-5xl px-6">
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {values.map((v, i) => {
            const Icon = valueIcons[i]
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i }}
                className="rounded-2xl bg-char-950 p-5 text-cream-50"
              >
                <Icon size={22} className="text-ember-500" strokeWidth={2} />
                <h4 className="mt-3 font-eyebrow text-xs text-ember-500">{v.title}</h4>
                <p className="mt-1.5 font-body text-xs leading-relaxed text-cream-200">{v.body}</p>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="mt-16 opacity-70 light:opacity-60">
        <PatternDivider src={patternDots} height={16} />
      </div>
    </section>
  )
}
