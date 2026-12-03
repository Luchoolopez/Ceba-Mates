import { useCallback, useState } from 'react'
import { Benefits } from './components/Benefits'
import { Catalog } from './components/Catalog'
import { Combos } from './components/Combos'
import { FinalCta } from './components/FinalCta'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Ritual } from './components/Ritual'
import { SelectionDrawer } from './components/SelectionDrawer'
import { Store } from './components/Store'
import { Testimonials } from './components/Testimonials'
import { Yerbas } from './components/Yerbas'
import { ArtDefs } from './components/art/ProductArt'
import { useSelection } from './hooks/useSelection'
import type { CategoryId } from './types'

export default function App() {
  const selection = useSelection()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [filter, setFilter] = useState<CategoryId | 'todos'>('todos')

  const pickCategory = useCallback((category: CategoryId) => {
    setFilter(category)
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <>
      <ArtDefs />
      <Navbar selectionCount={selection.ids.length} onOpenSelection={() => setDrawerOpen(true)} />

      <main>
        <Hero onPickCategory={pickCategory} />
        <Benefits />
        <Catalog
          filter={filter}
          onFilterChange={setFilter}
          isSelected={selection.has}
          onToggle={selection.toggle}
        />
        <Combos />
        <Yerbas />
        <Ritual />
        <Testimonials />
        <Store />
        <FinalCta />
      </main>

      <Footer />
      <FloatingWhatsApp />
      <SelectionDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        selection={selection}
      />
    </>
  )
}
