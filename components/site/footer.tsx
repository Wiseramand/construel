import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { BrandMark } from './brand-mark'

const footerLinks = [
  { label: 'Quem somos', href: '#about' },
  { label: 'Produtos & serviços', href: '#services' },
  { label: 'Experiência & parceiros', href: '#partners' },
  { label: 'Portfólio de projectos', href: '#projects' },
  { label: 'Contactos', href: '#contact' },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-topline" />
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a className="wordmark footer-wordmark" href="#top" aria-label="Construtel — voltar ao início">
              <BrandMark />
              <span className="wordmark-copy">
                <span className="wordmark-name">CONSTRUTEL</span>
                <span className="wordmark-caption">ENGENHARIA & TELECOMUNICAÇÕES</span>
              </span>
            </a>
            <p>Infraestruturas de telecomunicações. Desenho, fornecimento, implementação e manutenção em Angola.</p>
            <span className="footer-company">Construtel Serviços, Limitada.</span>
          </div>
          <div className="footer-links-column">
            <span className="footer-label">EXPLORAR</span>
            <nav aria-label="Navegação do rodapé">
              {footerLinks.map((link) => <a key={link.href} href={link.href}>{link.label}<ArrowUpRight aria-hidden="true" /></a>)}
            </nav>
          </div>
          <div className="footer-contact-column">
            <span className="footer-label">CONTACTOS</span>
            <a href="tel:+244923690124"><Phone aria-hidden="true" /> +244 923 690 124</a>
            <a href="tel:+244946608395"><Phone aria-hidden="true" /> +244 946 608 395</a>
            <a href="mailto:geral@construtel.co.ao"><Mail aria-hidden="true" /> geral@construtel.co.ao</a>
            <p className="footer-address"><MapPin aria-hidden="true" /><span>Edifício da Unta, Coqueiro<br />Rua Rainha Gingas<br />Luanda, República de Angola.</span></p>
          </div>
          <div className="footer-identification">
            <span className="footer-label">IDENTIFICAÇÃO</span>
            <span>NIF <strong>5417042986</strong></span>
            <a href="https://www.construtel.co.ao" target="_blank" rel="noreferrer">www.construtel.co.ao <ArrowUpRight aria-hidden="true" /></a>
            <a className="back-to-top" href="#top">Voltar ao topo <ArrowUp aria-hidden="true" /></a>
          </div>
        </div>
        <div className="footer-bottom"><span>© 2026 Construtel Serviços, Limitada.</span><span>Infraestruturas que ligam o futuro.</span><span>Luanda · Angola</span></div>
      </div>
    </footer>
  )
}
