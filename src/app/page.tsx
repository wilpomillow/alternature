  // src/app/page.tsx
  import Footer from '@/components/Footer'
  import DiscoveryPane from '@/components/DiscoveryPane'
  import { getGreenAlternatives } from '@/lib/recommendations'
  import { randomBytes } from 'crypto'
  import { unstable_noStore as noStore } from 'next/cache'
  import EcoScoreExplainer from "@/components/EcoScoreExplainer" 
  import ReviewsCarousel from "@/components/ReviewsCarousel"
  import StatisticsBanner from "@/components/StatisticsBanner"   

  export const dynamic = 'force-dynamic'
  export const revalidate = 0

  export default async function Home() {
    noStore() // ensure this page & its data aren't cached 

    const initialSkus = (await getGreenAlternatives()) ?? []
    const shuffleSeed = randomBytes(4).readUInt32LE(0) // new each request

    return (
      <main className="min-h-screen bg-white flex flex-col">
        <DiscoveryPane initialSkus={initialSkus} shuffleSeed={shuffleSeed} />
        <div className="-mt-4 md:-mt-6 lg:-mt-8">
        <EcoScoreExplainer compact />  
        <StatisticsBanner />
        <ReviewsCarousel />
        <Footer />
        </div>
      </main>
    )
  }
