/** Motivos decorativos propios (papel picado / molcajete), generados en SVG
 * inline en vez de assets de marca reales -- no hay archivos de patrón
 * oficiales de Calavera Macha. Van coloreados en ember directo (no negro +
 * filtro), porque el tema base del sitio es oscuro: un patrón negro sería
 * invisible sobre el fondo oscuro por defecto. El mismo ember lee bien
 * tanto en fondos oscuros (cacao/char) como en claros (cream). */

const EMBER = '#e8a93a'

export const patternScallop = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='44' height='24'><path d='M0 0a22 22 0 0 0 44 0Z' fill='${EMBER}'/></svg>`,
)}`

export const patternZigzag = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='18'><path d='M0 18 14 0 28 18Z' fill='${EMBER}'/></svg>`,
)}`

export const patternDots = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='30' height='16'><circle cx='4' cy='8' r='3.4' fill='${EMBER}'/><circle cx='15' cy='8' r='2' fill='${EMBER}'/><circle cx='24' cy='8' r='3.4' fill='${EMBER}'/></svg>`,
)}`
