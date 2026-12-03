/**
 * Datos del local. Cambiá estos valores por los reales y toda la página se actualiza.
 */
export const site = {
  name: 'Ceba Mates',
  claim: 'Tu ritual, bien cebado',
  phoneDisplay: '291 555-0188',
  /** Formato internacional sin signos: país + área + número */
  whatsapp: '5492915550188',
  instagram: 'cebamates',
  instagramUrl: 'https://instagram.com/cebamates',
  email: 'hola@cebamates.com.ar',
  address: 'Av. Colón 1250, local 7',
  city: 'Bahía Blanca, Buenos Aires',
  mapsUrl: 'https://maps.google.com/?q=Av.+Colon+1250+Bahia+Blanca',
  hours: [
    { days: 'Lunes a viernes', time: '09:00 – 13:00 · 16:30 – 20:30' },
    { days: 'Sábados', time: '09:30 – 13:30' },
    { days: 'Domingos', time: 'Cerrado' },
  ],
  shipping: 'Envíos a todo el país en 24/48 h · Retiro en el local sin cargo',
} as const

export const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Mates', href: '#catalogo' },
  { label: 'Yerbas', href: '#yerbas' },
  { label: 'Combos', href: '#combos' },
  { label: 'El local', href: '#local' },
] as const
