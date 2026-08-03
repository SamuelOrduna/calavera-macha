import { motion } from 'framer-motion'
import bannerTotopos from '../assets/photos/banner-totopos.jpg'

export default function LandscapeBanner() {
  return (
    <section className="relative h-[22rem] w-full overflow-hidden sm:h-[26rem]">
      <img
        src={bannerTotopos}
        alt="Totopos con Salsa Macha Calavera Macha sobre una mesa"
        className="absolute inset-0 h-full w-full object-cover object-[50%_55%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-char-950/90 via-char-950/15 to-char-950/45" />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative flex h-full items-end justify-center px-6 pb-10 text-center sm:pb-14"
      >
        <p className="max-w-lg font-script text-4xl leading-tight text-cream-50 drop-shadow-[0_4px_18px_rgba(0,0,0,0.6)] sm:text-6xl">
          Si no pica, no es amor
        </p>
      </motion.div>
    </section>
  )
}
