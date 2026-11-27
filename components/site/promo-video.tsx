import { Reveal } from './reveal'

const promoVideoSource = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Construtel-Promo-w73HubDOw78LMQSGtYTf1dv2pdsnhB.mp4'

export function PromoVideo() {
  return (
    <section className="promo-section" id="promo-video" aria-labelledby="promo-heading">
      <div className="site-container promo-layout">
        <Reveal className="promo-copy">
          <p className="eyebrow eyebrow-dark"><span className="eyebrow-dot" /> Construtel em movimento</p>
          <h2 id="promo-heading">Engenharia que liga <span>Angola.</span></h2>
          <p>Conheça a Construtel através do nosso vídeo promocional e descubra como ligamos tecnologia, engenharia e implementação.</p>
        </Reveal>

        <Reveal className="promo-media" delay={0.12}>
          <figure>
            <div className="promo-video-frame">
              <video className="promo-video" controls preload="metadata" playsInline aria-label="Vídeo promocional da Construtel">
                <source src={promoVideoSource} type="video/mp4" />
                O seu navegador não suporta vídeo HTML5.
              </video>
            </div>
            <figcaption className="promo-caption">
              <span>Construtel Serviços, Limitada</span>
              <span>Luanda · Angola</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
