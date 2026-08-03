import imgPepita from '../assets/products/pepita.jpg'
import imgCacahuate from '../assets/products/cacahuate.jpg'
import imgArandano from '../assets/products/arandano.jpg'
import imgPepitaNoPicosa from '../assets/products/pepita-no-picosa.jpg'
import imgCacahuateNoPicosa from '../assets/products/cacahuate-no-picosa.jpg'
import imgChapulin from '../assets/products/chapulin.jpg'
import imgEdicionLimitada from '../assets/products/edicion-limitada.jpg'
import imgChimichurri from '../assets/products/chimichurri.jpg'
import imgAjosMachos from '../assets/products/ajos-machos.jpg'
import imgCebollasPicositas from '../assets/products/cebollas-picositas.jpg'

export type Presentation = {
  id: string
  label: string
  price: number
}

export type Product = {
  id: string
  name: string
  category: string
  spicy: boolean
  tagline: string
  description: string
  presentations: Presentation[]
  image?: string
}

export const products: Product[] = [
  // --- Salsa Macha (picosas) ---
  {
    id: 'pepita',
    name: 'Pepita',
    category: 'macha',
    spicy: true,
    tagline: 'Tueste de pepita de calabaza, con todo el picor macha.',
    description:
      'Chiles secos tostados y molidos en molcajete, macerados en aceite con ajo y pepita de calabaza tostada.',
    presentations: [
      { id: 'vaso-100', label: 'Vasito 100 g', price: 35 },
      { id: 'frasco-250', label: 'Frasco 250 g', price: 100 },
    ],
    image: imgPepita,
  },
  {
    id: 'cacahuate',
    name: 'Cacahuate',
    category: 'macha',
    spicy: true,
    tagline: 'La clásica: tostada, crujiente y con el picor justo.',
    description:
      'La receta original de Calavera Macha — chiles secos tostados, ajo y cacahuate tostado, macerados hasta el punto exacto.',
    presentations: [
      { id: 'vaso-100', label: 'Vasito 100 g', price: 35 },
      { id: 'frasco-250', label: 'Frasco 250 g', price: 100 },
    ],
    image: imgCacahuate,
  },
  {
    id: 'arandano',
    name: 'Arándano',
    category: 'macha',
    spicy: true,
    tagline: 'El toque agridulce que no esperabas.',
    description: 'Arándano deshidratado sumado a la base de chiles tostados, para un balance agridulce con carácter.',
    presentations: [
      { id: 'vaso-100', label: 'Vasito 100 g', price: 35 },
      { id: 'frasco-250', label: 'Frasco 250 g', price: 100 },
    ],
    image: imgArandano,
  },

  // --- Las No Picosas (guajillo y ancho) ---
  {
    id: 'pepita-no-picosa',
    name: 'Pepita (no picosa)',
    category: 'no-picosas',
    spicy: false,
    tagline: 'Todo el sabor tostado, sin el piquete.',
    description: 'Hecha con guajillo y ancho en vez de chiles picosos, con pepita de calabaza tostada.',
    presentations: [
      { id: 'vaso-100', label: 'Vasito 100 g', price: 35 },
      { id: 'frasco-250', label: 'Frasco 250 g', price: 100 },
    ],
    image: imgPepitaNoPicosa,
  },
  {
    id: 'cacahuate-no-picosa',
    name: 'Cacahuate (no picosa)',
    category: 'no-picosas',
    spicy: false,
    tagline: 'La clásica, en versión suave para toda la familia.',
    description: 'Hecha con guajillo y ancho en vez de chiles picosos, con cacahuate tostado.',
    presentations: [
      { id: 'vaso-100', label: 'Vasito 100 g', price: 35 },
      { id: 'frasco-250', label: 'Frasco 250 g', price: 100 },
    ],
    image: imgCacahuateNoPicosa,
  },

  // --- Las Gourmet ---
  {
    id: 'chapulin',
    name: 'Chapulín',
    category: 'gourmet',
    spicy: true,
    tagline: 'Tradición mexicana en cada cucharada.',
    description:
      'Chapulín tostado incorporado a la mezcla clásica de chiles y semillas — un homenaje a los sabores prehispánicos.',
    presentations: [
      { id: 'vaso-100', label: 'Vasito 100 g', price: 50 },
      { id: 'frasco-250', label: 'Frasco 250 g', price: 125 },
    ],
    image: imgChapulin,
  },
  {
    id: 'edicion-limitada',
    name: 'Edición Limitada',
    category: 'gourmet',
    spicy: true,
    tagline: 'Sabor de temporada, tiraje limitado.',
    description:
      'Arándano con almendra tostada, o nuez con cacahuate — el sabor cambia según la temporada. Pregúntanos cuál hay disponible ahora mismo.',
    presentations: [
      { id: 'vaso-100', label: 'Vasito 100 g', price: 50 },
      { id: 'frasco-250', label: 'Frasco 250 g', price: 125 },
    ],
    image: imgEdicionLimitada,
  },

  // --- Chimichurri ---
  {
    id: 'chimichurri',
    name: 'Chimichurri Calavera Macha',
    category: 'chimichurri',
    spicy: false,
    tagline: 'La versión herbal, perfecta para la parrilla.',
    description: 'Perejil, orégano, ajo y un toque de chile — nuestra vuelta al chimichurri clásico.',
    presentations: [
      { id: 'frasco-250', label: 'Frasco 250 g', price: 80 },
      { id: 'frasco-130', label: 'Frasco 130 g', price: 40 },
    ],
    image: imgChimichurri,
  },

  // --- Ajos Confitados ---
  {
    id: 'ajos-machos',
    name: 'Ajos Machos',
    category: 'ajos',
    spicy: true,
    tagline: 'Para quien ama el ajo tanto como el chile.',
    description: 'Ajo confitado a fuego lento con chile — intenso, aromático y directo al grano. Peso aproximado.',
    presentations: [
      { id: 'x1', label: 'Frasco 130 g', price: 60 },
      { id: 'x2', label: '2 frascos 130 g', price: 100 },
    ],
    image: imgAjosMachos,
  },
  {
    id: 'cebollas-picositas',
    name: 'Cebollas Picositas',
    category: 'ajos',
    spicy: true,
    tagline: 'Dulces, confitadas y con su toque de picor.',
    description: 'Cebolla confitada a fuego lento con chile — dulce y picosita a la vez. Peso aproximado.',
    presentations: [
      { id: 'x1', label: 'Frasco 130 g', price: 60 },
      { id: 'x2', label: '2 frascos 130 g', price: 100 },
    ],
    image: imgCebollasPicositas,
  },
]

export function findProduct(id: string) {
  return products.find((p) => p.id === id)
}
