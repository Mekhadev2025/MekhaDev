import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const ScrollProgressBar: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scroll = `${totalScroll / windowHeight}`
      setScrollProgress(parseFloat(scroll))
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-800 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: scrollProgress > 0.01 ? 1 : 0 }}
    >
      <motion.div
        className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
        style={{ scaleX: scrollProgress, transformOrigin: '0%' }}
      />
    </motion.div>
  )
}

export default ScrollProgressBar