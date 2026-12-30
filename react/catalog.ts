export const categories = ['All products', 'Tubular', 'Flat products', 'Sections'] as const
export type Category = typeof categories[number]
export type ProductCategory = Exclude<Category, 'All products'>
export type ProductId = `MI-${number}`
export type SortOrder = 'featured' | 'az' | 'za'

export interface Product {
  readonly id: ProductId
  readonly name: string
  readonly type: ProductCategory
  readonly shape: 'tube' | 'sheet' | 'section'
  readonly form: string
  readonly material: string
  readonly desc: string
}

export interface CatalogSelection {
  category?: Category
  query?: string
  sort?: SortOrder
  savedOnly?: boolean
  saved?: ReadonlySet<ProductId>
}

export function isSortOrder(value: string): value is SortOrder {
  return value === 'featured' || value === 'az' || value === 'za'
}

export const products: readonly Product[] = [
  {id:'MI-01',name:'Seamless carbon steel tube',type:'Tubular',shape:'tube',form:'Round tube',material:'Carbon steel',desc:'A tubular concept suitable for exploring industrial piping applications.'},
  {id:'MI-02',name:'Precision steel tube',type:'Tubular',shape:'tube',form:'Round tube',material:'Steel',desc:'A refined tubular product entry for machine components and fabrication.'},
  {id:'MI-03',name:'Hot-rolled steel plate',type:'Flat products',shape:'sheet',form:'Plate',material:'Carbon steel',desc:'A flat product entry for fabrication, structures and processing.'},
  {id:'MI-04',name:'Stainless steel sheet',type:'Flat products',shape:'sheet',form:'Sheet',material:'Stainless steel',desc:'A sheet product entry for projects requiring a corrosion-conscious material choice.'},
  {id:'MI-05',name:'Wide-flange beam',type:'Sections',shape:'section',form:'H section',material:'Structural steel',desc:'A structural section entry for framing and general construction concepts.'},
  {id:'MI-06',name:'Structural I-section',type:'Sections',shape:'section',form:'I section',material:'Structural steel',desc:'A beam entry for comparing common structural product forms.'}
]

// Derive the visible catalog from state without mutating the source array.
export function selectProducts({ category = categories[0], query = '', sort = 'featured', savedOnly = false, saved = new Set<ProductId>() }: CatalogSelection = {}): Product[] {
  const term = query.trim().toLowerCase()
  const matches = products.filter(product => (category === categories[0] || product.type === category) && (!savedOnly || saved.has(product.id)) && [product.id, product.name, product.type, product.material, product.form, product.desc].join(' ').toLowerCase().includes(term))
  if (sort === 'az') matches.sort((a, b) => a.name.localeCompare(b.name))
  if (sort === 'za') matches.sort((a, b) => b.name.localeCompare(a.name))
  return matches
}

// Always return a new Set so React can detect the updated state.
export function toggleSaved(saved: ReadonlySet<ProductId>, id: ProductId): Set<ProductId> {
  const next = new Set(saved)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  return next
}
