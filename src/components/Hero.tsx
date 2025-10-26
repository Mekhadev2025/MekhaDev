import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Github, Linkedin, Mail, Sparkles, Zap } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return
      
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      
      const xPos = (clientX / innerWidth) * 100
      const yPos = (clientY / innerHeight) * 100
      
      heroRef.current.style.setProperty('--mouse-x', `${xPos}%`)
      heroRef.current.style.setProperty('--mouse-y', `${yPos}%`)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.5,
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8
      }
    }
  }

  const scrollToNext = () => {
    const aboutSection = document.querySelector('#about')
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="min-h-screen flex items-center justify-center relative overflow-hidden animated-bg"
      style={{
        background: `
          radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(102, 126, 234, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 20% 80%, rgba(168, 85, 247, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(245, 87, 108, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(79, 172, 254, 0.08) 0%, transparent 50%)
        `
      }}
    >
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl"
          animate={{
            y: [-10, 10, -10],
            rotate: [0, 5, 0, -5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-br from-pink-400/15 to-orange-600/15 rounded-full blur-3xl"
          animate={{
            y: [-15, 15, -15],
            rotate: [0, -5, 0, 5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        <motion.div 
          className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-br from-cyan-400/10 to-blue-600/10 rounded-full blur-3xl"
          animate={{
            y: [-12, 12, -12],
            rotate: [0, 3, 0, -3, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
        />
        
        {/* Geometric Shapes */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-4 h-4 bg-blue-500 rounded-full opacity-60"
          animate={{
            y: [0, -30, 0],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/4 w-6 h-6 border-2 border-purple-500 rotate-45 opacity-40"
          animate={{
            rotate: [45, 225, 45],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/6 w-3 h-3 bg-pink-500 opacity-50"
          animate={{
            x: [0, 20, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container-custom section-padding relative z-10">
        <motion.div
          className="text-center max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Status Badge */}
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <div className="status-indicator mx-auto">
              <Sparkles size={16} className="text-green-500" />
              <span>Available for opportunities</span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.div variants={itemVariants} className="mb-8">
            <h1 className="heading-xl mb-4">
              <span className="block opacity-90">Hi, I'm</span>
              <span className="block text-gradient">{personalInfo.name}</span>
            </h1>
          </motion.div>

          {/* Subtitle with Animation */}
          <motion.h2
            variants={itemVariants}
            className="heading-md text-gray-600 dark:text-gray-300 mb-6 font-light"
          >
            <span className="inline-flex items-center gap-2">
              <Zap size={24} className="text-yellow-500" />
              {personalInfo.title}
            </span>
          </motion.h2>

          {/* Enhanced Description */}
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <p className="text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-300 dark:to-gray-100 mb-4 font-medium leading-relaxed">
              {personalInfo.subtitle}
            </p>
            <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
              {personalInfo.bio}
            </p>
          </motion.div>

          {/* Enhanced Stats Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto"
          >
            {[
              { number: "500+", label: "Problems Solved", icon: "🧮" },
              { number: "9.2", label: "CGPA", icon: "🎓" },
              { number: "4+", label: "Leadership Roles", icon: "👥" },
              { number: "200+", label: "Students Impacted", icon: "🚀" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="glass-effect p-6 rounded-2xl text-center card-hover"
                whileHover={{ y: -5, scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-2xl lg:text-3xl font-bold text-gradient mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Enhanced CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-row gap-4 justify-center items-center mb-12"
          >
            <motion.button
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-primary flex items-center justify-center"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Mail className="mr-2" size={18} />
              Let's Connect
            </motion.button>
            
            <motion.button
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-primary flex items-center justify-center"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Sparkles className="mr-2" size={18} />
              View My Work
            </motion.button>
          </motion.div>

          {/* Enhanced Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center space-x-6 mb-16"
          >
            {[
              { 
                href: personalInfo.github, 
                icon: Github, 
                label: "GitHub"
              },
              { 
                href: personalInfo.linkedin, 
                icon: Linkedin, 
                label: "LinkedIn"
              },
              { 
                href: `mailto:${personalInfo.email}`, 
                icon: Mail, 
                label: "Email"
              }
            ].map((social, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  if (social.href.startsWith('mailto:')) {
                    window.location.href = social.href
                  } else {
                    window.open(social.href.startsWith('http') ? social.href : `https://${social.href}`, '_blank')
                  }
                }}
                className="btn-primary p-4 rounded-2xl flex items-center justify-center w-16 h-16"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.label}
              >
                <social.icon size={24} />
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Enhanced Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          <motion.button
            onClick={scrollToNext}
            className="flex flex-col items-center space-y-4 group border-0 bg-transparent cursor-pointer"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.05 }}
          >
            {/* Discover More Badge with btn-primary styling */}
            <div className="btn-primary px-6 py-3 text-sm font-semibold uppercase tracking-wide">
              Discover More
            </div>
            
            {/* Enhanced Chevron Button */}
            <motion.div
              className="btn-primary p-3 rounded-full w-12 h-12 flex items-center justify-center"
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <ChevronDown size={20} />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero