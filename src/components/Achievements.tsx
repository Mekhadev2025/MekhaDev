import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { achievements } from '../data/portfolioData'
import { Award, Trophy, Star, Users } from 'lucide-react'

const Achievements: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const getIcon = (category: string) => {
    switch (category) {
      case 'Competition':
        return Trophy
      case 'Scholarship':
        return Star
      case 'Fellowship':
        return Users
      default:
        return Award
    }
  }

  return (
    <section id="achievements" className="section-padding bg-gray-50 dark:bg-gray-900/50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="text-gradient">Achievements</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Recognition for excellence and leadership
            </p>
          </div>

          {/* Achievements Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {achievements.map((achievement, index) => {
              const IconComponent = getIcon(achievement.category)
              
              return (
                <motion.div
                  key={index}
                  className="card-hover bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                >
                  <div className="flex items-start mb-4">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg mr-3">
                      <IconComponent className="text-blue-600 dark:text-blue-400" size={24} />
                    </div>
                    <div className="flex-1">
                      <span className="inline-block px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded mb-2">
                        {achievement.category}
                      </span>
                      <span className="block text-sm text-gray-500 dark:text-gray-400">
                        {achievement.year}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    {achievement.title}
                  </h3>
                  
                  <h4 className="text-md font-medium text-blue-600 dark:text-blue-400 mb-3">
                    {achievement.organization}
                  </h4>
                  
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {achievement.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Achievements