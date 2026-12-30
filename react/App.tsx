import { useLayoutEffect, useRef, useState } from 'react'
import type { Category, Product, ProductId, SortOrder } from './catalog.ts'
import { categories, selectProducts, toggleSaved } from './catalog.ts'
import { Header, Hero, CatalogControls, ProductCard, ProductDialog, EmptyCatalog, Footer } from './components.tsx'

export default function App() {
  // React state is the single source of truth. The UI derives from these values.
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category>(categories[0])
  const [sort, setSort] = useState<SortOrder>('featured')
  const [saved, setSaved] = useState<Set<ProductId>>(() => new Set())
  const [savedOnly, setSavedOnly] = useState(false)
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)

  const searchRef = useRef<HTMLInputElement>(null)
  const shortlistRef = useRef<HTMLButtonElement>(null)
  const dialogTriggerRef = useRef<HTMLButtonElement>(null)
  const restoreFocusRef = useRef(false)
  const focusShortlistRef = useRef(false)

  const visible = selectProducts({ category, query, sort, savedOnly, saved })
  const result = `${visible.length} ${visible.length === 1 ? 'product' : 'products'} ${savedOnly ? 'shortlisted' : 'shown'}`

  // When a focused item disappears, return focus to a useful control.
  useLayoutEffect(() => {
    if (focusShortlistRef.current) {
      focusShortlistRef.current = false
      shortlistRef.current?.focus()
    }
    if (!activeProduct && restoreFocusRef.current) {
      restoreFocusRef.current = false
      const trigger = dialogTriggerRef.current
      if (trigger?.isConnected) trigger.focus()
      else shortlistRef.current?.focus()
      dialogTriggerRef.current = null
    }
  }, [saved, activeProduct])

  function saveProduct(id: ProductId) {
    if (!activeProduct && savedOnly && saved.has(id)) focusShortlistRef.current = true
    setSaved(previous => toggleSaved(previous, id))
  }

  function toggleShortlist() {
    setSavedOnly(previous => !previous)
    setCategory(categories[0])
    setQuery('')
  }

  function reset() {
    setCategory(categories[0])
    setSavedOnly(false)
    setQuery('')
    setSort('featured')
    searchRef.current?.focus()
  }

  function openProduct(product: Product, trigger: HTMLButtonElement) {
    dialogTriggerRef.current = trigger
    setActiveProduct(product)
  }

  function closeProduct() {
    restoreFocusRef.current = true
    setActiveProduct(null)
  }

  return (
    <>
      <Header savedCount={saved.size} savedOnly={savedOnly} onToggle={toggleShortlist} shortlistRef={shortlistRef} />
      <Hero />
      <main className="catalog">
        <div className="shell">
          <div className="section-head">
            <div>
              <h2>Explore the catalog</h2>
              <p>Browse by product form or search by material name.</p>
            </div>
            <p id="result" className="result" role="status" aria-live="polite">{result}</p>
          </div>
          <CatalogControls query={query} sort={sort} category={category} onQuery={setQuery} onSort={setSort} onCategory={setCategory} searchRef={searchRef} />
          <section id="grid" className="grid" aria-label="Products">
            {visible.length ? visible.map(product => (
              <ProductCard key={product.id} product={product} isSaved={saved.has(product.id)} onView={openProduct} onToggleSave={saveProduct} />
            )) : <EmptyCatalog savedOnly={savedOnly} savedCount={saved.size} onReset={reset} />}
          </section>
        </div>
      </main>
      <Footer />
      <ProductDialog product={activeProduct} isSaved={Boolean(activeProduct && saved.has(activeProduct.id))} onToggleSave={saveProduct} onClose={closeProduct} />
    </>
  )
}
