import React from 'react'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { experience } from '../data/portfolioData'
import { Calendar, MapPin, Building2, TrendingUp, Briefcase, Star } from 'lucide-react'

const Experience: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants: Variants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  const floatingVariants: Variants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  return (
    <section id="experience" className="section-padding relative overflow-hidden bg-gradient-to-br from-white via-blue-50/20 to-purple-50/30 dark:from-gray-900 dark:via-blue-900/10 dark:to-purple-900/10">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-violet-500/10 to-purple-600/10 rounded-full blur-3xl"
        />
        <motion.div
          variants={floatingVariants}
          animate="animate"
          style={{ animationDelay: '2s' }}
          className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-blue-500/10 to-cyan-600/10 rounded-full blur-3xl"
        />
        <motion.div
          variants={floatingVariants}
          animate="animate"
          style={{ animationDelay: '4s' }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-pink-500/5 to-orange-600/5 rounded-full blur-3xl"
        />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <motion.div
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-500/10 to-purple-500/10 rounded-full mb-6 glass-effect backdrop-blur-sm"
              whileHover={{ scale: 1.05, y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Briefcase className="text-violet-500" size={20} />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Professional Journey</span>
            </motion.div>
            
            <motion.h2 
              className="heading-lg mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Professional <span className="text-gradient bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">Experience</span>
            </motion.h2>
            
            <motion.p 
              className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Building impactful solutions and driving innovation across diverse tech environments
            </motion.p>
          </motion.div>

          {/* Experience Cards */}
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group"
              >
                <motion.div
                  className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500"
                  style={{
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.1)',
                  }}
                  whileHover={{ 
                    y: -8,
                    scale: 1.02,
                    boxShadow: '0 35px 80px -12px rgba(139, 92, 246, 0.25), 0 0 0 1px rgba(139, 92, 246, 0.1)',
                    transition: { duration: 0.3, ease: "easeOut" }
                  }}
                >
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10">
                    {/* Header Section */}
                    <div className="flex items-start gap-6 mb-8">
                      {/* Company Icon */}
                      <motion.div 
                        className="p-4 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl shadow-lg"
                        whileHover={{ rotate: 5, scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      >
                        <Building2 className="text-white" size={28} />
                      </motion.div>
                      
                      {/* Job Details */}
                      <div className="flex-1">
                        <motion.h3 
                          className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors duration-300"
                          initial={{ opacity: 0, x: -20 }}
                          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                          transition={{ delay: index * 0.1 + 0.2 }}
                        >
                          {exp.title}
                        </motion.h3>
                        
                        <motion.h4 
                          className="text-xl font-semibold text-violet-600 dark:text-violet-400 mb-4"
                          initial={{ opacity: 0, x: -20 }}
                          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                          transition={{ delay: index * 0.1 + 0.3 }}
                        >
                          {exp.company}
                        </motion.h4>
                        
                        {/* Meta Information */}
                        <motion.div 
                          className="flex flex-wrap gap-6 text-sm"
                          initial={{ opacity: 0, y: 10 }}
                          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                          transition={{ delay: index * 0.1 + 0.4 }}
                        >
                          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                            <Calendar size={16} className="text-violet-500" />
                            <span className="font-medium">{exp.duration}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                            <MapPin size={16} className="text-violet-500" />
                            <span className="font-medium">{exp.location}</span>
                          </div>
                          <span className="px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-full text-xs font-semibold shadow-lg">
                            {exp.type}
                          </span>
                        </motion.div>
                      </div>
                    </div>

                    {/* Achievements Section */}
                    <motion.div 
                      className="mb-8"
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ delay: index * 0.1 + 0.5 }}
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg">
                          <TrendingUp size={20} className="text-white" />
                        </div>
                        <h4 className="text-lg font-bold text-gray-800 dark:text-gray-200">
                          Key Achievements
                        </h4>
                      </div>
                      
                      <div className="space-y-4">
                        {exp.achievements.map((achievement, achIndex) => (
                          <motion.div 
                            key={achIndex}
                            className="flex items-start gap-4 p-4 bg-gradient-to-r from-gray-50 to-blue-50/50 dark:from-gray-700/50 dark:to-blue-900/20 rounded-xl"
                            initial={{ opacity: 0, x: -30 }}
                            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                            transition={{ delay: index * 0.1 + achIndex * 0.1 + 0.6 }}
                            whileHover={{ scale: 1.02, x: 5 }}
                          >
                            <div className="p-1 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full mt-1 flex-shrink-0">
                              <Star size={12} className="text-white" />
                            </div>
                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                              {achievement}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>

                    {/* Technologies Section */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ delay: index * 0.1 + 0.7 }}
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-lg">
                          <span className="text-white text-lg">🛠️</span>
                        </div>
                        <h4 className="text-lg font-bold text-gray-800 dark:text-gray-200">
                          Technologies & Tools
                        </h4>
                      </div>
                      
                      <div className="flex flex-wrap gap-3">
                        {exp.technologies.map((tech, techIndex) => (
                          <motion.button
                            key={techIndex}
                            className="btn-primary px-4 py-2 text-sm font-medium"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                            transition={{ 
                              delay: index * 0.1 + techIndex * 0.05 + 0.8,
                              type: "spring",
                              stiffness: 400,
                              damping: 25
                            }}
                            whileHover={{ 
                              scale: 1.05, 
                              y: -2,
                              boxShadow: "0 10px 25px rgba(139, 92, 246, 0.3)"
                            }}
                            whileTap={{ scale: 0.95 }}
                          >
                            {tech}
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Floating Decoration */}
                  <motion.div
                    className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full opacity-50"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Experience Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-16"
          >
            <motion.div
              className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl p-8 shadow-2xl"
              style={{
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.1)',
              }}
              whileHover={{
                y: -5,
                boxShadow: '0 35px 80px -12px rgba(139, 92, 246, 0.15)',
                transition: { duration: 0.3 }
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                {[
                  { value: `${experience.length}+`, label: "Professional Roles", delay: 0.2 },
                  { value: "2+", label: "Years Experience", delay: 0.4 },
                  { value: "15+", label: "Technologies Mastered", delay: 0.6 }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: stat.delay, duration: 0.8 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="text-4xl font-bold text-gradient bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent mb-2">
                      {stat.value}
                    </div>
                    <div className="text-gray-600 dark:text-gray-400 font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience