import { sanityClient } from '@/lib/sanity'
import { urlFor } from '@/lib/sanityImage'
import AboutScene from './AboutScene'
import ProductShowcase from './ProductShowcase'

async function getAboutImageUrl(): Promise<string> {
  try {
    const data = await sanityClient.fetch(
      `*[_type == "homePage"][0]{ aboutImage }`,
      {},
      { next: { revalidate: 3600 } }
    )
    return data?.aboutImage
      ? urlFor(data.aboutImage).width(900).auto('format').url()
      : '/images/about.jpg'
  } catch {
    return '/images/about.jpg'
  }
}

export default async function AboutSection() {
  const aboutUrl = await getAboutImageUrl()
  return (
    <div id="about">
      <AboutScene imageUrl={aboutUrl} />
      <ProductShowcase />
    </div>
  )
}
