import { usePageEffects } from '../hooks/usePageEffects';
import Squares from '../components/Squares';
import { openContactModal } from '../components/contactEvents';
import '../styles/quienes-somos.css';

export default function QuienesSomos() {
  usePageEffects({ timeline: true });

  return (
    <>
<main>
    <section className="subhero" aria-labelledby="quienes-title">
      <div className="grid-canvas-wrap">
        <Squares
          speed={0.3}
          squareSize={96}
          direction="diagonal"
          borderColor="rgba(198,170,76,0.15)"
          hoverFillColor="rgba(198,170,76,0.08)"
        />
      </div>
      <div className="container subhero-inner">
        <div className="eyebrow reveal">Nuestra historia</div>
        <h1 id="quienes-title" className="section-title reveal delay-1" style={{fontSize: 'var(--fs-display)', lineHeight: 1, marginBottom: 'var(--space-24)'}}>Dos décadas y media de <em>experiencia</em> a su servicio</h1>
        <p className="section-sub reveal delay-2" style={{maxWidth: '640px'}}>Ascensus Strategic nace de 25 años de trayectoria en los mercados financieros de Costa Rica y la región.</p>
      </div>
    </section>

    <section className="block">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-tag">Trayectoria</div>
            <h2 className="section-title">Los hitos que dieron forma a una firma nacida del mercado real.</h2>
          </div>
          <p className="section-sub">Cada etapa consolidó experiencia operativa, relaciones de confianza y una visión patrimonial que hoy se institucionaliza en Ascensus Strategic.</p>
        </div>
        <div className="timeline">
          <article className="tl-item reveal">
            <div className="tl-dot"></div>
            <div className="tl-year">2001</div>
            <h3 className="tl-title">Inicio en Banca</h3>
            <p className="tl-desc">La experiencia que da origen a Ascensus comienza en la banca costarricense, con formación sólida en finanzas y mercados de capitales.</p>
          </article>
          <article className="tl-item reveal delay-1">
            <div className="tl-dot"></div>
            <div className="tl-year">2011</div>
            <h3 className="tl-title">Gestión Privada</h3>
            <p className="tl-desc">Administración de inversiones en puesto de bolsa regulado para personas, empresas, asociaciones solidaristas, cooperativas e instituciones.</p>
          </article>
          <article className="tl-item reveal delay-2">
            <div className="tl-dot"></div>
            <div className="tl-year">2016</div>
            <h3 className="tl-title">Hito $100M</h3>
            <p className="tl-desc">Más de US$100 millones bajo asesoría, con relaciones de confianza de largo plazo.</p>
          </article>
          <article className="tl-item reveal">
            <div className="tl-dot"></div>
            <div className="tl-year">2024</div>
            <h3 className="tl-title">$150M+ AUM</h3>
            <p className="tl-desc">El portafolio asesorado supera los US$150 millones en múltiples sectores e instrumentos.</p>
          </article>
          <article className="tl-item reveal delay-1">
            <div className="tl-dot"></div>
            <div className="tl-year">2026</div>
            <h3 className="tl-title">Ascensus Strategic</h3>
            <p className="tl-desc">Fundación formal el 1 de mayo de 2026 y conformación de una red de aliados en inversiones, seguros, liquidez empresarial, asesoría fiscal y plataformas internacionales.</p>
          </article>
        </div>
      </div>
    </section>

    <section className="block" id="equipo">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-tag">Quiénes somos</div>
            <h2 className="section-title">Un equipo detrás de cada <em>decisión</em> patrimonial.</h2>
          </div>
          <p className="section-sub">Ascensus Strategic reúne a profesionales acreditados en mercado de valores y seguros, con gestión comercial dedicada, trabajando de forma coordinada para que cada patrimonio reciba una asesoría integral, no la mirada de una sola persona.</p>
        </div>
        <div className="alianzas-grid team-grid">
          <article className="alianza team-card reveal">
            <div className="step-dot">ER</div>
            <div className="socio-titulo">Director Ejecutivo</div>
            <h3 className="socio-nombre">Erick Rojas Z.</h3>
            <p className="socio-bio">Corredor de Bolsa acreditado ante la Bolsa Nacional de Valores, licencia N.º 495, y Asesor de Seguros acreditado ante SUGESE. 25 años de experiencia en banca y mercado de capitales. Estudios superiores en Finanzas (TEC) y en Economía con énfasis en Banca y Mercado de Capitales (UCR), y cursos especializados en Mercados Internacionales y Administración de Portafolios de Inversión en la Bolsa Nacional de Valores.</p>
            <div className="team-tags"><span className="alianza-badge">Lic. N.º 495</span><span className="alianza-badge">SUGESE</span></div>
          </article>
          <article className="alianza team-card reveal delay-1">
            <div className="step-dot">GG</div>
            <div className="socio-titulo">Ejecutiva de Negocios</div>
            <h3 className="socio-nombre">Gabriela González H.</h3>
            <p className="socio-bio">A cargo del desarrollo comercial y de nuevas relaciones con clientes, acompañando el primer contacto y la definición de necesidades patrimoniales.</p>
            <div className="team-tags"><span className="alianza-badge">Desarrollo comercial</span></div>
          </article>
        </div>
        <p className="section-sub team-note reveal">Nuestros asesores están acreditados ante las entidades correspondientes, la Bolsa Nacional de Valores y SUGESE, y desarrollan cada gestión conforme a la normativa aplicable.</p>
      </div>
    </section>

    <section className="block philosophy" style={{background: '#121214'}}>
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-tag">Filosofía</div>
            <h2 className="section-title">La disciplina detrás de cada decisión patrimonial.</h2>
          </div>
          <p className="section-sub">Nuestra visión combina independencia, confidencialidad y pensamiento de largo plazo para construir relaciones patrimoniales profundas y sostenibles.</p>
        </div>
        <div className="philosophy-grid">
          <div className="quote-block reveal">
            <div className="quote-mark">“</div>
            <blockquote>Administrar un patrimonio es, ante todo, un acto de confianza. Por eso trabajamos con la disciplina del rigor y el respeto del largo plazo.</blockquote>
            <cite>Ascensus Strategic · 2026</cite>
          </div>
          <div className="pillars reveal delay-1">
            <article className="pillar">
              <div className="pillar-num">i</div>
              <div>
                <h4>Criterio propio</h4>
                <p>Nuestras recomendaciones responden a sus objetivos y a su perfil. Trabajamos con una red abierta de aliados regulados para elegir, en cada caso, la mejor alternativa disponible.</p>
              </div>
            </article>
            <article className="pillar">
              <div className="pillar-num">ii</div>
              <div>
                <h4>Discreción</h4>
                <p>Cada relación se construye bajo estrictos estándares de confidencialidad y cuidado en cada detalle.</p>
              </div>
            </article>
            <article className="pillar">
              <div className="pillar-num">iii</div>
              <div>
                <h4>Visión de largo plazo</h4>
                <p>Preferimos la consistencia a la moda; construimos estrategias pensadas para preservar legados, no para perseguir titulares.</p>
              </div>
            </article>
            <article className="pillar">
              <div className="pillar-num">iv</div>
              <div>
                <h4>Rigor analítico</h4>
                <p>Cada decisión se sustenta en análisis profundo, métricas claras y un proceso replicable de toma de decisiones.</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section className="final-cta">
      <div className="grid-canvas-wrap">
        <Squares
          speed={0.3}
          squareSize={96}
          direction="diagonal"
          borderColor="rgba(198,170,76,0.15)"
          hoverFillColor="rgba(198,170,76,0.08)"
        />
      </div>
      <div className="container">
        <div className="final-cta-inner reveal">
          <h2>¿Listo para proteger su <em>patrimonio</em>?</h2>
          <p>Agende una consulta privada con nuestro equipo en Escazú. Solo con cita previa.</p>
          <div className="cta-row" style={{justifyContent: 'center'}}>
            <button onClick={openContactModal} className="btn btn-primary">Conversemos</button>
          </div>
          <div className="contact-inline">
            <span><a href="mailto:info@ascentrategic.com">info@ascentrategic.com</a></span>
            <span><a href="tel:+50688158332">(506) 8815-8332</a></span>
            <span>Escazú, Centro 27</span>
            <span>Lunes a viernes, 8:00 AM a 5:00 PM</span>
          </div>
        </div>
      </div>
    </section>
  </main>
    </>
  );
}
