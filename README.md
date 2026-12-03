# Ceba Mates — Landing page

Landing page de un local de mates, bombillas, termos, materas y yerbas.
Hecha con **React 19 + TypeScript + Vite + Tailwind CSS v4**.

## Correr el proyecto

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + build de producción en dist/
npm run preview  # servir el build
npm run lint
```

## Qué incluye

- **Header fijo** que pasa de transparente a sólido al scrollear, con menú mobile.
- **Hero** con producto destacado rotativo (se pausa al pasar el mouse) y accesos por categoría.
- **Catálogo** filtrable por categoría y ordenable por precio.
- **Mi selección**: guardás productos con el corazón, se persisten en `localStorage` y se envían
  todos juntos como un mensaje armado de WhatsApp.
- **Combos**, **yerbas** con escala de intensidad, **pasos para cebar**, **reseñas**,
  **datos del local** con mapa ilustrado y **footer**.
- Botón flotante de WhatsApp, animaciones al hacer scroll y respeto por `prefers-reduced-motion`.
- Todas las ilustraciones de producto son **SVG propios** (`src/components/art/ProductArt.tsx`),
  así que no hay imágenes pesadas ni dependencias externas.

## Qué tocar para adaptarla

| Querés cambiar… | Archivo |
| --- | --- |
| Teléfono, WhatsApp, dirección, horarios, Instagram | `src/data/site.ts` |
| Productos, precios, combos y yerbas | `src/data/products.ts` |
| Colores de marca, tipografías, animaciones | `src/index.css` (bloque `@theme`) |
| Ilustraciones de los productos | `src/components/art/ProductArt.tsx` |
| Secciones de la página y su orden | `src/App.tsx` |

### Datos a reemplazar antes de publicar

Los datos de contacto, precios y reseñas son de ejemplo. Antes de subirla hay que cambiar como
mínimo:

- `site.whatsapp` (formato internacional sin signos, ej. `5492915550188`) y `site.phoneDisplay`.
- `site.address`, `site.city`, `site.mapsUrl`, `site.hours`, `site.instagram`, `site.email`.
- Precios de `products.ts` y los testimonios de `src/components/Testimonials.tsx`.

## Estructura

```
src/
  components/        secciones de la página + íconos + ilustraciones SVG
  data/              site.ts (datos del local) y products.ts (catálogo)
  hooks/             useSelection (localStorage) y useInView (animación al scrollear)
  lib/               formato de precios y armado de links de WhatsApp
  types.ts           tipos compartidos
```

## Usar fotos reales en lugar de las ilustraciones

En `ProductCard.tsx` y `Hero.tsx` reemplazá el componente `<ProductArt … />` por un `<img>`
apuntando a las fotos (idealmente en `public/productos/`), manteniendo las mismas clases de tamaño.
