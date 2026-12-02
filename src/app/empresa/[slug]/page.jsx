import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDown,
  MapPin,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { companies, getCompany } from "@/data/companies";

// This route is intentionally blocking: params are resolved before rendering.
export const instant = false;

export function generateStaticParams() {
  return companies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const company = getCompany(slug);

  if (!company) return {};

  return {
    title: company.name,
    description: company.description,
    openGraph: {
      title: company.name,
      description: company.description,
      images: [company.image],
    },
  };
}

export default async function CompanyPage({ params }) {
  const { slug } = await params;
  const company = getCompany(slug);

  if (!company) notFound();

  const phoneDigits = company.phone?.replace(/[^0-9]/g, "") || "";
  const hasValidPeruvianMobile =
    phoneDigits.length === 11 && phoneDigits.startsWith("51");

  const whatsapp = hasValidPeruvianMobile
    ? "https://wa.me/" + phoneDigits + "?text=" +
      encodeURIComponent("Hola, quisiera recibir información sobre " + company.name + ".")
    : null;

  const map = company.address
    ? "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(company.address + ", " + company.city + ", Junín, Perú")
    : null;

  const categoryClass = company.category
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return (
    <main className={"microsite category-" + categoryClass + " theme-" + company.style}>
      <div className="demo-ribbon">
        <span />
        PROPUESTA CONCEPTUAL NO OFICIAL
        <Link href="/">
          Volver al catálogo <ArrowLeft size={13} />
        </Link>
      </div>

      <header className="micro-nav">
        <Link href="/" className="micro-brand">
          {company.name}
          <span>{company.city} · {company.region}</span>
        </Link>
        <nav aria-label="Navegación principal">
          <a href="#presentacion">Presentación</a>
          <a href="#propuesta">Propuesta</a>
          <a href="#galeria">Galería</a>
          {whatsapp ? (
            <a className="micro-nav-cta" href={whatsapp} target="_blank" rel="noreferrer">
              Contactar <ArrowUpRight size={15} />
            </a>
          ) : (
            <a className="micro-nav-cta" href="#contacto">
              Contactar <ArrowUpRight size={15} />
            </a>
          )}
        </nav>
      </header>

      <section className="micro-hero">
        <div className="micro-hero-copy">
          <div className="micro-eyebrow">
            <span />
            {company.eyebrow}
          </div>
          <h1>{company.headline}</h1>
          <p>{company.description}</p>
          <a href="#presentacion" className="micro-scroll">
            DESCUBRIR <ArrowDown size={15} />
          </a>
        </div>
        <div className="micro-hero-image">
          <img src={company.image} alt={"Imagen ilustrativa del sector de " + company.category} />
          <span className="image-disclaimer">IMAGEN ILUSTRATIVA</span>
          <span className="micro-image-index">01 / 04</span>
        </div>
        <div className="micro-hero-side">
          {company.city.toUpperCase()}
          <span>—</span>
          {company.category.toUpperCase()}
        </div>
      </section>

      <section className="micro-intro" id="presentacion">
        <div className="micro-section-label">01 — PRESENTACIÓN</div>
        <div className="micro-intro-content">
          <h2>
            Una identidad.<br />
            <em>Una nueva forma de conectar.</em>
          </h2>
          <p>
            {company.description} Esta página es un primer concepto de cómo podría
            organizarse la presencia digital de {company.name}, sujeto a revisión
            y aprobación de su equipo.
          </p>
        </div>
      </section>

      <section className="micro-services" id="propuesta">
        <div className="micro-section-label">02 — ÁREAS DE INFORMACIÓN</div>
        <div className="micro-services-main">
          <h2>
            Una propuesta<br />
            <em>hecha para explorar.</em>
          </h2>
          <div className="service-list">
            {company.services.map((service, index) => (
              <div className="service-row" key={service}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{service}</strong>
                <ArrowUpRight size={18} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {company.gallery?.length > 0 && (
        <section className="micro-gallery" id="galeria">
          <div className="micro-gallery-heading">
            <div className="micro-section-label">03 — UNIVERSO VISUAL</div>
            <h2>
              Una mirada al<br />
              <em>universo de {company.name}.</em>
            </h2>
            <p>
              Fotografías ilustrativas de referencia. No representan proyectos
              ni instalaciones ejecutadas por la empresa.
            </p>
          </div>
          <div className="micro-gallery-grid">
            {company.gallery.map((src, index) => (
              <figure key={src}>
                <img
                  src={src}
                  alt={"Referencia visual " + (index + 1) + " para " + company.category}
                  loading="lazy"
                />
                <figcaption>
                  REFERENCIA VISUAL · {String(index + 1).padStart(2, "0")}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="micro-contact" id="contacto">
        <div className="micro-section-label">04 — HABLEMOS</div>
        <div className="micro-contact-main">
          <h2>
            El siguiente paso<br />
            <em>comienza con una conversación.</em>
          </h2>
          <p>
            Conoce más sobre {company.name} y solicita información a través de
            sus canales disponibles.
          </p>
          <div className="micro-contact-actions">
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noreferrer" className="micro-primary">
                <MessageCircle size={17} />
                Conversar por WhatsApp
                <ArrowUpRight size={16} />
              </a>
            )}
            {map && (
              <a href={map} target="_blank" rel="noreferrer" className="micro-secondary">
                <MapPin size={17} /> Ver ubicación <ExternalLink size={14} />
              </a>
            )}
            {!whatsapp && !map && (
              <a href="https://arcanacorp.dev" target="_blank" rel="noreferrer" className="micro-secondary">
                Solicitar información <ArrowUpRight size={16} />
              </a>
            )}
            {company.external && (
              <a href={company.external} target="_blank" rel="noreferrer" className="micro-secondary">
                Presencia anterior <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </section>

      <footer className="micro-footer">
        <Link href="/" className="micro-footer-brand">{company.name}</Link>
        <span>{company.city} · {company.region} · Perú</span>
        <span>PROPUESTA WEB POR LINTRO / ARCANA CORP</span>
      </footer>

      <div className="verification-note">
        Concepto visual de demostración. Información, servicios, imágenes y
        datos de contacto sujetos a validación previa a publicación.
      </div>
    </main>
  );
}