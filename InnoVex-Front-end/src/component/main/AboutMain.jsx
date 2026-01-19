import React from 'react'
import Banner from '../common/Banner'
import About from '../page/about/about'
import CtaSection from '../page/home/CtaSection'
import AboutUsSection from '../page/home/AboutUsSection'
import CompanyActivities from '../page/about/Counter'
import Culture from '../page/about/Culture'
import History from '../page/about/History'

const AboutMain = () => {
  return (
    <>
    <Banner/>
    <History/>
  <About/>
  {/* <Culture/> */}
  
  <CompanyActivities/>
  <CtaSection/>
    </>
  )
}

export default AboutMain