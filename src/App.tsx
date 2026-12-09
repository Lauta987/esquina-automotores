import { useEffect, useState } from 'react'
import { Catalog, VehicleDetail } from './Catalog'
import { Services, Contact } from './InfoPages'
import { ArrowRight, Menu, MessageCircle, X } from 'lucide-react'
import { LegalPage } from './Legal'
import './App.css'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hash, setHash] = useState(window.location.hash)
  const [activeSection, setActiveSection] = useState('inicio')
  const detailActive = hash.startsWith('#vehiculo/')
  const legalActive = hash === '#privacidad' || hash === '#terminos'
  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])
  useEffect(() => {
    if (detailActive || legalActive) { window.scrollTo(0, 0); return }
    const section = hash.slice(1)
    if (['inicio', 'catalogo', 'servicios', 'contacto'].includes(section)) {
      requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView())
    }
  }, [hash, detailActive, legalActive])
  useEffect(() => {
    if (detailActive || legalActive) return
    const onScroll = () => {
      const sections = ['inicio', 'catalogo', 'servicios', 'contacto']
      const current = sections.filter(id => {
        const el = document.getElementById(id)
        return el && el.getBoundingClientRect().top <= window.innerHeight * 0.4
      }).pop()
      if (current) setActiveSection(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [detailActive, legalActive])

  return (
    <div className="site" id="inicio">
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <header className="header">
        <nav className="navbar" aria-label="Navegación principal">
          <a className="brand" href="#inicio" aria-label="La Esquina Automotores, inicio" onClick={() => setMenuOpen(false)}>
            <img src="/logo-la-esquina.webp" alt="" width="1885" height="289" />
          </a>
          <div className={`nav-links ${menuOpen ? 'is-open' : ''}`} id="menu-principal">
            {links.map((link) => (
              <a key={link.label} href={link.href} className={(detailActive ? link.href === '#catalogo' : link.href === `#${activeSection}`) ? 'active' : ''} onClick={() => setMenuOpen(false)}>{link.label}</a>
            ))}
            <a className="mobile-contact" href="https://www.instagram.com/laesquina.automotores/" target="_blank" rel="noreferrer">Contactar por Instagram</a>
          </div>
          <a className="header-contact" href="https://www.instagram.com/laesquina.automotores/" target="_blank" rel="noreferrer">Contactar por Instagram</a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="menu-principal" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>
      </header>
      <main id="contenido">
        {detailActive ? <VehicleDetail id={hash.split('/')[1]} /> : legalActive ? <LegalPage page={hash.slice(1) as 'privacidad' | 'terminos'} /> : <><section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow">COMPRA <span>·</span> VENTA</p>
            <h1 id="hero-title">El auto que buscás,<br />encontralo en <br /><em>La Esquina.</em></h1>
            <p className="hero-description">Amplia selección de vehículos y asesoramiento personalizado para encontrar tu próximo auto.</p>
            <a className="primary-button" href="#catalogo">VER CATÁLOGO <ArrowRight size={22} aria-hidden="true" /></a>
          </div>
        </section>
        <div id="catalogo"><Catalog /></div>
        <div id="servicios"><Services /></div>
        <div id="contacto"><Contact /></div></>}

      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} La Esquina Automotores</span>
        <span className="footer-credit">Sitio web desarrollado por <a className="footer-credit-link" href="https://innovadev.com.ar/" target="_blank" rel="noreferrer">INNOVA<img src="/innova-mark.png" alt="" width="18" height="18" /></a></span>
        <nav aria-label="Información legal">
          <a href="#privacidad">Política de privacidad</a>
          <a href="#terminos">Términos y condiciones</a>
        </nav>
      </footer>
      <a className="floating-contact" href="https://wa.me/5493364634918" target="_blank" rel="noopener noreferrer" aria-label="Escribinos por WhatsApp" title="Escribinos por WhatsApp">
        <MessageCircle aria-hidden="true" size={27} />
      </a>
    </div>
  )
}

export default App
