import { useLayoutEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { categories, isSortOrder } from './catalog.ts'
import type { Category, Product, ProductId, SortOrder } from './catalog.ts'

interface HeaderProps {
  savedCount: number
  savedOnly: boolean
  onToggle: () => void
  shortlistRef: RefObject<HTMLButtonElement | null>
}

interface CatalogControlsProps {
  query: string
  sort: SortOrder
  category: Category
  onQuery: (query: string) => void
  onSort: (sort: SortOrder) => void
  onCategory: (category: Category) => void
  searchRef: RefObject<HTMLInputElement | null>
}

interface ProductCardProps {
  product: Product
  isSaved: boolean
  onView: (product: Product, trigger: HTMLButtonElement) => void
  onToggleSave: (id: ProductId) => void
}

interface EmptyCatalogProps {
  savedOnly: boolean
  savedCount: number
  onReset: () => void
}

interface ProductDialogProps {
  product: Product | null
  isSaved: boolean
  onToggleSave: (id: ProductId) => void
  onClose: () => void
}

export function Header({ savedCount, savedOnly, onToggle, shortlistRef }: HeaderProps) {
  return (
    <header className="top">
      <div className="shell">
        <div className="brand">
          <span className="mark" aria-hidden="true"><i /><i /><i /><i /></span>
          Material Index
        </div>
        <button ref={shortlistRef} id="shortlist" className="navbtn" type="button" aria-pressed={savedOnly} onClick={onToggle}>
          Shortlist <span id="savedCount">{savedCount}</span>
        </button>
      </div>
    </header>
  )
}

export function Hero() {
  return (
    <section className="hero">
      <div className="shell">
        <div>
          <p className="eyebrow">Industrial catalog concept</p>
          <h1>Find the right material.</h1>
          <p>Explore a curated sample catalog of tubular materials, flat products and structural sections. Filter, compare and build a shortlist in one place.</p>
        </div>
        <div className="hero-panel" aria-hidden="true">
          <div><span className="shape tube" /></div>
          <div><span className="shape sheet" /></div>
          <div className="wide">
            <span><strong>03</strong> categories</span>
            <span><strong>06</strong> sample products</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export function CatalogControls({ query, sort, category, onQuery, onSort, onCategory, searchRef }: CatalogControlsProps) {
  return (
    <>
      <div className="controls">
        <label className="search">
          <span aria-hidden="true">⌕</span>
          <span className="sr">Search products</span>
          <input ref={searchRef} id="search" type="search" placeholder="Search materials or product types…" autoComplete="off" value={query} onChange={event => onQuery(event.target.value)} />
        </label>
        <label>
          <span className="sr">Sort products</span>
          <select id="sort" value={sort} onChange={event => { const value = event.currentTarget.value; if (isSortOrder(value)) onSort(value) }}>
            <option value="featured">Featured order</option>
            <option value="az">Name: A to Z</option>
            <option value="za">Name: Z to A</option>
          </select>
        </label>
      </div>
      <div className="filters" id="filters" role="group" aria-label="Product categories">
        {categories.map(name => (
          <button key={name} className="filter" type="button" data-category={name} aria-pressed={name === category} onClick={() => onCategory(name)}>
            {name}
          </button>
        ))}
      </div>
    </>
  )
}

export function ProductCard({ product, isSaved, onView, onToggleSave }: ProductCardProps) {
  const { id, name, type, shape, desc, form } = product
  return (
    <article className="card">
      <div className="visual">
        <span className="tag">{type}</span>
        <span className={`shape ${shape}`} aria-hidden="true" />
      </div>
      <div className="card-body">
        <p className="code">{id}</p>
        <h3>{name}</h3>
        <p>{desc}</p>
        <div className="spec"><span>Product form</span><strong>{form}</strong></div>
        <div className="actions">
          <button className="details" type="button" data-view={id} onClick={event => onView(product, event.currentTarget)}>View details</button>
          <button className="save" type="button" data-save={id} aria-pressed={isSaved} aria-label={isSaved ? 'Saved ✓ — remove ' + name + ' from shortlist' : 'Save + ' + name + ' to shortlist'} onClick={() => onToggleSave(id)}>
            {isSaved ? 'Saved ✓' : 'Save +'}
          </button>
        </div>
      </div>
    </article>
  )
}

export function EmptyCatalog({ savedOnly, savedCount, onReset }: EmptyCatalogProps) {
  const emptyShortlist = savedOnly && savedCount === 0
  return (
    <div className="empty">
      <h3>{emptyShortlist ? 'Your shortlist is empty' : 'No matching products'}</h3>
      <p>{emptyShortlist ? 'Save products from the catalog to compare your selection later.' : 'Try clearing the search or category selection.'}</p>
      <button className="details" data-reset type="button" onClick={onReset}>{savedOnly ? 'Browse all products' : 'Reset filters'}</button>
    </div>
  )
}

export function ProductDialog({ product, isSaved, onToggleSave, onClose }: ProductDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (product && dialog && !dialog.open) {
      dialog.showModal()
      closeRef.current?.focus()
    }
  }, [product])

  const close = () => dialogRef.current?.close()
  return (
    <dialog ref={dialogRef} id="modal" aria-labelledby="modal-title" onClose={onClose} onClick={event => { if (event.target === dialogRef.current) close() }}>
      <div className="dialog-inner">
        <div className="dialog-top">
          <div>
            <p id="modal-code" className="code">{product ? `${product.id} / ${product.type}` : ''}</p>
            <h2 id="modal-title">{product?.name || ''}</h2>
          </div>
          <button ref={closeRef} id="close" className="close" type="button" aria-label="Close product details" onClick={close}>×</button>
        </div>
        <p id="modal-desc">{product?.desc}</p>
        <dl id="modal-facts" className="facts">
          {product && ([
            ['Category', product.type],
            ['Form', product.form],
            ['Material family', product.material]
          ] as const).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <p className="small">Illustrative product profile. Confirm actual grades, standards, dimensions and certifications with the supplier before purchase.</p>
        <button className="details" id="modal-save" type="button" aria-pressed={isSaved} onClick={() => { if (product) onToggleSave(product.id) }}>
          {isSaved ? 'Remove from shortlist' : 'Add to shortlist'}
        </button>
      </div>
    </dialog>
  )
}

export function Footer() {
  return (
    <footer><div className="shell">
      <span>Material Index · An original frontend demo</span>
      <span>Illustrative data only — not a quotation or engineering specification.</span>
    </div></footer>
  )
}
