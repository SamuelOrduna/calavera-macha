import macha from '../assets/photos/hero-producto.jpg'
import noPicosas from '../assets/photos/lifestyle-empanada.jpg'
import gourmet from '../assets/photos/lifestyle-crate.jpg'
import chimichurriImg from '../assets/photos/lifestyle-tacos.jpg'
import ajos from '../assets/photos/banner-totopos.jpg'

export type Category = {
  id: string
  name: string
  blurb: string
  image: string
}

export const categories: Category[] = [
  {
    id: 'macha',
    name: 'Salsa Macha',
    blurb: 'La clásica: chiles secos tostados y molidos en molcajete.',
    image: macha,
  },
  {
    id: 'no-picosas',
    name: 'Las No Picosas',
    blurb: 'Con guajillo y ancho — todo el sabor tostado, sin el piquete.',
    image: noPicosas,
  },
  {
    id: 'gourmet',
    name: 'Las Gourmet',
    blurb: 'Ediciones especiales, para quien busca algo distinto.',
    image: gourmet,
  },
  {
    id: 'chimichurri',
    name: 'Chimichurri',
    blurb: 'Perejil, orégano y ajo — perfecto para la parrilla.',
    image: chimichurriImg,
  },
  {
    id: 'ajos',
    name: 'Ajos Confitados',
    blurb: 'Ajo y cebolla confitados a fuego lento, dulces y con carácter.',
    image: ajos,
  },
]
