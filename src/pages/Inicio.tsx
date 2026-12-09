import { usePageEffects } from '../hooks/usePageEffects';
import { Link } from 'react-router-dom';
import Squares from '../components/Squares';
import { openContactModal } from '../components/contactEvents';
import '../styles/inicio.css';

const BASE = import.meta.env.BASE_URL;

export default function Inicio() {
  usePageEffects();

  return (
    <>
<main>
    <section className="hero" aria-labelledby="hero-title">
      <div className="grid-canvas-wrap">
        <Squares
          speed={0.3}
          squareSize={96}
          direction="diagonal"
          borderColor="rgba(198,170,76,0.22)"
          hoverFillColor="rgba(198,170,76,0.08)"
        />
      </div>
      <img src={`${BASE}images/bull_transparent.webp`} id="heroBull" className="hero-bull" alt="Símbolo de fortaleza patrimonial" width="756" height="1024" />
      <div className="container">
        <div className="hero-inner">
          <div className="eyebrow reveal">Oficina de Administración Patrimonial</div>
          <h1 id="hero-title" className="reveal delay-1">Protegemos y hacemos crecer su patrimonio. Con la discreción que su legado merece.</h1>
          <p className="reveal delay-2">Asesoría financiera independiente para familias, empresarios e inversionistas que buscan estrategias a la medida, gestión profesional y resultados consistentes en el largo plazo.</p>
          <div className="cta-row reveal delay-3">
            <button onClick={openContactModal} className="btn btn-primary">Conversemos</button>
            <Link to="/servicios" className="btn btn-ghost">Conocer servicios</Link>
          </div>
        </div>
      </div>
    </section>

    <section className="metrics" aria-label="Indicadores destacados">
      <div className="container metrics-grid">
        <article className="metric reveal">
          <div className="metric-value">$<span className="count" data-target="150">150</span>M+</div>
          <div className="metric-label">Activos asesorados</div>
        </article>
        <article className="metric reveal delay-1">
          <div className="metric-value"><span className="count" data-target="25">25</span> años</div>
          <div className="metric-label">De experiencia en banca y mercado de valores</div>
        </article>
        <article className="metric reveal delay-2">
          <div className="metric-value">2026</div>
          <div className="metric-label">Fundada en</div>
        </article>
      </div>
    </section>

    <section className="block socio-section" id="diferenciadores">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-tag">Nuestros diferenciadores</div>
            <h2 className="section-title">Experiencia y confianza al servicio de su patrimonio.</h2>
          </div>
          <p className="section-sub">Un equipo multidisciplinario que combina mercado de capitales, protección patrimonial, diversificación de activos y tecnología, con un mismo propósito: preservar y hacer crecer patrimonios complejos.</p>
        </div>
        <div className="dif-grid">
          <article className="dif-item reveal">
            <svg className="dif-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/></svg>
            <h3>Corredores de bolsa acreditados</h3>
            <p>Acreditados ante la Bolsa Nacional de Valores, con estudios superiores en finanzas y economía y más de 15 años de experiencia en el mercado de valores local e internacional.</p>
          </article>
          <article className="dif-item reveal delay-1">
            <svg className="dif-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
            <h3>Agentes de seguros acreditados (SUGESE)</h3>
            <p>Protección patrimonial a través de seguros de vida con ahorro, seguros societarios y seguros para créditos hipotecarios.</p>
          </article>
          <article className="dif-item reveal delay-2">
            <svg className="dif-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5v4"/><rect width="4" height="6" x="7" y="9" rx="1"/><path d="M9 15v2"/><path d="M17 3v2"/><rect width="4" height="8" x="15" y="5" rx="1"/><path d="M17 13v3"/><path d="M3 3v16a2 2 0 0 0 2 2h16"/></svg>
            <h3>Asesoría bursátil y optimización patrimonial</h3>
            <p>Acceso a múltiples opciones de inversión del mercado local e internacional a través de corredores de bolsa acreditados, con experiencia asesorando a bancos locales e internacionales, personas físicas y jurídicas, empresas de la economía social, fideicomisos y fundaciones, entre otros.</p>
          </article>
          <article className="dif-item reveal">
            <svg className="dif-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
            <h3>Agentes de bienes raíces de primer nivel</h3>
            <p>Diversificación de inversiones mediante activos inmobiliarios cuidadosamente seleccionados.</p>
          </article>
          <article className="dif-item reveal delay-1">
            <svg className="dif-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="m19 8 3 8a5 5 0 0 1-6 0zV7"/><path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"/><path d="m5 8 3 8a5 5 0 0 1-6 0zV7"/><path d="M7 21h10"/></svg>
            <h3>Asesoría legal con experiencia bursátil</h3>
            <p>Abogados con experiencia en el mercado de valores para la protección legal de su patrimonio.</p>
          </article>
          <article className="dif-item reveal delay-2">
            <svg className="dif-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 17V7"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/></svg>
            <h3>Descuento de facturas</h3>
            <p>Liquidez para empresas y rendimientos atractivos a corto plazo, con un alto nivel de seguridad para inversionistas.</p>
          </article>
          <article className="dif-item reveal">
            <svg className="dif-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/></svg>
            <h3>Ingeniería y tecnología</h3>
            <p>Ingenieros electrónicos y en sistemas, con experiencia en empresas transnacionales de primer nivel, expertos en transformar datos en decisiones inteligentes, software a la medida y automatización con IA.</p>
          </article>
          <article className="dif-item reveal delay-1">
            <svg className="dif-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>
            <h3>Asesoría empresarial y fiscal</h3>
            <p>Planificación fiscal y defensa administrativa, estructura corporativa y asesoría financiera a socios y accionistas, con servicios de tercerización (administración de nómina y outsourcing de personal) y de recursos humanos: perfiles de puesto, auditorías de nómina y asesoría laboral.</p>
          </article>
          <article className="dif-item reveal delay-2">
            <svg className="dif-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
            <h3>Acceso a mercados financieros mundiales</h3>
            <p>A partir de plataformas internacionales de primer nivel: más de 160 mercados, plataformas digitales en tiempo real y custodia en instituciones de primer nivel, para todo tipo de inversionista desde $10,000.</p>
          </article>
        </div>
      </div>
    </section>

    <section className="block" id="proceso" style={{background: '#121214'}}>
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-tag">Proceso</div>
            <h2 className="section-title">Un método claro para una relación duradera.</h2>
          </div>
        </div>
        <div className="process-grid reveal" id="processGrid">
          <div className="process-line" id="processLine"></div>
          <article className="step">
            <div className="step-dot">i</div>
            <h4>Diagnóstico</h4>
            <p>Entendemos su situación patrimonial, sus objetivos y su perfil de riesgo.</p>
          </article>
          <article className="step">
            <div className="step-dot">ii</div>
            <h4>Estrategia</h4>
            <p>Diseñamos un plan a la medida, con instrumentos y horizontes definidos.</p>
          </article>
          <article className="step">
            <div className="step-dot">iii</div>
            <h4>Implementación</h4>
            <p>Ejecutamos las inversiones y estructuras, con total transparencia en cada paso.</p>
          </article>
          <article className="step">
            <div className="step-dot">iv</div>
            <h4>Seguimiento</h4>
            <p>Revisamos periódicamente y ajustamos su estrategia para mantenerla vigente.</p>
          </article>
        </div>
      </div>
    </section>

    <section className="final-cta" id="contacto">
      <div className="grid-canvas-wrap">
        <Squares
          speed={0.3}
          squareSize={96}
          direction="diagonal"
          borderColor="rgba(198,170,76,0.22)"
          hoverFillColor="rgba(198,170,76,0.08)"
        />
      </div>
      <div className="container">
        <div className="final-cta-inner reveal">
          <h2>Conversemos sobre el futuro de su patrimonio.</h2>
          <p>Agende una consulta privada con nuestro equipo. Le acompañaremos en cada paso, con la confidencialidad y la atención que su caso requiere.</p>
          <div className="cta-row" style={{justifyContent: 'center'}}>
            <button onClick={openContactModal} className="btn btn-primary">Conversemos</button>
          </div>
          <div className="contact-inline" aria-label="Información de contacto">
            <span><a href="mailto:info@ascentrategic.com">info@ascentrategic.com</a></span>
            <span><a href="tel:+50688158332">(506) 8815-8332</a></span>
            <span>Escazú, Centro 27</span>
          </div>
        </div>
      </div>
    </section>
  </main>
    </>
  );
}
