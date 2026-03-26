import Header from '@/components/Header'
import HeroBanner from '@/components/HeroBanner'
import CourseGrid from '@/components/CourseGrid'
import BenefitsGrid from '@/components/BenefitsGrid'
import Testimonials from '@/components/Testimonials'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CourseGrid />
      <BenefitsGrid />
      <Testimonials />
    </>
  )
}

