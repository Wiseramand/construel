import { SiteNav } from './site-nav'
import { Hero } from './hero'
import { PromoVideo } from './promo-video'
import { About } from './about'
import { Services } from './services'
import { Partners } from './partners'
import { Portfolio } from './portfolio'
import { Contact } from './contact'
import { Footer } from './footer'
import { LiveChat } from './live-chat'

export function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <PromoVideo />
        <About />
        <Services />
        <Partners />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
      <LiveChat />
    </>
  )
}
