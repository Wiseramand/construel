import { ArrowUpRight, BadgeCheck, Globe2 } from 'lucide-react'
import { CountUp } from './count-up'
import { Reveal } from './reveal'

const partners = ['UNITEL', 'ALCATEL-LUCENT', 'MULTITEL', 'ACS', 'STARTEL', 'AFRICELL', 'ANGOLA TELECOM', 'CERAGON', 'TELRAD', 'ERICSSON']

export function Partners() {
  return (
    <section className="partners-section" id="partners" aria-labelledby="partners-heading">
      <div className="partners-backdrop" aria-hidden="true" />
      <div className="site-container partners-content">
        <div className="partners-copy">
          <Reveal>
            <p className="eyebrow eyebrow-dark"><span className="eyebrow-dot" /> Experiência & Parceiros</p>
            <h2 id="partners-heading">Experiência no terreno. <span className="heading-accent">Parcerias</span> que ampliam possibilidades.</h2>
            <p className="partners-description">A Construtel implementa projectos de grande dimensão com parceiros tecnológicos e uma equipa especializada.</p>
            <p className="partners-description">Mantemos relações em diferentes mercados para identificar a melhor relação preço/qualidade para cada cliente.</p>
            <a className="text-link" href="#contact">Conhecer parceiros <ArrowUpRight aria-hidden="true" /></a>
          </Reveal>
          <div className="partner-stats">
            <Reveal className="partner-stat-card">
              <BadgeCheck aria-hidden="true" />
              <strong><CountUp target={4} announcement="4" /></strong>
              <span>Parceiros certificados pela UNITEL, SA.</span>
            </Reveal>
            <Reveal className="partner-stat-card" delay={0.1}>
              <Globe2 aria-hidden="true" />
              <strong><CountUp target={10} suffix="+" announcement="10 ou mais" /></strong>
              <span>Marcas internacionais de referência.</span>
            </Reveal>
          </div>
        </div>

        <Reveal className="partner-list-panel" delay={0.14} direction="left">
          <div className="partner-list-heading"><span>Uma rede de confiança</span><span>ANGOLA & MERCADOS GLOBAIS</span></div>
          <div className="partner-list" aria-label="Parceiros e marcas de referência">
            {partners.map((partner, index) => (
              <div className="partner-name" key={partner}><span className="partner-index">{String(index + 1).padStart(2, '0')}</span><span>{partner}</span><ArrowUpRight aria-hidden="true" /></div>
            ))}
          </div>
          <p className="partner-disclaimer">Nomes apresentados como texto. Marcas e logótipos pertencem aos respectivos titulares.</p>
        </Reveal>
      </div>
      <div className="site-container"><div className="partners-bottomline"><span>04 — RELAÇÕES DE CONFIANÇA</span><span>Experiência local. Perspectiva global.</span></div></div>
    </section>
  )
}
