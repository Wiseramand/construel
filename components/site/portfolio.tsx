'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Reveal } from './reveal'

const projects = [
  {
    number: '01',
    category: 'TORRES & ESTAÇÕES',
    title: 'Infraestrutura de acesso',
    description: 'Desenho, fornecimento e implementação de estações — desde soluções de fast deployment a projectos green field standard.',
    image: '/images/hero-telecom.png',
    alt: 'Torre de telecomunicações com antenas diante da paisagem urbana ao entardecer.',
  },
  {
    number: '02',
    category: 'CABINES TÉCNICAS & RÁDIO',
    title: 'Sistemas de rádio',
    description: 'Cabines, shelters e instalação de sistemas de rádio e micro-ondas, integrados como uma solução chave-na-mão.',
    image: '/images/network-infrastructure.png',
    alt: 'Equipamento técnico e cabines de uma infraestrutura de telecomunicações.',
  },
  {
    number: '03',
    category: 'FIBRA ÓPTICA',
    title: 'Redes de fibra',
    description: 'Construção de redes de acesso e backbone — da abertura de vala às caixas de visita, fusões e terminações em ODF.',
    image: '/images/fiber-installation.png',
    alt: 'Técnicos a trabalhar numa instalação de telecomunicações no terreno.',
  },
  {
    number: '04',
    category: 'CENTROS DE DADOS',
    title: 'Centros de dados modulares',
    description: 'Desenho, fornecimento e implementação de centros de dados modulares, da infraestrutura de suporte à sala operacional.',
    image: '/images/engineering-team.png',
    alt: 'Equipa de engenharia a rever os planos de uma instalação técnica.',
  },
]

export function Portfolio() {
  const galleryRef = useRef<HTMLDivElement>(null)
  const [activeSlide, setActiveSlide] = useState(0)

  const scrollToSlide = (index: number) => {
    const gallery = galleryRef.current
    const slide = gallery?.children.item(index)
    if (!gallery || !(slide instanceof HTMLElement)) return

    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    gallery.scrollTo({ left: slide.offsetLeft, behavior })
    setActiveSlide(index)
  }

  const moveGallery = (direction: -1 | 1) => {
    scrollToSlide((activeSlide + direction + projects.length) % projects.length)
  }

  const updateActiveSlide = () => {
    const gallery = galleryRef.current
    if (!gallery) return

    const galleryLeft = gallery.getBoundingClientRect().left
    const nearestSlide = Array.from(gallery.children).reduce((nearest, slide, index) => {
      const distance = Math.abs(slide.getBoundingClientRect().left - galleryLeft)
      return distance < nearest.distance ? { index, distance } : nearest
    }, { index: 0, distance: Number.POSITIVE_INFINITY })

    setActiveSlide((current) => current === nearestSlide.index ? current : nearestSlide.index)
  }

  return (
    <section className="portfolio-section section-dark" id="projects" aria-labelledby="projects-heading">
      <div className="site-container">
        <div className="portfolio-heading-row">
          <Reveal>
            <p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Portfólio de projectos</p>
            <h2 id="projects-heading">Infraestruturas preparadas para ligar pessoas e <span>negócios.</span></h2>
            <p className="portfolio-lede">Soluções dimensionadas ao terreno, ao prazo e aos requisitos de cada cliente.</p>
          </Reveal>
          <div className="gallery-navigation">
            <div className="gallery-controls" role="group" aria-label="Controlos da galeria">
              <button type="button" onClick={() => moveGallery(-1)} aria-controls="projects-carousel" aria-label="Projecto anterior"><ArrowLeft aria-hidden="true" /></button>
              <button type="button" onClick={() => moveGallery(1)} aria-controls="projects-carousel" aria-label="Projecto seguinte"><ArrowRight aria-hidden="true" /></button>
            </div>
            <div className="carousel-indicators" role="group" aria-label="Escolher projecto">
              {projects.map((project, index) => (
                <button
                  key={project.number}
                  type="button"
                  aria-label={`Ver projecto ${index + 1}: ${project.title}`}
                  aria-current={activeSlide === index ? 'true' : undefined}
                  onClick={() => scrollToSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="portfolio-gallery" id="projects-carousel" ref={galleryRef} onScroll={updateActiveSlide} role="group" aria-roledescription="carrossel" aria-label="Soluções dimensionadas ao terreno">
          {projects.map((project, index) => (
            <Reveal className="portfolio-card" key={project.number} delay={index * 0.06}>
              <article className="portfolio-slide" role="group" aria-roledescription="slide" aria-label={`${index + 1} de ${projects.length}: ${project.title}`}>
                <div className="portfolio-card-image">
                  <Image src={project.image} alt={project.alt} fill sizes="(max-width: 640px) 86vw, (max-width: 1000px) 58vw, 42vw" className="cover-image" />
                  <div className="portfolio-image-shade" />
                  <span className="portfolio-index">{project.number} <i /> 04</span>
                  <span className="portfolio-arrow" aria-hidden="true"><ArrowUpRight /></span>
                </div>
                <div className="portfolio-card-copy">
                  <span className="portfolio-category"><i />{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="portfolio-footnote"><span>05 — ÁREAS DE PROJECTO</span><span>Imagens ilustrativas. Não representam projectos identificados.</span><a href="#contact">Falar sobre um projecto <ArrowRight aria-hidden="true" /></a></div>
      </div>
    </section>
  )
}
