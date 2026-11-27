import Image from 'next/image'
import { ArrowUpRight, Compass, Handshake, Target } from 'lucide-react'
import { Reveal } from './reveal'

const principles = [
  {
    icon: Compass,
    label: 'VISÃO',
    text: 'Ser uma empresa de referência no mercado angolano das telecomunicações, reconhecida pela excelência na prestação de serviços, inovação tecnológica, eficiência operacional, qualidade das suas soluções e compromisso com os clientes, contribuindo para o desenvolvimento das infra-estruturas de telecomunicações em Angola.',
  },
  {
    icon: Target,
    label: 'MISSÃO',
    text: 'Prestar serviços especializados no sector das telecomunicações, através de soluções técnicas inovadoras, eficientes e de elevada qualidade, assegurando a manutenção, construção, instalação, gestão e optimização de infra-estruturas e equipamentos, com profissionais qualificados, responsabilidade, segurança e compromisso com a satisfação dos clientes.',
  },
  {
    icon: Handshake,
    label: 'COMPROMISSO',
    text: 'Contribuir para o desenvolvimento tecnológico de Angola, criando valor para clientes, colaboradores e parceiros.',
  },
]

export function About() {
  return (
    <section className="about-section section-light" id="about" aria-labelledby="about-heading">
      <div className="site-container">
        <div className="about-layout">
          <Reveal className="about-image-column" direction="right">
            <div className="about-image-frame">
              <Image src="/images/engineering-team.png" alt="Engenheiros angolanos analisam desenhos técnicos num local de instalação de telecomunicações." fill sizes="(max-width: 900px) 100vw, 32vw" className="cover-image" />
              <div className="image-caption"><span className="caption-number">01 / 03</span><span>Engenharia no terreno</span></div>
            </div>
            <div className="image-side-note"><span className="image-side-rule" /> Talento angolano. Alcance nacional.</div>
          </Reveal>

          <Reveal className="about-intro" delay={0.12}>
            <p className="eyebrow eyebrow-dark"><span className="eyebrow-dot" /> Quem somos</p>
            <h2 id="about-heading">Um parceiro angolano, de projecto à <span className="heading-accent">operação.</span></h2>
            <p>A Construtel Serviços, Limitada é uma empresa de direito angolano criada para apoiar profissionalmente as indústrias tecnológicas, com particular incidência nas telecomunicações.</p>
            <p>Fornecemos produtos e equipamentos de infra-estrutura, assegurando a sua montagem, integração e manutenção com elevados padrões de qualidade.</p>
            <p>Preparamos o rollout da infraestrutura específica de cada cliente, combinando produto, engenharia e implementação — sempre com as suas necessidades como ponto de partida.</p>
            <a className="text-link" href="#services">Conheça a nossa oferta <ArrowUpRight aria-hidden="true" /></a>
            <div className="about-signature"><span className="signature-mark" aria-hidden="true" /><span><strong>Construtel Serviços, Limitada</strong><small>Engenharia com raízes em Angola</small></span></div>
          </Reveal>

          <Reveal className="about-principles" delay={0.2} direction="left">
            {principles.map(({ icon: Icon, label, text }) => (
              <article className="principle" key={label}>
                <div className="principle-heading"><span className="principle-icon"><Icon aria-hidden="true" /></span><h3>{label}</h3><span className="principle-rule" /></div>
                <p>{text}</p>
              </article>
            ))}
          </Reveal>
        </div>
        <div className="about-bottomline"><span>02 — QUEM SOMOS</span><span>Parceiro em todas as fases da infraestrutura</span><span>ANGOLA · DESDE O PRIMEIRO DIA</span></div>
      </div>
    </section>
  )
}
