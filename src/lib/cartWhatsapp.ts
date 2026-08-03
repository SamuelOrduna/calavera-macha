import type { CartLine } from '../context/CartContext'
import { WHATSAPP_NUMBER } from '../data/content'

export function buildOrderMessage(lines: CartLine[]): string {
  const itemsText = lines
    .map(({ product, qty }, i) => `${i + 1}.- ${qty}x ${product.name}`)
    .join('\n')

  return [
    '¡Hola Calavera Macha! Quiero pedir esto:',
    '',
    itemsText,
    '',
    '¿Me confirman precio y disponibilidad de cada uno? 🌶️💀',
  ].join('\n')
}

export function buildOrderLink(lines: CartLine[]): string {
  const text = encodeURIComponent(buildOrderMessage(lines))
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
}
