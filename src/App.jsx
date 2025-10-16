import React from 'react'
import HeroSection from './Components/HeroSection'
import TrendingNow from './Components/TrendingNow'
import ReasonsCard from './Components/ReasonsCard'
import FAQSection from './Components/FAQSection'
import Footer from './Components/Footer'


const App = () => {
  return (
    <div>

      <HeroSection></HeroSection>
      <TrendingNow></TrendingNow>
      <ReasonsCard></ReasonsCard>
      <FAQSection></FAQSection>
      <Footer></Footer>
      
    </div>
  )
}

export default App