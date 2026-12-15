import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, CarFront, Gauge, SlidersHorizontal } from 'lucide-react'
import './Catalog.css'

type Vehicle = { id: number; brand: string; name: string; year: number; price: number; priceNote?: string; mileage: number | null; type: 'Usado'; fuel: string; images?: string[] }
const vehicles: Vehicle[] = [
  {id:1,brand:'Citroën',name:'Citroën C3 Picasso',year:2014,price:12300000,mileage:106000,type:'Usado',fuel:'A confirmar',images:['/vehicles/c3-picasso-2014-1.webp','/vehicles/c3-picasso-2014-2.webp','/vehicles/c3-picasso-2014-3.webp','/vehicles/c3-picasso-2014-4.webp','/vehicles/c3-picasso-2014-5.webp']},
  {id:2,brand:'Renault',name:'Renault Sandero Stepway Dynamique',year:2016,price:15300000,mileage:140000,type:'Usado',fuel:'A confirmar',images:['/vehicles/sandero-stepway-dynamique-2016-1.webp','/vehicles/sandero-stepway-dynamique-2016-2.webp','/vehicles/sandero-stepway-dynamique-2016-3.webp','/vehicles/sandero-stepway-dynamique-2016-4.webp']},
  {id:3,brand:'Ford',name:'Ford Fiesta SE',year:2017,price:17000000,mileage:115000,type:'Usado',fuel:'A confirmar',images:['/vehicles/ford-fiesta-se-2017-1.webp','/vehicles/ford-fiesta-se-2017-2.webp','/vehicles/ford-fiesta-se-2017-3.webp','/vehicles/ford-fiesta-se-2017-4.webp','/vehicles/ford-fiesta-se-2017-5.webp']},
  {id:4,brand:'Ford',name:'Ford Ranger V6 3.0 XLS',year:2023,price:60000000,mileage:38000,type:'Usado',fuel:'A confirmar',images:['/vehicles/ford-ranger-v6-30-xls-2023-1.webp','/vehicles/ford-ranger-v6-30-xls-2023-2.webp','/vehicles/ford-ranger-v6-30-xls-2023-3.webp','/vehicles/ford-ranger-v6-30-xls-2023-4.webp']},
  {id:5,brand:'Audi',name:'Audi A3 1.4 TFSI Turbo',year:2011,price:19500000,mileage:190000,type:'Usado',fuel:'A confirmar',images:['/vehicles/audi-a3-14-tfsi-turbo-2011-1.webp','/vehicles/audi-a3-14-tfsi-turbo-2011-2.webp','/vehicles/audi-a3-14-tfsi-turbo-2011-3.webp','/vehicles/audi-a3-14-tfsi-turbo-2011-4.webp','/vehicles/audi-a3-14-tfsi-turbo-2011-5.webp']},
  {id:6,brand:'Ford',name:'Ford Ka S',year:2017,price:14500000,mileage:130000,type:'Usado',fuel:'A confirmar',images:['/vehicles/ford-ka-s-2017-1.webp','/vehicles/ford-ka-s-2017-2.webp','/vehicles/ford-ka-s-2017-3.webp','/vehicles/ford-ka-s-2017-4.webp','/vehicles/ford-ka-s-2017-5.webp']},
  {id:7,brand:'Ford',name:'Ford Focus 3',year:2020,price:21000000,priceNote:'+ transferencia',mileage:105000,type:'Usado',fuel:'A confirmar',images:['/vehicles/ford-focus-3-2020-1.webp','/vehicles/ford-focus-3-2020-2.webp','/vehicles/ford-focus-3-2020-3.webp','/vehicles/ford-focus-3-2020-4.webp','/vehicles/ford-focus-3-2020-5.webp']},
  {id:8,brand:'Renault',name:'Renault Fluence Confort Plus',year:2015,price:13500000,priceNote:'+ transferencia',mileage:150000,type:'Usado',fuel:'A confirmar',images:['/vehicles/renault-fluence-confort-plus-2015-1.webp','/vehicles/renault-fluence-confort-plus-2015-2.webp','/vehicles/renault-fluence-confort-plus-2015-3.webp','/vehicles/renault-fluence-confort-plus-2015-4.webp']},
  {id:9,brand:'Renault',name:'Renault Sandero Stepway Privilege',year:2018,price:16500000,priceNote:'+ transferencia',mileage:140000,type:'Usado',fuel:'A confirmar',images:['/vehicles/renault-sandero-stepway-privilege-2018-1.webp','/vehicles/renault-sandero-stepway-privilege-2018-2.webp','/vehicles/renault-sandero-stepway-privilege-2018-3.webp','/vehicles/renault-sandero-stepway-privilege-2018-4.webp','/vehicles/renault-sandero-stepway-privilege-2018-5.webp']},
  {id:10,brand:'Chevrolet',name:'Chevrolet Cruze LTZ Plus AT',year:2017,price:19500000,priceNote:'+ transferencia',mileage:120000,type:'Usado',fuel:'A confirmar',images:['/vehicles/chevrolet-cruze-ltz-plus-at-2017-1.webp','/vehicles/chevrolet-cruze-ltz-plus-at-2017-2.webp','/vehicles/chevrolet-cruze-ltz-plus-at-2017-3.webp','/vehicles/chevrolet-cruze-ltz-plus-at-2017-4.webp']},
  {id:11,brand:'Peugeot',name:'Peugeot 208 Style Automático',year:2024,price:24800000,priceNote:'+ transferencia',mileage:50000,type:'Usado',fuel:'A confirmar',images:['/vehicles/peugeot-208-style-automatico-2024-1.webp','/vehicles/peugeot-208-style-automatico-2024-2.webp','/vehicles/peugeot-208-style-automatico-2024-3.webp','/vehicles/peugeot-208-style-automatico-2024-4.webp']},
  {id:12,brand:'Volkswagen',name:'Volkswagen Golf TSI Bluemotion Automático',year:2017,price:24800000,priceNote:'+ transferencia',mileage:136000,type:'Usado',fuel:'A confirmar',images:['/vehicles/volkswagen-golf-tsi-bluemotion-automatico-2017-1.webp','/vehicles/volkswagen-golf-tsi-bluemotion-automatico-2017-2.webp','/vehicles/volkswagen-golf-tsi-bluemotion-automatico-2017-3.webp','/vehicles/volkswagen-golf-tsi-bluemotion-automatico-2017-4.webp']},
  {id:13,brand:'Nissan',name:'Nissan Kicks Exclusive Automática',year:2018,price:24000000,priceNote:'+ transferencia',mileage:135000,type:'Usado',fuel:'A confirmar',images:['/vehicles/nissan-kicks-exclusive-automatico-2018-1.webp','/vehicles/nissan-kicks-exclusive-automatico-2018-2.webp','/vehicles/nissan-kicks-exclusive-automatico-2018-3.webp','/vehicles/nissan-kicks-exclusive-automatico-2018-4.webp','/vehicles/nissan-kicks-exclusive-automatico-2018-5.webp']},
  {id:14,brand:'Honda',name:'Honda City con GNC',year:2015,price:14800000,priceNote:'+ transferencia',mileage:150000,type:'Usado',fuel:'GNC',images:['/vehicles/honda-city-gnc-2015-1.webp','/vehicles/honda-city-gnc-2015-2.webp','/vehicles/honda-city-gnc-2015-3.webp','/vehicles/honda-city-gnc-2015-4.webp']},
]
const price = (n: number) => `$${new Intl.NumberFormat('es-AR').format(n)}`
const mileage = (n: number | null) => n === null ? 'A confirmar' : `${new Intl.NumberFormat('es-AR').format(n)} km`
type Filters = { type: string; brand: string; yearMin: string; yearMax: string; mileageMin: string; mileageMax: string }
const empty: Filters = {type:'Todos', brand:'', yearMin:'', yearMax:'', mileageMin:'', mileageMax:''}

export function Catalog() {
  const [draft,setDraft] = useState<Filters>(empty)
  const [filters,setFilters] = useState<Filters>(empty)
  const [sort,setSort] = useState('recent')
  const [filtersOpen,setFiltersOpen] = useState(false)
  const results = useMemo(() => vehicles.filter(v => (filters.type === 'Todos' || v.type === filters.type) && (!filters.brand || v.brand === filters.brand) && (!filters.yearMin || v.year >= Number(filters.yearMin)) && (!filters.yearMax || v.year <= Number(filters.yearMax)) && (!filters.mileageMin || (v.mileage !== null && v.mileage >= Number(filters.mileageMin))) && (!filters.mileageMax || (v.mileage !== null && v.mileage <= Number(filters.mileageMax)))).sort((a,b) => sort === 'oldest' ? a.year-b.year : b.year-a.year), [filters,sort])
  const brands = [...new Set(vehicles.map(v=>v.brand))].sort()
  return <section className="catalog-page" aria-labelledby="catalog-title">
    <div className="catalog-wrap">
      <header className="catalog-banner">
        <div className="catalog-banner-copy"><p>CATÁLOGO OFICIAL</p><h1 id="catalog-title">NUESTROS <em>VEHÍCULOS</em></h1><span>Autos seleccionados, con la confianza de La Esquina Automotores.</span></div>
        <span className="catalog-banner-stripe" aria-hidden="true"/>
      </header>
      <button className="filter-toggle" type="button" aria-expanded={filtersOpen} aria-controls="catalog-filters" onClick={()=>setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={18}/> {filtersOpen?'Ocultar filtros':'Filtrar vehículos'}</button>
      <div className="catalog-layout">
        <aside className={`filter-panel ${filtersOpen?'filter-open':''}`} id="catalog-filters">
          <h2><SlidersHorizontal aria-hidden="true"/> Filtrar vehículos</h2>
          <form onSubmit={e=>{e.preventDefault();setFilters({...draft});setFiltersOpen(false)}}>
            <fieldset><legend>Tipo</legend>{['Todos','0 km','Usado'].map(type=><label className="radio-row" key={type}><input type="radio" name="tipo" checked={draft.type===type} onChange={()=>setDraft({...draft,type})}/><span>{type==='Usado'?'Usados':type}</span></label>)}</fieldset>
            <label className="filter-label" htmlFor="marca">Marca</label><select id="marca" value={draft.brand} onChange={e=>setDraft({...draft,brand:e.target.value})}><option value="">Todas las marcas</option>{brands.map(b=><option key={b}>{b}</option>)}</select>
            <div className="range-filter"><span className="filter-label">Año</span><div className="range-fields"><label><span className="sr-only">Año desde</span><input aria-label="Año desde" inputMode="numeric" type="number" placeholder="Desde" value={draft.yearMin} onChange={e=>setDraft({...draft,yearMin:e.target.value})}/></label><label><span className="sr-only">Año hasta</span><input aria-label="Año hasta" inputMode="numeric" type="number" placeholder="Hasta" value={draft.yearMax} onChange={e=>setDraft({...draft,yearMax:e.target.value})}/></label></div></div>
            <div className="range-filter"><span className="filter-label">Kilometraje</span><div className="range-fields"><label><span className="sr-only">Kilometraje mínimo</span><input aria-label="Kilometraje mínimo" inputMode="numeric" type="number" placeholder="Mínimo" value={draft.mileageMin} onChange={e=>setDraft({...draft,mileageMin:e.target.value})}/></label><label><span className="sr-only">Kilometraje máximo</span><input aria-label="Kilometraje máximo" inputMode="numeric" type="number" placeholder="Máximo" value={draft.mileageMax} onChange={e=>setDraft({...draft,mileageMax:e.target.value})}/></label></div></div>
            <button className="apply-filters" type="submit"><SlidersHorizontal size={17}/> Aplicar filtros</button>
            <button className="clear-filters" type="button" onClick={()=>{setDraft(empty);setFilters(empty)}}>Limpiar filtros</button>
          </form>
        </aside>
        <div className="catalog-results"><div className="results-bar"><strong aria-live="polite"><CarFront size={20}/>{results.length} {results.length===1?'vehículo encontrado':'vehículos encontrados'}</strong><label>Ordenar por: <select value={sort} onChange={e=>setSort(e.target.value)}><option value="recent">Más recientes</option><option value="oldest">Más antiguos</option></select></label></div>
          {results.length ? <div className="vehicle-grid">{results.map(v=><article className="vehicle-card" key={v.id}>
            {v.images?.[0] ? <img src={v.images[0]} alt={`${v.name} ${v.year}`} loading="lazy"/> : <div className="vehicle-image-placeholder" aria-hidden="true"><CarFront size={48}/></div>}
            <div className="vehicle-body"><h3>{v.name}</h3><p className="vehicle-price">{price(v.price)}{v.priceNote && <small className="vehicle-price-note">{v.priceNote}</small>}</p><div className="vehicle-specs"><span><CalendarDays size={15}/>{v.year}</span><span><Gauge size={15}/>{mileage(v.mileage)}</span></div><a className="details-link" href={`#vehiculo/${v.id}`}>Ver detalles <ArrowRight size={16}/></a></div>
          </article>)}</div> : <div className="empty-results"><h2>No encontramos vehículos</h2><p>Probá con otros filtros para ver más opciones.</p><button type="button" onClick={()=>{setDraft(empty);setFilters(empty)}}>Limpiar filtros</button></div>}
        </div>
      </div>
    </div>
  </section>
}
export function VehicleDetail({id}:{id:string}) {
  const vehicle=vehicles.find(v=>String(v.id)===id)
  const [activeImage,setActiveImage]=useState(0)
  if(!vehicle) return <section className="detail-page"><h1>Vehículo no encontrado</h1><a className="back-link" href="#catalogo">Volver al catálogo</a></section>
  return <section className="detail-page"><div className="detail-wrap"><a className="back-link" href="#catalogo"><ArrowLeft size={18}/> Volver al catálogo</a><div className="detail-grid"><div>{vehicle.images?.length ? <div className="detail-gallery"><img className="detail-image" src={vehicle.images[Math.min(activeImage,vehicle.images.length-1)]} alt={`${vehicle.name} ${vehicle.year}`} /><div className="detail-thumbnails">{vehicle.images.map((src,index)=><button type="button" className={index===activeImage?"active":""} key={src} onClick={()=>setActiveImage(index)} aria-label={`Ver foto ${index+1}`} aria-pressed={index===activeImage}><img src={src} alt="" loading="lazy"/></button>)}</div></div> : <div className="detail-image-placeholder" aria-hidden="true"><CarFront size={76}/></div>}</div><div className="detail-info"><p className="detail-kicker">DETALLE DEL VEHÍCULO</p><h1>{vehicle.name}</h1><p>Consultanos por disponibilidad y características.</p><p className="detail-price"><span>{price(vehicle.price)}</span>{vehicle.priceNote && <small className="detail-price-note">{vehicle.priceNote}</small>}</p><dl><div><dt>Año</dt><dd>{vehicle.year}</dd></div><div><dt>Kilometraje</dt><dd>{mileage(vehicle.mileage)}</dd></div><div><dt>Combustible</dt><dd>{vehicle.fuel}</dd></div><div><dt>Condición</dt><dd>{vehicle.type}</dd></div></dl><a className="detail-contact" href={"https://wa.me/5493364634918?text="+encodeURIComponent("Hola, quiero consultar por el "+vehicle.name+" "+vehicle.year+".")} target="_blank" rel="noreferrer">Consultar por WhatsApp</a></div></div></div></section>
}
