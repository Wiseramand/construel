import Image from 'next/image'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { CountUp } from './count-up'
import { Reveal } from './reveal'

const metrics = [
  { value: 4, suffix: '', announcement: '4', label: 'Parceiros certificados\npela UNITEL, SA.' },
  { value: 10, suffix: '+', announcement: '10 ou mais', label: 'Marcas internacionais\nde referência' },
  { value: 360, suffix: '°', announcement: '360 graus', label: 'Do produto à\nimplementação' },
]

export function Hero() {
  return (
    <section className="hero-section" id="top" aria-labelledby="hero-heading">
      <div className="hero-image-wrap" aria-hidden="true">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Torre%20de%20telecomunica%C3%A7%C3%B5es%20sobre%20a%20cidade%20ao%20p%C3%B4r%20do%20sol-lmgvlRPEu2DZWkQ4oXhvFS5i5keKxc.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-image"
        />
      </div>
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-grid-texture" aria-hidden="true" />
      <div className="hero-light-trail hero-light-trail-one" aria-hidden="true" />
      <div className="hero-light-trail hero-light-trail-two" aria-hidden="true" />
      <div className="hero-light-arc hero-light-arc-one" aria-hidden="true" />
      <div className="hero-light-arc hero-light-arc-two" aria-hidden="true" />
      <div className="hero-light-glow" aria-hidden="true" />

      <div className="hero-content site-container">
        <Reveal className="hero-copy">
          <p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Infraestruturas de telecomunicações <span className="eyebrow-separator">·</span> Angola</p>
          <h1 id="hero-heading">Infra-estruturas<br />que ligam o <span>futuro.</span></h1>
          <p className="hero-description">Desenho, fornecimento, implementação e manutenção — um parceiro para todo o ciclo da sua infraestrutura de telecomunicações.</p>
          <div className="hero-actions">
            <a className="button button-orange" href="#projects">Explorar projectos <ArrowRight aria-hidden="true" /></a>
            <a className="button button-ghost" href="#about">Conheça a Construtel <ArrowUpRight aria-hidden="true" /></a>
          </div>
          <div className="hero-location"><span className="location-line" /> Luanda, Angola <span className="location-coordinates">08°49′ S · 13°14′ E</span></div>
        </Reveal>
      </div>

      <a className="hero-scroll" href="#about" aria-label="Descer para conhecer a Construtel">
        <span>Deslize para explorar</span><ArrowDown aria-hidden="true" />
      </a>

      <div className="hero-stats site-container" aria-label="Indicadores da Construtel">
        <div className="hero-stats-intro"><span className="stats-kicker">Experiência integrada</span><span>Capacidade que acompanha<br />cada etapa do projecto.</span></div>
        {metrics.map((metric, index) => (
          <div className="stat-item" key={metric.value}>
            <span className="stat-index">0{index + 1}</span>
            <strong><CountUp target={metric.value} suffix={metric.suffix} announcement={metric.announcement} /></strong>
            <span className="stat-label">{metric.label}</span>
          </div>
        ))}
      </div>
      <span className="hero-side-label" aria-hidden="true">INFRAESTRUTURAS · ENGENHARIA · CONECTIVIDADE</span>
    </section>
  )
}
