import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Hero from '../components/home/Hero'
import CompanyLogos from '../components/home/CompanyLogos'
import CategoryGrid from '../components/home/CategoryGrid'
import CTASection from '../components/home/CTASection'
import FeaturedJobsGrid from '../components/home/FeaturedJobsGrid'
import LatestJobsList from '../components/home/LatestJobsList'
import { useFeaturedJobs, useLatestJobs } from '../hooks/useJobs'

export default function LandingPage() {
    const { jobs: featured, loading: featuredLoading } = useFeaturedJobs()
    const { jobs: latest, loading: latestLoading } = useLatestJobs()

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
                <Hero />
                <CompanyLogos />
                <CategoryGrid />
                <CTASection />
                <FeaturedJobsGrid jobs={featured} loading={featuredLoading} />
                <LatestJobsList jobs={latest} loading={latestLoading} />
            </main>
            <Footer />
        </div>
    )
}
