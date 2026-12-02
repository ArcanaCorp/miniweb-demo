import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  MessageCircle,
  MoveUpRight,
  Phone,
  Sparkles,
} from "lucide-react";

function DemoBar() {
  return (
    <div className="demo-ribbon">
      <span />
      CONCEPTO DIGITAL · DEMOSTRACIÓN NO OFICIAL
      <Link href="/">Volver al catálogo <ArrowUpRight size={13} /></Link>
    </div>
  );
}

function Navigation({ company, whatsapp }) {
  return (
    <header className="experience-nav">
      <Link href="/" className="experience-brand">
        <span className="experience-brand-mark">{company.name.slice(0, 1)}</span>
        <span>
          <strong>{company.name}</strong>
          <small>{company.city} · {company.region}</small>
        </span>
      </Link>
      <nav aria-label="Navegación de la propuesta">
        <a href="#experiencia">Experiencia</a>
        <a href="#servicios">Servicios</a>
        <a href="#contacto">Contacto</a>
      </nav>
      <a className="experience-nav-cta" href={whatsapp || "#contacto"}>
        Contactar <ArrowUpRight size={15} />
      </a>
    </header>
  );
}

function Contact({ company, whatsapp, map }) {
  return (
    <section className="experience-contact" id="contacto">
      <div className="experience-contact-copy">
        <span className="layout-kicker">EL SIGUIENTE PASO</span>
        <h2>Hablemos de <em>lo que necesitas.</em></h2>
        <p>Una conversación puede ser el inicio de algo extraordinario.</p>
      </div>
      <div className="experience-contact-actions">
        {whatsapp && (
          <a className="contact-primary" href={whatsapp} target="_blank" rel="noreferrer">
            <MessageCircle size={17} /> Escribir por WhatsApp <ArrowUpRight size={16} />
          </a>
        )}
        {map && (
          <a className="contact-secondary" href={map} target="_blank" rel="noreferrer">
            <MapPin size={17} /> Ver ubicación <ArrowUpRight size={15} />
          </a>
        )}
        {!whatsapp && !map && (
          <a className="contact-secondary" href="https://arcanacorp.dev" target="_blank" rel="noreferrer">
            Solicitar información <ArrowUpRight size={15} />
          </a>
        )}
        {company.external && (
          <a className="contact-secondary" href={company.external} target="_blank" rel="noreferrer">
            Sitio o perfil actual <ArrowUpRight size={15} />
          </a>
        )}
      </div>
    </section>
  );
}

function Gallery({ company, variant = "standard" }) {
  if (!company.gallery?.length) return null;

  return (
    <section className={"experience-gallery gallery-" + variant}>
      <div className="gallery-heading">
        <span className="layout-kicker">REFERENCIAS VISUALES</span>
        <h2>Un universo <em>por descubrir.</em></h2>
        <p>Imágenes ilustrativas para explorar una posible dirección visual.</p>
      </div>
      <div className="experience-gallery-grid">
        {company.gallery.map((image, index) => (
          <figure key={image}>
            <img src={image} alt={"Referencia visual " + (index + 1) + " para " + company.category} loading="lazy" />
            <figcaption>REFERENCIA · {String(index + 1).padStart(2, "0")}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function ServicesList({ company, mode = "rows" }) {
  return (
    <div className={"experience-services-list services-" + mode}>
      {company.services.map((service, index) => (
        <article className="experience-service" key={service}>
          <span className="service-index">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{service}</h3>
            <p>Información y atención personalizada.</p>
          </div>
          <ArrowUpRight size={18} />
        </article>
      ))}
    </div>
  );
}

function EditorialLayout({ company }) {
  return (
    <div className="layout-editorial">
      <section className="editorial-hero" id="experiencia">
        <div className="editorial-hero-copy">
          <span className="layout-kicker">{company.eyebrow}</span>
          <h1>{company.headline}</h1>
          <p>{company.description}</p>
          <a href="#editorial-story" className="layout-text-link">Conocer el estudio <ArrowDown size={15} /></a>
        </div>
        <div className="editorial-hero-media">
          <img src={company.image} alt={"Imagen ilustrativa de " + company.category} />
          <span>ESTUDIO · {company.city.toUpperCase()}</span>
        </div>
        <div className="editorial-hero-index">01 <i>/</i> 04</div>
      </section>
      <section className="editorial-story" id="editorial-story">
        <span className="layout-kicker">UNA MIRADA PROPIA</span>
        <h2>El espacio también <em>cuenta historias.</em></h2>
        <p>{company.description} Este concepto propone una presentación editorial para explicar el enfoque, mostrar referencias y acercar a nuevos clientes.</p>
      </section>
      <section className="editorial-work" id="servicios">
        <div className="editorial-work-heading">
          <span className="layout-kicker">ÁREAS DE TRABAJO</span>
          <h2>De la idea <em>a la forma.</em></h2>
        </div>
        <ServicesList company={company} mode="rows" />
      </section>
      <Gallery company={company} variant="masonry" />
    </div>
  );
}

function CelebrationLayout({ company }) {
  return (
    <div className="layout-celebration">
      <section className="celebration-hero" id="experiencia">
        <img src={company.image} alt={"Imagen ilustrativa de " + company.category} />
        <div className="celebration-hero-overlay">
          <span className="layout-kicker">{company.eyebrow}</span>
          <h1>{company.headline}</h1>
          <p>{company.description}</p>
          <a href="#celebration-details">Descubrir la propuesta <ArrowDown size={15} /></a>
        </div>
        <span className="celebration-stamp">MOMENTOS<br />QUE PERDURAN</span>
      </section>
      <section className="celebration-details" id="celebration-details">
        <div className="celebration-script">Cada detalle<br />tiene su magia.</div>
        <div>
          <span className="layout-kicker">CELEBRAR A TU MANERA</span>
          <h2>Un escenario para <em>recordar.</em></h2>
          <p>{company.description}</p>
        </div>
      </section>
      <Gallery company={company} variant="celebration" />
      <section className="celebration-offers" id="servicios">
        <span className="layout-kicker">POSIBILIDADES</span>
        <h2>Imagina <em>tu momento.</em></h2>
        <ServicesList company={company} mode="cards" />
      </section>
    </div>
  );
}

function PortfolioLayout({ company }) {
  return (
    <div className="layout-portfolio">
      <section className="portfolio-hero" id="experiencia">
        <div className="portfolio-hero-copy">
          <span className="layout-kicker">{company.eyebrow}</span>
          <h1>{company.headline}</h1>
          <p>{company.description}</p>
          <a href="#portfolio-grid">Explorar selección <MoveUpRight size={16} /></a>
        </div>
        <div className="portfolio-hero-image">
          <img src={company.image} alt={"Imagen ilustrativa de " + company.category} />
          <span>VISUAL INDEX / 001</span>
        </div>
        <div className="portfolio-vertical-label">{company.category.toUpperCase()} — {company.city.toUpperCase()}</div>
      </section>
      <section className="portfolio-grid-section" id="portfolio-grid">
        <div className="portfolio-grid-heading">
          <span className="layout-kicker">VISUAL ARCHIVE</span>
          <h2>Una colección <em>de ideas.</em></h2>
        </div>
        <Gallery company={company} variant="portfolio" />
      </section>
      <section className="portfolio-services" id="servicios">
        <div>
          <span className="layout-kicker">QUÉ HACEMOS</span>
          <h2>Ideas en <em>movimiento.</em></h2>
        </div>
        <ServicesList company={company} mode="numbered" />
      </section>
    </div>
  );
}

function HospitalityLayout({ company }) {
  return (
    <div className="layout-hospitality">
      <section className="hospitality-hero" id="experiencia">
        <div className="hospitality-hero-image">
          <img src={company.image} alt={"Imagen ilustrativa de " + company.category} />
        </div>
        <div className="hospitality-hero-copy">
          <span className="layout-kicker">{company.eyebrow}</span>
          <h1>{company.headline}</h1>
          <p>{company.description}</p>
          <a href="#servicios" className="hospitality-discover">Descubrir <ArrowDown size={15} /></a>
          <div className="hospitality-location"><MapPin size={14} /> {company.city}, {company.region}</div>
        </div>
      </section>
      <section className="hospitality-intro">
        <span className="layout-kicker">UNA EXPERIENCIA PARA DISFRUTAR</span>
        <h2>Un lugar para <em>sentirse bien.</em></h2>
        <p>{company.description}</p>
      </section>
      <Gallery company={company} variant="hospitality" />
      <section className="hospitality-services" id="servicios">
        <div className="hospitality-services-heading">
          <span className="layout-kicker">DESCUBRE</span>
          <h2>Todo lo que <em>te espera.</em></h2>
        </div>
        <ServicesList company={company} mode="cards" />
      </section>
    </div>
  );
}

function CorporateLayout({ company }) {
  return (
    <div className="layout-corporate">
      <section className="corporate-hero" id="experiencia">
        <div className="corporate-hero-copy">
          <span className="layout-kicker">{company.eyebrow}</span>
          <h1>{company.headline}</h1>
          <p>{company.description}</p>
          <a href="#servicios">Conocer más <ArrowRight size={16} /></a>
        </div>
        <div className="corporate-hero-image">
          <img src={company.image} alt={"Imagen ilustrativa de " + company.category} />
          <span className="corporate-image-label">INFORMACIÓN · {company.city.toUpperCase()}</span>
        </div>
      </section>
      <section className="corporate-promise">
        <span className="layout-kicker">CLARIDAD Y CONFIANZA</span>
        <h2>Información útil, <em>en un solo lugar.</em></h2>
        <p>{company.description}</p>
      </section>
      <section className="corporate-services" id="servicios">
        <div className="corporate-services-heading">
          <span className="layout-kicker">INFORMACIÓN Y SERVICIOS</span>
          <h2>Estamos para <em>orientarte.</em></h2>
        </div>
        <ServicesList company={company} mode="cards" />
      </section>
      <Gallery company={company} variant="corporate" />
    </div>
  );
}

function TechnicalLayout({ company }) {
  return (
    <div className="layout-technical">
      <section className="technical-hero" id="experiencia">
        <div className="technical-hero-copy">
          <span className="layout-kicker">{company.eyebrow}</span>
          <h1>{company.headline}</h1>
          <p>{company.description}</p>
          <a href="#technical-capabilities">Ver capacidades <ArrowDown size={15} /></a>
        </div>
        <div className="technical-hero-image">
          <img src={company.image} alt={"Imagen ilustrativa de " + company.category} />
          <span>PROJECT / {company.city.toUpperCase()}</span>
        </div>
        <div className="technical-coordinates">11°46' S · 75°29' W</div>
      </section>
      <section className="technical-capabilities" id="technical-capabilities">
        <div className="technical-capabilities-heading">
          <span className="layout-kicker">CAPACIDADES</span>
          <h2>Precisión en <em>cada etapa.</em></h2>
        </div>
        <ServicesList company={company} mode="technical" />
      </section>
      <Gallery company={company} variant="technical" />
    </div>
  );
}

function PersonalLayout({ company }) {
  return (
    <div className="layout-personal">
      <section className="personal-hero" id="experiencia">
        <div className="personal-portrait">
          <img src={company.image} alt={"Imagen de referencia para " + company.name} />
          <span>PERFIL · {company.city.toUpperCase()}</span>
        </div>
        <div className="personal-hero-copy">
          <span className="layout-kicker">{company.eyebrow}</span>
          <span className="personal-hello">Hola, soy</span>
          <h1>{company.name}<em>.</em></h1>
          <p>{company.description}</p>
          <a href="#personal-services">Conoce mi trabajo <ArrowDown size={15} /></a>
        </div>
      </section>
      <section className="personal-statement">
        <Sparkles size={22} />
        <h2>{company.headline}</h2>
      </section>
      <section className="personal-services" id="personal-services">
        <div>
          <span className="layout-kicker">LO QUE PUEDO APORTAR</span>
          <h2>Conversemos <em>de ideas.</em></h2>
        </div>
        <ServicesList company={company} mode="numbered" />
      </section>
      <Gallery company={company} variant="personal" />
    </div>
  );
}

const layoutByStyle = {
  editorial: EditorialLayout,
  bento: EditorialLayout,
  swiss: EditorialLayout,
  luxury: CelebrationLayout,
  wedding: CelebrationLayout,
  dark: PortfolioLayout,
  creative: PortfolioLayout,
  print: PortfolioLayout,
  brutalist: PortfolioLayout,
  food: HospitalityLayout,
  hotel: HospitalityLayout,
  health: CorporateLayout,
  commerce: CorporateLayout,
  corporate: CorporateLayout,
  engineering: TechnicalLayout,
  construction: TechnicalLayout,
  contemporary: TechnicalLayout,
  personal: PersonalLayout,
};

export default function CompanyExperience({ company, whatsapp, map }) {
  const Layout = layoutByStyle[company.style] || EditorialLayout;

  return (
    <main className={"company-experience style-" + company.style}>
      <DemoBar />
      <Navigation company={company} whatsapp={whatsapp} />
      <Layout company={company} />
      <Contact company={company} whatsapp={whatsapp} map={map} />
      <footer className="experience-footer">
        <strong>{company.name}</strong>
        <span>{company.city} · {company.region} · Perú</span>
        <small>CONCEPTO WEB POR LINTRO / ARCANA CORP</small>
      </footer>
      <p className="experience-disclaimer">Propuesta conceptual. Contenido, imágenes, servicios y datos de contacto sujetos a validación antes de su publicación.</p>
    </main>
  );
}
