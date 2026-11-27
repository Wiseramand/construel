'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Cable, DraftingCompass, Network, Plus, RadioTower, X } from 'lucide-react'
import { Reveal } from './reveal'

const services = [
  {
    number: '01',
    category: 'OFERTA INTEGRADA',
    title: 'Produtos',
    description: 'Equipamento e infra-estrutura seleccionados para responder às necessidades de cada cliente.',
    image: '/images/network-infrastructure.png',
    alt: 'Equipamento e armários técnicos de telecomunicações numa instalação organizada.',
    icon: Network,
    items: ['Torres e cabines técnicas', 'Centros de comutação e data centres', 'Sistemas de energia e HVAC', 'Infra-estrutura de apoio a estações', 'Material RF, fibra óptica e soluções à medida'],
  },
  {
    number: '02',
    category: 'DO DESENHO À SOLUÇÃO',
    title: 'Desenho & Engenharia',
    description: 'Engenharia multidisciplinar para projectos dimensionados ao terreno e ao prazo.',
    image: '/images/engineering-team.png',
    alt: 'Engenheiros africanos a estudar o plano de uma instalação de telecomunicações.',
    icon: DraftingCompass,
    items: ['Engenharia civil e estrutural', 'Engenharia mecânica e eléctrica', 'Engenharia electrónica', 'Rádio frequência', 'Desenho de redes de fibra óptica'],
  },
  {
    number: '03',
    category: 'CHAVE-NA-MÃO',
    title: 'Implementação',
    description: 'Gestão no terreno, instalação e comissionamento com controlo de qualidade.',
    image: '/images/fiber-installation.png',
    alt: 'Técnicos angolanos com equipamento de segurança inspeccionam uma instalação de telecomunicações.',
    icon: RadioTower,
    items: ['Gestão de projectos e controlo de qualidade', 'Apoio logístico, fabricação e construção', 'Arvoramento e instalação', 'Testes e comissionamento', 'Site survey, negociação de espaços e backbone FO'],
  },
]

export function Services() {
  const [activeService, setActiveService] = useState<string | null>(null)

  return (
    <section className="services-section section-dark" id="services" aria-labelledby="services-heading">
      <div className="site-container">
        <div className="services-head">
          <Reveal className="services-heading-block">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> O que fazemos</p>
            <h2 id="services-heading">Uma oferta integrada para todo o ciclo da <span>infraestrutura.</span></h2>
          </Reveal>
          <Reveal className="services-intro" delay={0.12}>
            <p>Produtos, engenharia e implementação que se complementam — do desenho ao comissionamento.</p>
            <a className="text-link text-link-light" href="#contact">Fale com a nossa equipa <ArrowRight aria-hidden="true" /></a>
          </Reveal>
        </div>

        <div className="service-grid">
          {services.map(({ number, category, title, description, image, alt, icon: Icon, items }, index) => {
            const isActive = activeService === number
            return (
              <Reveal key={number} className={`service-card${isActive ? ' service-card-active' : ''}`} delay={index * 0.09}>
                <div className="service-card-image">
                  <Image src={image} alt={alt} fill sizes="(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 30vw" className="cover-image" />
                  <div className="service-image-overlay" />
                  <span className="service-icon"><Icon aria-hidden="true" /></span>
                  <span className="service-category"><i />{category}</span>
                  <span className="service-number">{number}</span>
                  <div className="service-card-copy"><h3>{title}</h3><p>{description}</p></div>
                  <button className="service-expand" type="button" aria-expanded={isActive} aria-label={`${isActive ? 'Fechar' : 'Ver'} detalhes de ${title}`} onClick={() => setActiveService(isActive ? null : number)}>
                    {isActive ? <X aria-hidden="true" /> : <Plus aria-hidden="true" />}
                  </button>
                </div>
                <div className={`service-details${isActive ? ' is-expanded' : ''}`} aria-hidden={!isActive} inert={!isActive}>
                  <div className="service-details-heading"><span>ÂMBITO DE ACTUAÇÃO</span><Cable aria-hidden="true" /></div>
                  <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
                  <a href="#contact" onClick={() => setActiveService(null)}>Conversar sobre este serviço <ArrowRight aria-hidden="true" /></a>
                </div>
              </Reveal>
            )
          })}
        </div>
        <div className="services-bottom"><span>03 — CAPACIDADES</span><span>01 parceiro · 03 frentes de trabalho · 01 solução completa</span><span>DO DESENHO À OPERAÇÃO</span></div>
      </div>
    </section>
  )
}
