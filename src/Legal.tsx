import './Legal.css'

type LegalPageProps = { page: 'privacidad' | 'terminos' }

export function LegalPage({ page }: LegalPageProps) {
  const privacy = page === 'privacidad'
  return (
    <section className="legal-page" aria-labelledby="legal-title">
      <div className="legal-wrap">
        <a className="legal-back" href="#inicio">← Volver al inicio</a>
        <p className="legal-eyebrow">LA ESQUINA AUTOMOTORES</p>
        <h1 id="legal-title">{privacy ? 'Política de privacidad' : 'Términos y condiciones'}</h1>
        <p className="legal-updated">Actualizado el 9 de diciembre de 2026</p>
        {privacy ? <div className="legal-copy">
          <p>En La Esquina Automotores cuidamos la información personal que compartís al consultar por nuestros vehículos o servicios. Esta política explica qué datos se usan y para qué.</p>
          <h2>Quién es responsable</h2>
          <p>El responsable del tratamiento es La Esquina Automotores. Podés contactarnos por <a href="https://wa.me/5493364634918">WhatsApp al +54 9 336 463 4918</a> o por <a href="https://www.instagram.com/laesquina.automotores/" target="_blank" rel="noreferrer">Instagram</a>. Dirección comercial: Av. Savio 1325, San Nicolás.</p>
          <h2>Qué información se recopila</h2>
          <p>El sitio no requiere crear una cuenta. Si completás el formulario de contacto, los datos que ingresás —nombre, teléfono, correo electrónico y consulta— se incorporan al mensaje que se prepara para enviar por WhatsApp. También podés iniciar una consulta desde los enlaces a WhatsApp o Instagram.</p>
          <h2>Para qué se utiliza</h2>
          <p>Usamos esos datos para responder consultas, brindar información sobre vehículos y servicios, y coordinar el contacto o una visita. El formulario no envía los datos a una base de datos de este sitio: al continuar, se abre WhatsApp y el envío queda sujeto al servicio y a las decisiones de la persona usuaria.</p>
          <h2>Servicios de terceros y cookies</h2>
          <p>WhatsApp e Instagram son servicios externos y aplican sus propias políticas de privacidad cuando los utilizás. El sitio no instala cookies propias ni incorpora herramientas de analítica en esta versión. El proveedor de alojamiento puede procesar datos técnicos necesarios para entregar y proteger el sitio, según sus condiciones.</p>
          <h2>Conservación y seguridad</h2>
          <p>La información recibida por los canales de contacto se conserva durante el tiempo necesario para atender la consulta y realizar el seguimiento comercial correspondiente, y se procura protegerla frente a accesos no autorizados. No la vendemos ni la cedemos para publicidad de terceros.</p>
          <h2>Tus derechos</h2>
          <p>Podés solicitar acceso, actualización, rectificación o supresión de tus datos escribiéndonos por los canales de contacto indicados arriba. La Agencia de Acceso a la Información Pública, autoridad de control de la Ley 25.326, recibe denuncias y reclamos relacionados con la protección de datos personales. <a href="https://www.argentina.gob.ar/aaip/datospersonales/derechos" target="_blank" rel="noreferrer">Conocé tus derechos</a>.</p>
          <h2>Cambios a esta política</h2>
          <p>Podemos actualizar esta política si cambian el sitio o las formas de contacto. La versión vigente estará disponible en esta página con su fecha de actualización.</p>
        </div> : <div className="legal-copy">
          <p>Este sitio presenta información general sobre vehículos y servicios ofrecidos por La Esquina Automotores, con fines informativos y de contacto.</p>
          <h2>Información de vehículos</h2>
          <p>La disponibilidad, el kilometraje, el equipamiento, el estado y los precios pueden cambiar. Las imágenes y descripciones son orientativas; confirmá por WhatsApp o Instagram la información vigente y las condiciones de cada operación antes de tomar una decisión.</p>
          <h2>Consultas y operaciones</h2>
          <p>Enviar una consulta desde este sitio no constituye una reserva, oferta vinculante ni aceptación de compra. La operación, su precio final, documentación, transferencia y demás condiciones deben acordarse directamente con La Esquina Automotores.</p>
          <h2>Uso del sitio</h2>
          <p>Te comprometés a utilizar el sitio de forma lícita y a no interferir con su funcionamiento. Los contenidos, fotografías, marcas y elementos visuales pertenecen a sus titulares y no deben reproducirse sin autorización.</p>
          <h2>Enlaces externos</h2>
          <p>El sitio puede enlazar a servicios de terceros como WhatsApp e Instagram. El uso de esos servicios se rige por sus propios términos y políticas.</p>
          <h2>Contacto</h2>
          <p>Para consultas sobre estos términos, escribinos por <a href="https://wa.me/5493364634918">WhatsApp al +54 9 336 463 4918</a> o visitá <a href="https://www.instagram.com/laesquina.automotores/" target="_blank" rel="noreferrer">nuestro Instagram</a>.</p>
        </div>}
      </div>
    </section>
  )
}
