import type { Metadata } from 'next'
import '@fontsource/space-grotesk/300.css'
import '@fontsource/space-grotesk/400.css'
import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/600.css'
import '@fontsource/space-grotesk/700.css'
import '@tabler/icons-webfont/dist/tabler-icons-outline.min.css'
import './globals.css'
import { getContent } from '@/cms/store'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const { site } = getContent()
  let base: URL
  try { base = new URL(site.url) } catch { base = new URL('https://72dev-btp.com') }
  return {
    title: { default: site.seoTitle, template: `%s | ${site.name}` },
    description: site.seoDescription,
    metadataBase: base,
    openGraph: { title: site.seoTitle, description: site.seoDescription, type: 'website' },
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
