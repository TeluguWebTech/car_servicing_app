import React from 'react'
import Bnner from './Bnner'
import RideGrid from './RideTile'
import Bookingbutton from './Bookingbutton'
import FAQ from './FAQ'
import WorkshopCarousel from './WorkshopCarousel'
import Footer from './Footer'


const LandingPage = () => {
  return (
    <div>
    
      <Bnner/>
      <RideGrid/>
      <Bookingbutton/>
      <FAQ />
      <WorkshopCarousel />
      <Footer />
    </div>
  )
}

export default LandingPage
