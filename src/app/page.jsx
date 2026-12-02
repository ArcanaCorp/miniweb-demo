"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Search,
  Globe2,
  Smartphone,
  MessageCircle,
  Menu,
  X,
} from "lucide-react";
import { companies, categories } from "@/data/companies";

const visibleCompanies = companies.filter(
  (company) => company.slug !== "edgar-olivera",
);

export default function HomePage() {
  const [active, setActive] = useState("Todos");
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const filtered = useMemo(
    () =>
      visibleCompanies.filter(
        (company) =>
          (active === "Todos" || company.category === active) &&
          (company.name.toLowerCase().includes(query.toLowerCase()) ||
            company.city.toLowerCase().includes(query.toLowerCase())),
      ),
    [active, query],
  );

  return (
    <main className="catalog-page">
      <header className="catalog-nav">
        <Link href="/" className="brand-mark">
          <span className="brand-symbol">l.</span>
          <span>
            lintro<span className="brand-light"> / demos</span>
          </span>
        </Link>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#propuestas" onClick={() => setMenuOpen(false)}>Propuestas</a>
          <a href="#como-funciona" onClick={() => setMenuOpen(false)}>La solución</a>
          <a href="#inversion" onClick={() => setMenuOpen(false)}>Inversión</a>
          <a className="nav-contact" href="https://arcanacorp.dev" target="_blank" rel="noreferrer">
            Hablemos <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="catalog-hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            DISEÑO WEB PARA NEGOCIOS CON VISIÓN
          </div>
          <h1>
            Tu negocio
            <br />
            merece <em>ser visto.</em>
          </h1>
          <p>
            Una presencia digital a la altura de tu empresa. Explora propuestas
            de páginas web diseñadas para diferentes tipos de negocios.
          </p>
          <div className="hero-actions">
            <a href="#propuestas" className="button-dark">
              Explorar propuestas <ArrowDownRight size={17} />
            </a>
            <span className="hero-note">17 conceptos empresariales · Centro del Perú</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-photo">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90"
              alt="Interior contemporáneo de referencia"
            />
          </div>
          <div className="hero-floating">
            <span>UNA WEB PROPIA</span>
            <strong>
              Una primera<br />
              impresión que<br />
              <i>permanece.</i>
            </strong>
            <ArrowUpRight size={20} />
          </div>
          <div className="hero-index">01 — 17</div>
        </div>

        <div className="hero-bottom">
          <span>DISEÑADO PARA CONECTAR</span>
          <span>JUNÍN · PERÚ</span>
          <a href="#propuestas">DESCUBRIR <ArrowDownRight size={13} /></a>
        </div>
      </section>

      <section className="catalog-intro" id="como-funciona">
        <div className="section-kicker">01 / LA IDEA</div>
        <div>
          <h2>
            Tu empresa, con<br />
            <em>su propia identidad.</em>
          </h2>
        </div>
        <div className="intro-text">
          <p>
            No hay dos negocios iguales. Por eso, cada propuesta parte de una
            dirección visual distinta, pensada para comunicar el carácter de
            cada actividad.
          </p>
          <a href="#propuestas" className="text-link">
            Ver las propuestas <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section className="showcase-section" id="propuestas">
        <div className="showcase-heading">
          <div>
            <div className="section-kicker">02 / SELECCIÓN DE PROPUESTAS</div>
            <h2>Ideas en <em>formato web.</em></h2>
          </div>
          <span className="result-count">
            ({String(filtered.length).padStart(2, "0")} propuestas)
          </span>
        </div>

        <div className="catalog-tools">
          <div className="category-list">
            <button
              className={active === "Todos" ? "filter-active" : ""}
              onClick={() => setActive("Todos")}
            >
              Todos
            </button>
            {categories.map((category) => (
              <button
                key={category}
                className={active === category ? "filter-active" : ""}
                onClick={() => setActive(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <label className="search-box">
            <Search size={16} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar empresa o ciudad"
            />
          </label>
        </div>

        <div className="company-grid">
          {filtered.map((company, index) => (
            <Link
              href={"/empresa/" + company.slug}
              className={"company-card card-" + company.style}
              key={company.slug}
            >
              <div className="card-image">
                <img
                  src={company.image}
                  alt={"Fotografía ilustrativa para " + company.name}
                  loading="lazy"
                />
                <span className="card-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="card-open"><ArrowUpRight size={20} /></span>
                <span className="card-preview">VER PROPUESTA</span>
              </div>
              <div className="card-meta">
                <div>
                  <span>{company.category} · {company.city}</span>
                  <h3>{company.name}</h3>
                </div>
                <ArrowUpRight size={19} />
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="empty-state">
            No encontramos propuestas con ese criterio. Prueba otra búsqueda.
          </div>
        )}
      </section>

      <section className="value-section">
        <div className="value-image">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1300&q=88"
            alt="Espacio de trabajo contemporáneo"
          />
        </div>
        <div className="value-copy">
          <div className="section-kicker">03 / MÁS QUE UNA TARJETA DIGITAL</div>
          <h2>
            Tu negocio merece<br />
            un <em>lugar propio</em><br />
            en internet.
          </h2>
          <div className="value-points">
            <div>
              <Globe2 />
              <span>
                <b>Presencia propia</b>
                <small>Tu negocio, presentado con identidad y claridad.</small>
              </span>
            </div>
            <div>
              <Smartphone />
              <span>
                <b>Hecha para celular</b>
                <small>Una experiencia cómoda desde cualquier pantalla.</small>
              </span>
            </div>
            <div>
              <MessageCircle />
              <span>
                <b>Contacto directo</b>
                <small>Información centralizada y acceso a WhatsApp.</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="price-section" id="inversion">
        <div className="price-top">
          <div className="section-kicker">04 / UNA INVERSIÓN CLARA</div>
          <span>PAQUETE MINIWEB EMPRESARIAL</span>
        </div>
        <div className="price-main">
          <div>
            <h2>
              Tu próxima<br />
              <em>ventana digital.</em>
            </h2>
            <p>
              Una página profesional para que tus clientes te encuentren,
              conozcan lo que haces y sepan cómo contactarte.
            </p>
          </div>
          <div className="price-amount">
            <span>DESDE</span>
            <strong>S/ 360</strong>
            <small>Paquete de lanzamiento</small>
            <a href="https://arcanacorp.dev" target="_blank" rel="noreferrer">
              Quiero mi miniweb <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <div className="price-includes">
          <span>DISEÑO PERSONALIZADO</span>
          <span>PRESENTACIÓN + SERVICIOS</span>
          <span>GALERÍA VISUAL</span>
          <span>BOTÓN WHATSAPP</span>
          <span>DISEÑO RESPONSIVE</span>
          <span>12 MESES DE ALOJAMIENTO*</span>
        </div>
        <p className="price-footnote">
          *Alojamiento sujeto a las condiciones del servicio. Alcance y
          publicación se confirman en la propuesta comercial.
        </p>
      </section>

      <footer className="catalog-footer">
        <Link href="/" className="brand-mark">
          <span className="brand-symbol">l.</span>
          <span>lintro<span className="brand-light"> / demos</span></span>
        </Link>
        <span>Una presencia digital a la altura de tu empresa.</span>
        <a href="https://arcanacorp.dev" target="_blank" rel="noreferrer">
          UNA SOLUCIÓN DE ARCANA CORP <ArrowUpRight size={13} />
        </a>
      </footer>
    </main>
  );
}