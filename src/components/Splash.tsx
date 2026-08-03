import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import emblem from '../assets/brand/emblem.png'

const HOLD_MS = 2200

export default function Splash({ onFinish }: { onFinish: () => void }) {
  const onFinishRef = useRef(onFinish)
  onFinishRef.current = onFinish

  useEffect(() => {
    const t = setTimeout(() => onFinishRef.current(), HOLD_MS)
    return () => clearTimeout(t)
  }, [])

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-char-950"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 40%, var(--color-cacao-700), transparent 60%)',
        }}
      />

      <motion.img
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        src={emblem}
        alt="Calavera Macha"
        className="relative w-44 object-contain sm:w-56"
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="relative flex items-center gap-2"
      >
        <span className="h-1 w-1 rounded-full bg-ember-500" />
        <span className="font-eyebrow text-xs text-ember-500">Salsas Artesanales Macha</span>
        <span className="h-1 w-1 rounded-full bg-ember-500" />
      </motion.div>
    </motion.div>
  )
}
