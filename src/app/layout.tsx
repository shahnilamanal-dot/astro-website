import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import { sanityClient } from '@/lib/sanity'
import { urlFor } from '@/lib/sanityImage'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Astro',
  description: 'Astro Gaming PC Cases',
}

async function getLogoUrl(): Promise<string | undefined> {
  try {
    const settings = await sanityClient.fetch(
      `*[_type == "siteSettings"][0]{ logo }`,
      {},
      { next: { revalidate: 3600 } }
    )
    if (!settings?.logo) return '/images/logo.png'
    return urlFor(settings.logo).height(80).auto('format').url()
  } catch {
    return '/images/logo.png'
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const logoUrl = await getLogoUrl()

  return (
    <html lang="en" style={{ backgroundColor: '#0a0a0f' }}>
      <body className={`${inter.variable} antialiased relative`} style={{ backgroundColor: '#0a0a0f', minHeight: '100vh' }}>
        <Navbar logoUrl={logoUrl} />
        {children}
      </body>
    </html>
  )
}
