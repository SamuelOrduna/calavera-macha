import { motion } from 'framer-motion'
import { patternScallop } from '../assets/patterns'
import PatternDivider from './PatternDivider'
import { process } from '../data/content'

export default function ProcessSection() {
  return (
    <section id="proceso" className="bg-cacao-900 py-20 text-cream-50 light:bg-cream-100 light:text-cacao-900 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <p className="font-eyebrow text-xs text-ember-500 light:text-chile-600">{process.eyebrow}</p>
        <h2 className="mt-3 text-3xl text-cream-50 light:text-cacao-900 sm:text-4xl">{process.title}</h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-5">
          {process.steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 * i }}
              className="relative border-t-2 border-ember-500/40 pt-5 light:border-chile-600/40"
            >
              <span className="font-mono text-2xl text-ember-500 light:text-chile-600">{step.n}</span>
              <h3 className="mt-3 font-eyebrow text-sm text-cream-50 light:text-cacao-900">{step.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-cream-200 light:text-cacao-900/75">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-16 opacity-70 light:opacity-60">
        <PatternDivider src={patternScallop} height={20} />
      </div>
    </section>
  )
}
