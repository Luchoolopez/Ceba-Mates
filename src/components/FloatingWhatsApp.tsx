import { useEffect, useState } from 'react'
import { waGeneral } from '../lib/whatsapp'
import { WhatsAppIcon } from './Icons'

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={waGeneral()}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribinos por WhatsApp"
      className={`fixed right-5 bottom-5 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] py-3.5 pr-5 pl-4 font-semibold text-white shadow-xl shadow-black/25 transition-all duration-300 hover:scale-105 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden text-sm sm:inline">Escribinos</span>
    </a>
  )
}
