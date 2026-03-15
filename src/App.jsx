const services = [
  {
    title: 'Mantenimiento de PC',
    text: 'Diagnóstico, limpieza física, optimización de sistema, respaldo de datos y soporte preventivo para alargar la vida útil de tus equipos.',
  },
  {
    title: 'Desarrollo de Páginas Web',
    text: 'Diseño y construcción de sitios web modernos, responsivos y orientados a resultados, adaptados a la identidad de tu marca.',
  },
  {
    title: 'Automatización de Procesos',
    text: 'Implementamos soluciones para reducir tareas manuales, integrar herramientas y mejorar la productividad de tu negocio.',
  },
]

const benefits = [
  'Atención rápida y soporte personalizado.',
  'Soluciones adaptadas para personas, pymes y equipos empresariales.',
  'Arquitectura escalable para crecer sin rehacer todo desde cero.',
  'Buenas prácticas de seguridad, rendimiento y accesibilidad.',
]

export default function App() {
  return (
    <div className="site">
      <header className="header">
        <div className="container nav">
          <a className="logo" href="#inicio">
            MTC
          </a>
          <nav className="menu" aria-label="Principal">
            <a href="#servicios">Servicios</a>
            <a href="#proceso">Proceso</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="container hero-grid">
            <div>
              <p className="tag">Soluciones tecnológicas confiables</p>
              <h1>Impulsamos tu negocio con soporte, web y automatización</h1>
              <p className="lead">
                En MTC ayudamos a personas y empresas a mejorar su operación
                diaria con servicios técnicos de calidad, páginas web
                profesionales y automatización inteligente.
              </p>
              <a href="#contacto" className="btn">
                Solicitar asesoría
              </a>
            </div>
            <div className="hero-card" aria-hidden="true">
              <h2>MTC</h2>
              <p>Tu aliado en mantenimiento, desarrollo digital y eficiencia operativa.</p>
            </div>
          </div>
        </section>

        <section className="section" id="servicios">
          <div className="container">
            <h2 className="section-title">Nuestros Servicios</h2>
            <div className="cards">
              {services.map((service) => (
                <article className="card" key={service.title}>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt" id="proceso">
          <div className="container split">
            <div>
              <h2 className="section-title">¿Cómo trabajamos?</h2>
              <ol className="steps">
                <li>Analizamos tu necesidad y definimos objetivos claros.</li>
                <li>Diseñamos una propuesta técnica y plan de ejecución.</li>
                <li>Implementamos, probamos y entregamos con acompañamiento.</li>
              </ol>
            </div>
            <div>
              <h2 className="section-title">¿Por qué elegir MTC?</h2>
              <ul className="list">
                {benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="contacto">
          <div className="container contact">
            <h2 className="section-title">Contacto</h2>
            <p>
              Escríbenos para cotizar mantenimiento de equipos, tu próxima
              página web o la automatización de tus procesos.
            </p>
            <div className="contact-links">
              <a
                href="https://wa.me/573127197930"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp: +57 312 719 7930
              </a>
              <a href="tel:+573127197930">Llámanos: +57 312 719 7930</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} MTC. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
