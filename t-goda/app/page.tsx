import HeroSection from '@/components/home/HeroSection'
import FeatureCards from '@/components/home/FeatureCards'
import TrendingDestinations from '@/components/home/TrendingDestinations'
import SummerBanner from '@/components/home/SummerBanner'
import Newsletter from '@/components/home/Newsletter'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureCards />
      <TrendingDestinations />
      <SummerBanner />
      <Newsletter />
    </>
  )
}
