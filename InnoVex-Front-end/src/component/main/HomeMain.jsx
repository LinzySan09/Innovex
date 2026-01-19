import React from 'react'
import HeroSection from '../page/home/HeroSection'
import AboutUsSection from '../page/home/AboutUsSection'
import ServiceSection from '../page/home/ServiceSection'
import BlogSection from '../page/home/BlogSection'
import Testimonial from '../page/home/Testimonial'
import TestimonialSection from '../page/home/Testimonial'
import CtaSection from '../page/home/CtaSection'
import ClientSection from '../page/home/ClientSection'
// import ClientSection from '../page/home/ClientSection'

const HomeMain = () => {
  return (
   <>
   <HeroSection/>
   <AboutUsSection/>
  
   <ServiceSection/>
   {/* <div className='hidden'> */}
   <BlogSection />
   <ClientSection/>
   {/* </div> */}
   <TestimonialSection/>
   <CtaSection/>
   
   </>
  )
}

export default HomeMain