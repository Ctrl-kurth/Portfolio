import React from 'react'
import Navbar from './components/navbar'
import './globals.css'
import HeroSection from './components/hero-section'
import TechStack from './components/techstack'
import Projects from './components/projects'
import Footer from './components/Footer'

const Home = () => {
  return (
      <>
          <Navbar/>
          <HeroSection/>
          <TechStack/>
          <Projects/>
          <Footer/>
      </>
  )
}

export default Home