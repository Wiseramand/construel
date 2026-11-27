'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, Check, Mail, MapPin, Phone, Send } from 'lucide-react'
import { Reveal } from './reveal'

const process = [
  'Reunião de âmbito e requisitos do projecto.',
  'Levantamento técnico (site survey) e negociação de espaços.',
  'Proposta técnico-comercial chave-na-mão.',
]

export function Contact() {
  const [mailtoHref, setMailtoHref] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const phone = String(formData.get('phone') || '').trim()
    const service = String(formData.get('service') || '').trim()
    const message = String(formData.get('message') || '').trim()
    const subject = `Pedido de contacto — ${service}`
    const body = [
      `Nome: ${name}`,
      `E-mail: ${email}`,
      `Telefone: ${phone || 'Não indicado'}`,
      `Serviço pretendido: ${service}`,
      '',
      'Mensagem:',
      message,
    ].join('\n')
    setMailtoHref(`mailto:geral@construtel.co.ao?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
    setSubmitted(true)
  }

  return (
    <section className="contact-section section-dark" id="contact" aria-labelledby="contact-heading">
      <div className="contact-glow" aria-hidden="true" />
      <div className="site-container">
        <div className="contact-heading-row">
          <Reveal>
            <p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Contacto & processo comercial</p>
            <h2 id="contact-heading">Vamos desenhar a infraestrutura certa para o seu <span>projecto.</span></h2>
          </Reveal>
          <Reveal className="contact-heading-aside" delay={0.12}>
            <p>Conte-nos o que precisa. A nossa equipa acompanha o seu projecto desde o primeiro levantamento.</p>
            <a className="button button-orange" href="#contact-form">Solicitar contacto <ArrowRight aria-hidden="true" /></a>
          </Reveal>
        </div>

        <div className="contact-layout">
          <div className="contact-process-column">
            <Reveal><span className="contact-process-label">UM PROCESSO CLARO</span></Reveal>
            <div className="contact-process-list">
              {process.map((item, index) => (
                <Reveal className="process-step" key={item} delay={index * 0.08}>
                  <span className="process-number">0{index + 1}</span>
                  <p>{item}</p>
                  <span className="process-arrow"><ArrowRight aria-hidden="true" /></span>
                </Reveal>
              ))}
            </div>
            <Reveal className="contact-direct">
              <span className="contact-process-label">PREFERE FALAR DIRECTAMENTE?</span>
              <a href="tel:+244923690124"><Phone aria-hidden="true" /> +244 923 690 124</a>
              <a href="mailto:geral@construtel.co.ao"><Mail aria-hidden="true" /> geral@construtel.co.ao</a>
            </Reveal>
          </div>

          <Reveal className="contact-form-panel" delay={0.1} direction="left">
            <div className="form-panel-heading"><div><span>INICIAR CONVERSA</span><h3>Fale-nos do seu projecto.</h3></div><span className="form-mark"><Send aria-hidden="true" /></span></div>
            <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <label className="form-field"><span>Nome completo <i>*</i></span><input name="name" autoComplete="name" placeholder="O seu nome" required /></label>
                <label className="form-field"><span>E-mail <i>*</i></span><input name="email" type="email" autoComplete="email" placeholder="nome@empresa.com" required /></label>
                <label className="form-field"><span>Telefone</span><input name="phone" type="tel" autoComplete="tel" placeholder="+244" /></label>
                <label className="form-field"><span>Serviço pretendido <i>*</i></span><select name="service" defaultValue="" required><option value="" disabled>Seleccione uma área</option><option>Produtos</option><option>Desenho & Engenharia</option><option>Implementação</option><option>Outro</option></select></label>
                <label className="form-field form-field-full"><span>A sua mensagem <i>*</i></span><textarea name="message" rows={4} placeholder="Partilhe os requisitos ou o âmbito do seu projecto…" required /></label>
              </div>
              <div className="form-submit-row">
                <p>Os campos assinalados com <i>*</i> são obrigatórios.</p>
                <button className="button button-orange form-submit" type="submit">Preparar mensagem <ArrowRight aria-hidden="true" /></button>
              </div>
              {submitted && (
                <div className="form-status" role="status">
                  <span className="form-status-icon"><Check aria-hidden="true" /></span>
                  <p>A mensagem está preparada. Abra o seu cliente de e-mail para concluir o envio.</p>
                  <a href={mailtoHref}>Abrir mensagem <ArrowRight aria-hidden="true" /></a>
                </div>
              )}
              <p className="form-privacy">O formulário prepara uma mensagem no seu cliente de e-mail. Não é feito qualquer envio automático.</p>
            </form>
          </Reveal>
        </div>
        <div className="contact-bottomline"><span>06 — VAMOS CONVERSAR</span><span><MapPin aria-hidden="true" /> LUANDA, ANGOLA</span></div>
      </div>
    </section>
  )
}
