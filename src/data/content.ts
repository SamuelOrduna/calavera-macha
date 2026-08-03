export const WHATSAPP_NUMBER = '525525384870'
export const FACEBOOK_URL = 'https://facebook.com/CalaveraMacha'
export const FACEBOOK_HANDLE = 'Calavera Macha'
export const INSTAGRAM_URL = 'https://instagram.com/calavera_macha'
export const INSTAGRAM_HANDLE = '@calavera_macha'
export const ORIGIN = 'Estado de México, México'

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const nav = [
  { label: 'Sabores', href: '#sabores', highlight: true },
  { label: 'Menú', href: '/menu' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Cómo la hacemos', href: '#proceso' },
  { label: 'Eventos', href: '#eventos' },
  { label: 'Contacto', href: '#contacto' },
]

export const hero = {
  eyebrow: 'Salsa Macha Artesanal · Gourmet',
  title: 'Si no pica, no es amor',
  subtitle:
    'Salsa macha 100% artesanal, tostada y molida en molcajete como en casa. Cacahuate, pepita, arándano, chapulín y más, en pequeños lotes hechos a mano por el Chef Misael Martínez.',
  ctaPrimary: 'Comprar ahora',
  ctaSecondary: 'Conocer la historia',
}

export const story = {
  eyebrow: 'Quiénes somos',
  title: 'La historia detrás de Calavera Macha',
  paragraphs: [
    'Calavera Macha nace en la cocina del Chef Misael Martínez, con la misma receta con la que creció: chiles secos tostados a fuego lento, molidos en molcajete de piedra, macerados en aceite con ajo, cacahuate y semillas hasta encontrar el equilibrio exacto entre el picor y el sabor.',
    'Cada frasco se hace en lotes pequeños, a mano, sin atajos ni conservadores de más — de bazar en bazar y de mercado en mercado, llevando el sabor de la salsa macha mexicana a más mesas.',
  ],
}

export const founder = {
  eyebrow: 'El chef',
  title: 'Chef Misael Martínez',
  body: 'Detrás de cada frasco está Misael, tostando chile por chile y probando cada lote antes de que salga de la cocina. Lo vas a encontrar en bazares y mercados de la Ciudad de México y el Estado de México, siempre con la mano en el molcajete.',
}

export const mission = {
  title: 'Misión',
  body: 'Llevar el sabor de la salsa macha artesanal mexicana a cada mesa, sin perder la receta de casa.',
}

export const vision = {
  title: 'Visión',
  body: 'Ser la salsa macha favorita del país, sin dejar nunca de ser artesanal.',
}

export const values = [
  { title: 'Sabor', body: 'Chiles tostados y molidos como se ha hecho siempre, sin atajos.' },
  { title: 'Calidad', body: 'Lotes pequeños, ingredientes reales, cada frasco probado antes de salir.' },
  { title: 'Tradición', body: 'La receta de casa del Chef Misael, de mercado en mercado.' },
]

export const gallery = {
  eyebrow: 'Para cualquier antojo',
  title: 'Calavera Macha en cada mesa',
  subtitle: 'De los tacos al molcajete, del totopo a la empanada — así se disfruta la macha.',
}

export const process = {
  eyebrow: 'Cómo la hacemos',
  title: 'Del chile seco al frasco',
  steps: [
    {
      n: '01',
      title: 'Selección',
      body: 'Chiles secos de la mejor calidad —guajillo, de árbol, ajo negro— elegidos uno por uno.',
    },
    {
      n: '02',
      title: 'Tueste',
      body: 'Tostado a fuego lento hasta liberar todo su aroma, sin quemar el sabor.',
    },
    {
      n: '03',
      title: 'Molienda',
      body: 'Molido en molcajete de piedra, como en casa, para que no pierda su textura.',
    },
    {
      n: '04',
      title: 'Maceración',
      body: 'Reposado en aceite con ajo, cacahuate, pepita y semillas hasta dar con el punto exacto.',
    },
    {
      n: '05',
      title: 'Envasado',
      body: 'Envasado a mano en frascos de vidrio, lote por lote, con control de calidad de principio a fin.',
    },
  ],
}

export const shop = {
  eyebrow: 'Nuestros sabores',
  title: 'Elige tu Calavera Macha',
  subtitle: 'Precios en pesos mexicanos. Arma tu pedido y lo cerramos directo por WhatsApp — sin cuentas, sin vueltas.',
}

export const eventsCopy = {
  eyebrow: 'Encuéntranos',
  title: 'Próximos bazares y mercados',
  subtitle: 'Ven a probar Calavera Macha en persona, platicar de sabores y llevarte tu frasco directo del molcajete.',
}

export const contact = {
  eyebrow: 'Contacto',
  title: 'Antójate y escríbenos',
  body: 'Pedidos, mayoreo, bazares o simple curiosidad — escríbenos directo por WhatsApp o síguenos en redes.',
  waMessage: 'Hola Calavera Macha! Quiero hacer un pedido 🌶️💀',
}

export const footer = {
  tagline: 'Salsas Artesanales Macha',
  legal: 'Hecho a mano en pequeños lotes. Sabor, calidad y tradición en cada frasco.',
}
