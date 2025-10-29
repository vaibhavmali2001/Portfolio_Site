import React from 'react'
import NavBar from './NavBar'
import HeroSection from './HeroSection'
import Projects from './Projects'
import Footer from './Footer'
import Skills from './Skills'
import Contact from './Contact'
import About from './About'

export default function Home() {
  return (
    <div>
        <NavBar/>
        <HeroSection/>
        <About/>
        <Projects/>
        <Skills/>
        <Contact/>
        <Footer/>
    </div>
  )
}
