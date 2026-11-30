import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, Fuel, Gauge, SlidersHorizontal } from 'lucide-react'
import './Catalog.css'

type Vehicle = { id: number; brand: string; name: string; year: number; mileage: number; type: '0 km' | 'Usado'; fuel: string }
const vehicles: Vehicle[] = [
  {id:1,brand:'Nissan',name:'Nissan Sentra Advance CVT',year:2021,mileage:39000,type:'Usado',fuel:'Nafta'},
  {id:2,brand:'Ford',name:'Ford Maverick XLT',year:2026,mileage:0,type:'0 km',fuel:'Nafta'},
  {id:3,brand:'Jeep',name:'Jeep Renegade 1.3T Sport',year:2026,mileage:0,type:'0 km',fuel:'Nafta'},
  {id:4,brand:'Ford',name:'Ford Fiesta Kinetic Design',year:2018,mileage:68000,type:'Usado',fuel:'Nafta'},
  {id:5,brand:'Volkswagen',name:'Volkswagen Taos Comfortline',year:2025,mileage:0,type:'0 km',fuel:'Nafta'},
  {id:6,brand:'Toyota',name:'Toyota Corolla XEi CVT',year:2025,mileage:0,type:'0 km',fuel:'Nafta'},
  {id:7,brand:'Chevrolet',name:'Chevrolet Tracker LTZ',year:2025,mileage:0,type:'0 km',fuel:'Nafta'},
  {id:8,brand:'Renault',name:'Renault Duster Iconic 1.3T',year:2022,mileage:58000,type:'Usado',fuel:'Nafta'},
]
const imageFor = (id: number) => `/vehiculos/ejemplo-${id}.webp`
const km = (n: number) => `${new Intl.NumberFormat('es-AR').format(n)} km`
type Filters = { type: string; brand: string; year: string }
const empty: Filters = {type:'Todos', brand:'', year:''}

export function Catalog() {
  const [draft,setDraft] = useState<Filters>(empty)
  const [filters,setFilters] = useState<Filters>(empty)
  const [sort,setSort] = useState('recent')
  const [filtersOpen,setFiltersOpen] = useState(false)
  const results = useMemo(() => vehicles.filter(v => (filters.type === 'Todos' || v.type === filters.type) && (!filters.brand || v.brand === filters.brand) && (!filters.year || String(v.year) === filters.year)).sort((a,b) => sort === 'oldest' ? a.year-b.year : b.year-a.year), [filters,sort])
  const brands = [...new Set(vehicles.map(v=>v.brand))].sort()
  const years = [...new Set(vehicles.map(v=>v.year))].sort((a,b)=>b-a)
  return <section className="catalog-page" aria-labelledby="catalog-title">
    <div className="catalog-wrap">
      <div className="catalog-heading"><div><p>NUESTROS VEHÍCULOS</p><h1 id="catalog-title">Catálogo de vehículos</h1><span>Encontrá el auto que se adapta a tus necesidades.</span></div></div>
      <p className="demo-note">Vehículos e imágenes de ejemplo. Información sujeta a confirmación.</p>
      <button className="filter-toggle" type="button" aria-expanded={filtersOpen} aria-controls="catalog-filters" onClick={()=>setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={20}/> {filtersOpen?'Ocultar filtros':'Filtrar vehículos'}</button>
      <div className="catalog-layout">
        <aside className={`filter-panel ${filtersOpen?'filter-open':''}`} id="catalog-filters">
          <h2><SlidersHorizontal aria-hidden="true"/> Filtrar vehículos</h2>
          <form onSubmit={e=>{e.preventDefault();setFilters({...draft});setFiltersOpen(false)}}>
            <fieldset><legend>Tipo</legend>{['Todos','0 km','Usado'].map(type=><label className="radio-row" key={type}><input type="radio" name="tipo" checked={draft.type===type} onChange={()=>setDraft({...draft,type})}/><span>{type==='Usado'?'Usados':type}</span></label>)}</fieldset>
            <label className="filter-label" htmlFor="marca">Marca</label><select id="marca" value={draft.brand} onChange={e=>setDraft({...draft,brand:e.target.value})}><option value="">Todas las marcas</option>{brands.map(b=><option key={b}>{b}</option>)}</select>
            <label className="filter-label" htmlFor="ano">Año</label><select id="ano" value={draft.year} onChange={e=>setDraft({...draft,year:e.target.value})}><option value="">Todos los años</option>{years.map(y=><option key={y} value={y}>{y}</option>)}</select>
            <button className="apply-filters" type="submit"><SlidersHorizontal size={19}/> Aplicar filtros</button>
            <button className="clear-filters" type="button" onClick={()=>{setDraft(empty);setFilters(empty)}}>Limpiar filtros</button>
          </form>
        </aside>
        <div className="catalog-results"><div className="results-bar"><strong aria-live="polite">{results.length} {results.length===1?'vehículo encontrado':'vehículos encontrados'}</strong><label>Ordenar por: <select value={sort} onChange={e=>setSort(e.target.value)}><option value="recent">Más recientes</option><option value="oldest">Más antiguos</option></select></label></div>
          {results.length ? <div className="vehicle-grid">{results.map(v=><article className="vehicle-card" key={v.id}>
            <img src={imageFor(v.id)} alt={`Imagen ilustrativa de ${v.name}`} loading="lazy" width="288" height="135"/>
            <div className="vehicle-body"><h3>{v.name}</h3><div className="vehicle-specs"><span><CalendarDays size={15}/>{v.year}</span><span><Gauge size={15}/>{km(v.mileage)}</span><span><Fuel size={15}/>{v.fuel}</span></div><a className="details-link" href={`#vehiculo/${v.id}`}>Ver detalles <ArrowRight size={16}/></a></div>
          </article>)}</div> : <div className="empty-results"><h2>No encontramos vehículos</h2><p>Probá con otros filtros para ver más opciones.</p><button type="button" onClick={()=>{setDraft(empty);setFilters(empty)}}>Limpiar filtros</button></div>}
        </div>
      </div>
    </div>
  </section>
}
export function VehicleDetail({id}:{id:string}) {
  const vehicle=vehicles.find(v=>String(v.id)===id)
  if(!vehicle) return <section className="detail-page"><h1>Vehículo no encontrado</h1><a className="back-link" href="#catalogo">Volver al catálogo</a></section>
  return <section className="detail-page"><div className="detail-wrap"><a className="back-link" href="#catalogo"><ArrowLeft size={18}/> Volver al catálogo</a><div className="detail-grid"><div><img className="detail-image" src={imageFor(vehicle.id)} alt={`Imagen ilustrativa de ${vehicle.name}`}/><p className="detail-note">Imagen ilustrativa. La galería se completará con las fotos reales.</p></div><div className="detail-info"><p className="detail-kicker">VEHÍCULO DE EJEMPLO</p><h1>{vehicle.name}</h1><p>Consultanos por disponibilidad y características.</p><dl><div><dt>Año</dt><dd>{vehicle.year}</dd></div><div><dt>Kilometraje</dt><dd>{km(vehicle.mileage)}</dd></div><div><dt>Combustible</dt><dd>{vehicle.fuel}</dd></div><div><dt>Condición</dt><dd>{vehicle.type}</dd></div></dl><a className="detail-contact" href="https://www.instagram.com/laesquina.automotores/" target="_blank" rel="noreferrer">Consultar por Instagram</a></div></div></div></section>
}
