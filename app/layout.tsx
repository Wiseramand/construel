import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Construtel — Infraestruturas que ligam o futuro',
  description: 'Desenho, fornecimento, implementação e manutenção de infraestruturas de telecomunicações em Angola. Um parceiro para todo o ciclo do seu projecto.',
  applicationName: 'Construtel Serviços, Limitada',
  openGraph: {
    title: 'Construtel — Infraestruturas que ligam o futuro',
    description: 'Engenharia, produtos e implementação para infraestruturas de telecomunicações em Angola.',
    locale: 'pt_AO',
    type: 'website',
    siteName: 'Construtel',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Construtel — Infraestruturas que ligam o futuro',
    description: 'Engenharia, produtos e implementação para infraestruturas de telecomunicações em Angola.',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#06152F',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-AO">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
