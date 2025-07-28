import React from 'react'
import Navbar from './components/navbar'
import './globals.css'
import HeroSection from './components/hero-section'
import TechStack from './components/techstack'
import Projects from './components/projects'
import Footer from './components/Footer'
import About from './components/about'
import Contact from './components/contact'

const Home = () => {
  return (
      <>
          <Navbar/>
          <HeroSection/>
          <div className='bg-gray-900 w-screen h-9'></div>
          <About/>
          <TechStack/>
          <Projects/>
          <Contact showModal={false} closeModal={() => {}} />
          <Footer/>
      </>
  )
}

export default Home