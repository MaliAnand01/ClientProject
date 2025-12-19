import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FestivelIntro from './components/FestivelIntro'
import ProductGrid from './components/ProductGrid'
import Trust from './components/Trust'
import CTA from './components/CTA'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='min-h-screen'>
      <Navbar/>
      <Hero/>
      <FestivelIntro/>
      <ProductGrid/>
      <Trust/>
      <CTA/>
      <Footer/>
    </div>
  )
}

export default App