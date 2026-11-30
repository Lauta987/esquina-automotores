import { useState, type FormEvent } from 'react'
import { ArrowRight, CarFront, CircleDollarSign, RefreshCw, ShieldCheck, Camera, Mail, Clock3, MapPin, MessageCircle, Send } from 'lucide-react'
import './InfoPages.css'

const services = [
  {title:'0 km y usados',description:'Opciones multimarca para distintas necesidades, estilos y presupuestos.',icon:CarFront,href:'#catalogo'},
  {title:'Financiación',description:'Alternativas pensadas para que puedas avanzar con una cuota a tu medida.',icon:CircleDollarSign,href:'#contacto'},
  {title:'Compra y consignación',description:'Compramos tu auto o te acompañamos para venderlo de forma simple.',icon:RefreshCw,href:'#contacto'},
  {title:'Atención personalizada',description:'Asesoramiento directo y cercano durante todo el proceso de compra.',icon:ShieldCheck,href:'#contacto'},
]
export function Services() {
  return <section className="info-page services-page"><div className="info-wrap services-layout">
    <div className="services-intro"><p className="info-kicker">NUESTROS SERVICIOS</p><h1>Más simple.<br/>Más seguro.<br/><span>Más cerca.</span></h1><p>Te ofrecemos soluciones integrales para que comprar, vender o renovar tu auto sea una experiencia fácil y confiable.</p></div>
    <div className="services-list">{services.map(({title,description,icon:Icon,href},i)=><a className="service-card" href={href} key={title}><span className="service-icon"><Icon aria-hidden="true"/></span><span className="service-number">{String(i+1).padStart(2,'0')}</span><span className="service-content"><strong>{title}</strong><span>{description}</span></span><span className="service-arrow"><ArrowRight aria-hidden="true"/></span></a>)}</div>
  </div></section>
}
export function Contact() {
  const [name,setName]=useState('')
  const [phone,setPhone]=useState('')
  const [email,setEmail]=useState('')
  const [message,setMessage]=useState('')
  function handleSubmit(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    const subject=encodeURIComponent('Consulta desde la web de La Esquina Automotores')
    const body=encodeURIComponent(`Nombre: ${name}\nTeléfono: ${phone}\nCorreo: ${email}\n\nConsulta:\n${message}`)
    window.location.href=`mailto:laesquinaautomotores@gmail.com?subject=${subject}&body=${body}`
  }
  return <section className="info-page contact-page"><div className="info-wrap"><p className="info-kicker">CONTACTO</p><div className="contact-layout">
    <div className="contact-intro"><h1>Hablemos de<br/>tu <span>próximo auto</span></h1><p>Estamos para asesorarte, resolver tus dudas y ayudarte a encontrar el vehículo ideal.</p>
      <div className="contact-items">
        <a className="contact-row contact-dark" href="https://wa.me/5493364634918" target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true"/><div><strong>Escribinos por WhatsApp</strong><small>+54 9 336 463 4918</small></div><span className="contact-arrow"><ArrowRight aria-hidden="true"/></span></a>
        <a className="contact-row" href="https://www.instagram.com/laesquina.automotores/" target="_blank" rel="noreferrer"><Camera aria-hidden="true"/><div><strong>Seguinos en Instagram</strong><small>Novedades, ingresos y oportunidades.</small></div><span className="contact-arrow"><ArrowRight/></span></a>
        <a className="contact-row" href="mailto:laesquinaautomotores@gmail.com"><Mail aria-hidden="true"/><div><strong>Envianos un correo</strong><small>laesquinaautomotores@gmail.com</small></div><span className="contact-arrow"><ArrowRight/></span></a>
        <div className="contact-row contact-hours"><Clock3 aria-hidden="true"/><div><strong>Horarios de atención</strong><small>Lun a vie: 09:00 a 13:00 y 17:00 a 20:00 h<br/>Sáb: 09:00 a 13:00 h</small></div></div>
        <div className="contact-row"><MapPin aria-hidden="true"/><div><strong>Nuestra dirección</strong><small>Av. Savio 1325, San Nicolás</small></div></div>
      </div><p className="contact-disclaimer">Dirección, horarios y correo según la referencia; pendientes de confirmación.</p>
    </div>
    <form className="contact-form" onSubmit={handleSubmit}><h2>Envianos tu consulta</h2><p>Completá el formulario y prepará tu consulta por correo.</p><div className="form-grid">
      <label><span>Nombre y apellido</span><input required autoComplete="name" placeholder="Nombre y apellido" value={name} onChange={e=>setName(e.target.value)}/></label>
      <label><span>Teléfono</span><input required type="tel" autoComplete="tel" placeholder="Teléfono" value={phone} onChange={e=>setPhone(e.target.value)}/></label>
      <label className="form-full"><span>Correo electrónico</span><input required type="email" autoComplete="email" placeholder="Correo electrónico" value={email} onChange={e=>setEmail(e.target.value)}/></label>
      <label className="form-full"><span>Tu consulta</span><textarea required rows={5} placeholder="Tu consulta..." value={message} onChange={e=>setMessage(e.target.value)}/></label>
    </div><button type="submit"><Send size={21}/> Preparar correo</button><small>Se abrirá tu aplicación de correo para revisar y enviar el mensaje.</small></form>
  </div></div></section>
}
