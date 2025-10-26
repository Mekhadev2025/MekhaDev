import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Achievements from './components/Achievements'
import Leadership from './components/Leadership'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { ThemeProvider } from './contexts/ThemeContext'
import MouseFollower from './components/MouseFollower'
import ScrollProgressBar from './components/ScrollProgressBar'
import './App.css'

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="App min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 overflow-x-hidden">
        <MouseFollower />
        <ScrollProgressBar />
        <Header />
        
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Education />
          <Achievements />
          <Leadership />
          <Contact />
        </main>
        
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
