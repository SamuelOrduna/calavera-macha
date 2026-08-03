import type { CartLine } from '../context/CartContext'
import { WHATSAPP_NUMBER } from '../data/content'

export function buildOrderMessage(lines: CartLine[]): string {
  const itemsText = lines
    .map((l, i) => {
      const subtotal = l.price * l.qty
      return `${i + 1}.- ${l.qty}x ${l.productName} (${l.presentationLabel}) — $${subtotal.toLocaleString('es-MX')}`
    })
    .join('\n')

  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0)

  return [
    '¡Hola Calavera Macha! Quiero pedir esto:',
    '',
    itemsText,
    '',
    `Total: $${total.toLocaleString('es-MX')} MXN`,
    '',
    '¿Me confirman disponibilidad y cómo es la entrega? 🌶️💀',
  ].join('\n')
}

export function buildOrderLink(lines: CartLine[]): string {
  const text = encodeURIComponent(buildOrderMessage(lines))
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
}
