# Calavera Macha 💀🌶️

Sitio de marca de Calavera Macha — salsas artesanales macha hechas a mano por el Chef Misael Martínez. Historia, sabores y redes sociales, con pedidos armados en un carrito local y cerrados directo por WhatsApp.

## Stack

- [Vite](https://vite.dev/) + React + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) (paleta propia: cacao, cream, ember, chile, oxblood)
- [Framer Motion](https://motion.dev/) para las animaciones de scroll
- [lucide-react](https://lucide.dev/) para íconos

Los assets de marca (logo, emblema) salen del flyer oficial que ya usa la marca, recortados y con fondo transparente en `src/assets/brand/`. Las fotos de producto/estilo de vida son fotos reales de la marca, optimizadas en `src/assets/photos/`.

## Configuración

`src/data/content.ts` tiene `WHATSAPP_NUMBER`, `INSTAGRAM_URL`/`FACEBOOK_URL` y el resto del wording. `src/data/products.ts` tiene los 6 sabores + el especial de temporada. `src/data/events.ts` tiene los próximos bazares — hay que actualizarlo (o vaciarlo) cuando pasen las fechas.

No hay precios en pantalla a propósito: el carrito arma el pedido (sabor + cantidad) y el mensaje de WhatsApp le pide al chef que confirme precio y disponibilidad. Tampoco hay cuentas de usuario ni backend — todo vive en el navegador hasta que se manda el pedido por WhatsApp.

## Desarrollo

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
npm run preview
```
