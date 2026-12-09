import { usePageEffects } from '../hooks/usePageEffects';
import Squares from '../components/Squares';
import '../styles/servicios.css';

export default function Servicios() {
  usePageEffects();

  return (
    <>
<main>
    <section className="subhero" aria-labelledby="servicios-title">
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
        <div className="eyebrow reveal">Soluciones patrimoniales</div>
        <h1 id="servicios-title" className="section-title reveal delay-1" style={{fontSize: 'var(--fs-display)', lineHeight: 1, marginBottom: 'var(--space-24)'}}>Servicios diseñados para su patrimonio</h1>
        <p className="section-sub reveal delay-2" style={{maxWidth: '640px'}}>Cada estrategia se construye a la medida del perfil, los objetivos y el horizonte de cada cliente.</p>
      </div>
    </section>

    <section className="block">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-tag">Portafolio de soluciones</div>
            <h2 className="section-title">Una arquitectura completa para proteger, estructurar y hacer crecer su capital.</h2>
          </div>
        </div>
        <div className="services-grid">
          <article className="service reveal">
            <svg className="service-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5v4"/><rect width="4" height="6" x="7" y="9" rx="1"/><path d="M9 15v2"/><path d="M17 3v2"/><rect width="4" height="8" x="15" y="5" rx="1"/><path d="M17 13v3"/><path d="M3 3v16a2 2 0 0 0 2 2h16"/></svg>
            <h3>Asesoría Bursátil</h3>
            <p>Orientación experta en mercados de valores para seleccionar instrumentos, oportunidades y ventanas de entrada con criterio técnico, prudencia y visión de largo plazo.</p>
          </article>
          <article className="service reveal delay-1">
            <svg className="service-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" /><path d="M21.21 15.89A10 10 0 1 1 8 2.83" /></svg>
            <h3>Portafolios de Inversión</h3>
            <p>Construcción de carteras diversificadas según perfil, plazo y liquidez, combinando disciplina de asignación, monitoreo constante y rebalanceo estratégico.</p>
          </article>
          <article className="service reveal delay-2">
            <svg className="service-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" /><path d="M16 10h.01" /><path d="M2 8v1a2 2 0 0 0 2 2h1" /></svg>
            <h3>Planes de Ahorro</h3>
            <p>Programas estructurados de ahorro disciplinado que transforman objetivos concretos en hábitos financieros sostenibles y acumulación progresiva de capital.</p>
          </article>
          <article className="service reveal">
            <svg className="service-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
            <h3>Seguros de Vida con Ahorro</h3>
            <p>Soluciones que combinan protección de vida, acumulación de valor y planificación patrimonial para resguardar a la familia y fortalecer el legado.</p>
          </article>
          <article className="service reveal delay-1">
            <svg className="service-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
            <h3>Real Estate</h3>
            <p>Inversión en bienes raíces residenciales y comerciales con enfoque patrimonial, búsqueda selectiva de oportunidades y acompañamiento en todo el proceso.</p>
          </article>
          <article className="service reveal delay-2">
            <svg className="service-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="m19 8 3 8a5 5 0 0 1-6 0zV7"/><path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"/><path d="m5 8 3 8a5 5 0 0 1-6 0zV7"/><path d="M7 21h10"/></svg>
            <h3>Asesoría Legal de Activos</h3>
            <p>Protección jurídica de propiedades, sociedades y estructuras patrimoniales mediante aliados expertos en planificación sucesoria, fideicomisos y blindaje legal.</p>
          </article>
          <article className="service reveal">
            <svg className="service-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 17V7"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/></svg>
            <h3>Alianza Masterzon</h3>
            <p>Asesoría a inversionistas en descuento de facturas y contratos de café, y mejores costos de descuento para empresas. En alianza con Masterzon.</p>
          </article>
          <article className="service reveal delay-1">
            <svg className="service-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/></svg>
            <h3>IA &amp; Análisis de Datos</h3>
            <p>Asesoría en IA aplicada, inteligencia patrimonial y análisis de datos para elevar la capacidad de decisión con modelado, automatización y lectura estratégica de información.</p>
          </article>
          <article className="service reveal delay-2">
            <svg className="service-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>
            <h3>Asesoría Empresarial y Fiscal</h3>
            <p>Planificación fiscal y defensa administrativa, estructura corporativa, contratos y precios de transferencia, y asesoría financiera a socios y accionistas. Incluye servicios de tercerización (administración de nómina y outsourcing de personal) y de recursos humanos (perfiles de puesto, auditorías de nómina y asesoría laboral). En alianza con Excellence Consulting.</p>
          </article>
          <article className="service reveal">
            <svg className="service-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
            <h3>Creación de Patrimonio Internacional</h3>
            <p>Planes de ahorro e inversión en plataformas internacionales para todo tipo de inversionista: desde $10,000 de capital o aportes mensuales desde $300. Acceso a más de 160 mercados (acciones, ETFs, bonos y fondos mutuos), plataformas digitales en tiempo real, custodia en instituciones financieras de primer nivel y cuentas protegidas.</p>
          </article>
        </div>
      </div>
    </section>

    <section className="block">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="section-tag">Alianzas</div>
            <h2 className="section-title">Respaldados por socios de clase mundial</h2>
          </div>
          <p className="section-sub">Trabajamos con las mejores instituciones reguladas para ofrecer soluciones de primer nivel.</p>
        </div>
        <div className="alianzas-grid">
          <article className="alianza reveal">
            <div className="alianza-logo"><img src="/logos/prival.webp" alt="Prival Securities" /></div>
            <h4>Prival Securities</h4>
            <p>Intermediación bursátil regulada por SUGEVAL.</p>
            <div className="alianza-badges"><span className="alianza-badge">Puesto de bolsa</span><span className="alianza-badge">SUGEVAL</span></div>
          </article>
          <article className="alianza reveal delay-1">
            <div className="alianza-logo"><img src="/logos/palig.png" alt="Pan-American Life Insurance Group" /></div>
            <h4>Pan-American Life (PALIG)</h4>
            <p>Seguros de vida patrimoniales.</p>
            <div className="alianza-badges"><span className="alianza-badge">Supervisada por SUGESE</span><span className="alianza-badge">Calificación A (AM Best)</span><span className="alianza-badge">49+ países</span></div>
          </article>
          <article className="alianza reveal delay-2">
            <div className="alianza-logo"><img src="/logos/bmi.png" alt="BMI Financial Group" /></div>
            <h4>BMI Financial Group</h4>
            <p>Seguros de vida universales e indexados.</p>
            <div className="alianza-badges"><span className="alianza-badge">Supervisada por SUGESE</span><span className="alianza-badge">Calificación A (AM Best)</span></div>
          </article>
          <article className="alianza reveal delay-3">
            <div className="alianza-logo"><img className="logo-solid" src="/logos/masterzon.png" alt="Masterzon" /></div>
            <h4>Masterzon</h4>
            <p>Factoring Empresarial.</p>
            <div className="alianza-badges"><span className="alianza-badge">Descuento de facturas</span><span className="alianza-badge">Desde 2016</span></div>
          </article>
          <article className="alianza reveal">
            <div className="alianza-logo"><img src="/logos/excellence.png" alt="Excellence Consulting" /></div>
            <h4>Excellence Consulting</h4>
            <p>Asesoría empresarial y fiscal, tercerización y recursos humanos.</p>
            <div className="alianza-badges"><span className="alianza-badge">Presencia en Latinoamérica</span></div>
          </article>
          <article className="alianza reveal delay-1">
            <div className="alianza-logo"><svg className="alianza-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg></div>
            <h4>Plataformas Internacionales</h4>
            <p>Ahorro e inversión internacional con custodia en instituciones de primer nivel.</p>
            <div className="alianza-badges"><span className="alianza-badge">Desde $10,000</span><span className="alianza-badge">160+ mercados</span></div>
          </article>
          <article className="alianza reveal delay-2">
            <div className="alianza-logo"><svg className="alianza-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg></div>
            <h4>Red de Real Estate</h4>
            <p>Agentes certificados para inversión residencial y comercial.</p>
            <div className="alianza-badges"><span className="alianza-badge">Nacional e internacional</span></div>
          </article>
          <article className="alianza reveal delay-3">
            <div className="alianza-logo"><svg className="alianza-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg></div>
            <h4>Abogados Aliados</h4>
            <p>Estructuración de fideicomisos y planificación sucesoria.</p>
            <div className="alianza-badges"><span className="alianza-badge">Blindaje patrimonial</span></div>
          </article>
        </div>
      </div>
    </section>
  </main>
    </>
  );
}
