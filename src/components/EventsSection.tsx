import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin } from 'lucide-react'
import { events } from '../data/events'
import { eventsCopy } from '../data/content'

export default function EventsSection() {
  return (
    <section id="eventos" className="bg-char-950 py-20 light:bg-cream-50 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-eyebrow text-xs text-ember-500"
        >
          {eventsCopy.eyebrow}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-3 text-center text-3xl text-cream-50 light:text-cacao-900 sm:text-4xl"
        >
          {eventsCopy.title}
        </motion.h2>
        <p className="mx-auto mt-4 max-w-md text-center font-body text-sm text-cream-200 light:text-cacao-900/70">
          {eventsCopy.subtitle}
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {events.map((ev, i) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 * i }}
              className="rounded-2xl bg-cacao-900 p-6 text-cream-50 light:bg-white light:shadow-lg"
            >
              <span className="inline-flex items-center rounded-full bg-ember-500/15 px-3 py-1 font-eyebrow text-[0.65rem] text-ember-500">
                Bazar
              </span>
              <h3 className="mt-4 text-2xl text-cream-50 light:text-cacao-900">{ev.name}</h3>

              <dl className="mt-4 space-y-2.5 font-body text-sm text-cream-200 light:text-cacao-900/75">
                <div className="flex items-start gap-2.5">
                  <Calendar size={16} className="mt-0.5 shrink-0 text-ember-500 light:text-chile-600" />
                  <dd>{ev.dateLabel}</dd>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock size={16} className="mt-0.5 shrink-0 text-ember-500 light:text-chile-600" />
                  <dd>{ev.timeLabel}</dd>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-ember-500 light:text-chile-600" />
                  <dd>{ev.location}</dd>
                </div>
              </dl>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center font-body text-xs text-cream-200/60 light:text-cacao-900/50">
          Fechas y sedes sujetas a cambio — confírmalas en nuestras redes antes de salir de casa.
        </p>
      </div>
    </section>
  )
}
