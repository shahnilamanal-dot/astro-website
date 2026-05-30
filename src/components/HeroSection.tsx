import { sanityClient } from '@/lib/sanity'
import { urlFor } from '@/lib/sanityImage'
import HeroScene from './HeroScene'

const LOCAL_HERO = '/images/hero-banner.jpg'

async function getBackgroundUrl(): Promise<string> {
  try {
    const data = await sanityClient.fetch(
      `*[_type == "homePage"][0]{ heroBackgroundVideo }`,
      {},
      { next: { revalidate: 3600 } }
    )
    if (!data?.heroBackgroundVideo) return LOCAL_HERO
    return urlFor(data.heroBackgroundVideo).width(1920).auto('format').url()
  } catch {
    return LOCAL_HERO
  }
}

export default async function HeroSection() {
  const backgroundUrl = await getBackgroundUrl()
  return <HeroScene backgroundUrl={backgroundUrl} />
}
