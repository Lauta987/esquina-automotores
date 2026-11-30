import { useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import './App.css'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="site" id="inicio">
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <header className="header">
        <nav className="navbar" aria-label="Navegación principal">
          <a className="brand" href="#inicio" aria-label="La Esquina Automotores, inicio" onClick={() => setMenuOpen(false)}>
            <img src="/logo-la-esquina.webp" alt="" width="1885" height="289" />
          </a>
          <div className={`nav-links ${menuOpen ? 'is-open' : ''}`} id="menu-principal">
            {links.map((link, index) => (
              <a key={link.label} href={link.href} className={index === 0 ? 'active' : ''} onClick={() => setMenuOpen(false)}>{link.label}</a>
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
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow">COMPRA <span>·</span> VENTA</p>
            <h1 id="hero-title">El auto que buscás,<br />encontralo en <br /><em>La Esquina.</em></h1>
            <p className="hero-description">Amplia selección de vehículos y asesoramiento personalizado para encontrar tu próximo auto.</p>
            <a className="primary-button" href="#catalogo">VER CATÁLOGO <ArrowRight size={22} aria-hidden="true" /></a>
          </div>
        </section>
        <section className="coming" id="catalogo"><p>PRÓXIMAMENTE</p><h2>Catálogo de vehículos</h2><span>Estamos preparando nuestro catálogo.</span></section>
        <section className="coming" id="servicios"><p>PRÓXIMAMENTE</p><h2>Nuestros servicios</h2><span>Pronto vas a conocer todas nuestras opciones.</span></section>
        <section className="coming" id="contacto"><p>CONTACTO</p><h2>Hablemos de tu próximo auto</h2><a href="https://www.instagram.com/laesquina.automotores/" target="_blank" rel="noreferrer">Seguinos en Instagram</a></section>
      </main>
    </div>
  )
}

export default App
