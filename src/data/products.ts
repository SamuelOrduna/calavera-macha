export type Product = {
  id: string
  name: string
  tagline: string
  description: string
  specs: { label: string; value: string }[]
  /** Sabor por temporada, sin foto/receta fija: solo se puede consultar por WhatsApp, no se agrega al carrito. */
  consultOnly?: boolean
  image?: string
}

export const products: Product[] = [
  {
    id: 'cacahuate',
    name: 'Salsa Macha de Cacahuate',
    tagline: 'La clásica: tostada, crujiente y con el picor justo.',
    description:
      'Chiles secos tostados y molidos en molcajete, macerados en aceite con ajo y cacahuate tostado. La receta original de Calavera Macha, la que empezó todo.',
    specs: [
      { label: 'Base', value: 'Cacahuate tostado' },
      { label: 'Picor', value: 'Medio' },
      { label: 'Ideal para', value: 'Tacos, huevos, todo' },
    ],
  },
  {
    id: 'pepita',
    name: 'Salsa Macha de Pepita',
    tagline: 'Más ligera, con el tueste de la pepita de calabaza.',
    description:
      'La misma base de chiles tostados, macerada con pepita de calabaza en lugar de cacahuate: un perfil más suave y aromático, ideal para quien busca algo distinto.',
    specs: [
      { label: 'Base', value: 'Pepita de calabaza' },
      { label: 'Picor', value: 'Medio' },
      { label: 'Ideal para', value: 'Ensaladas, quesos, botana' },
    ],
  },
  {
    id: 'arandano',
    name: 'Salsa Macha de Arándano',
    tagline: 'El toque agridulce que no esperabas.',
    description:
      'Arándano deshidratado y ajonjolí se suman a la base de chiles tostados para un balance agridulce que sorprende, sin perder el carácter macha.',
    specs: [
      { label: 'Base', value: 'Arándano deshidratado + ajonjolí' },
      { label: 'Picor', value: 'Medio-suave' },
      { label: 'Ideal para', value: 'Quesos, carnes frías, pan' },
    ],
  },
  {
    id: 'chapulin',
    name: 'Salsa Macha de Chapulín',
    tagline: 'Tradición mexicana en cada cucharada.',
    description:
      'Chapulín tostado incorporado a la mezcla clásica de chiles y semillas — un homenaje a los sabores prehispánicos, con todo el crunch.',
    specs: [
      { label: 'Base', value: 'Chapulín tostado' },
      { label: 'Picor', value: 'Medio' },
      { label: 'Ideal para', value: 'Tacos, esquites, aventureros' },
    ],
  },
  {
    id: 'ajos-machos',
    name: 'Salsa Macha Ajos Machos',
    tagline: 'Para quien ama el ajo tanto como el chile.',
    description:
      'Ajo confitado a fuego lento en abundancia, mezclado con chiles secos y semillas — intensa, aromática y directa al grano.',
    specs: [
      { label: 'Base', value: 'Ajo confitado' },
      { label: 'Picor', value: 'Medio-alto' },
      { label: 'Ideal para', value: 'Carnes, pastas, pan tostado' },
    ],
  },
  {
    id: 'chimichurri',
    name: 'Chimichurri Calavera Macha',
    tagline: 'La versión herbal, perfecta para la parrilla.',
    description:
      'Perejil, orégano, ajo y un toque de chile — nuestra vuelta al chimichurri clásico, con menos picor y toda la frescura para carnes y asados.',
    specs: [
      { label: 'Base', value: 'Perejil, orégano y ajo' },
      { label: 'Picor', value: 'Suave' },
      { label: 'Ideal para', value: 'Carnes asadas, parrilla' },
    ],
  },
  {
    id: 'especial-temporada',
    name: 'Especial de Temporada',
    tagline: 'Sabor sorpresa, disponibilidad limitada.',
    description:
      'De vez en cuando sale un sabor especial, por temporada o edición limitada. Escríbenos por WhatsApp para saber qué hay disponible ahora mismo.',
    specs: [
      { label: 'Disponibilidad', value: 'Por temporada' },
      { label: 'Consulta', value: 'Directo por WhatsApp' },
    ],
    consultOnly: true,
  },
]

export function findProduct(id: string) {
  return products.find((p) => p.id === id)
}
