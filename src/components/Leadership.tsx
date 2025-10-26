import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { leadership } from '../data/portfolioData'
import { Users, Crown, Calendar, Target } from 'lucide-react'

const Leadership: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section id="leadership" className="section-padding">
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
              Leadership <span className="text-gradient">Experience</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Driving innovation and building communities that matter
            </p>
          </div>

          {/* Leadership Timeline */}
          <div className="max-w-5xl mx-auto space-y-8">
            {leadership.map((role, index) => (
              <motion.div
                key={index}
                className="relative pl-8 border-l-2 border-blue-200 dark:border-blue-800"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                {/* Timeline Dot */}
                <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full"></div>
                
                {/* Leadership Card */}
                <div className="card-hover bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                    <div className="flex items-start">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg mr-4">
                        <Crown className="text-blue-600 dark:text-blue-400" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-1">
                          {role.title}
                        </h3>
                        <h4 className="text-lg font-medium text-blue-600 dark:text-blue-400 mb-2">
                          {role.organization}
                        </h4>
                        <div className="flex items-center text-gray-600 dark:text-gray-300 text-sm mb-2">
                          <Calendar size={16} className="mr-1" />
                          {role.duration}
                        </div>
                        <span className="inline-block px-2 py-1 text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded">
                          {role.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="mb-4">
                    <h5 className="font-medium text-gray-900 dark:text-gray-100 mb-3 flex items-center">
                      <Target className="mr-2 text-blue-600 dark:text-blue-400" size={16} />
                      Key Achievements
                    </h5>
                    <ul className="space-y-2">
                      {role.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start text-gray-600 dark:text-gray-300">
                          <span className="text-blue-600 dark:text-blue-400 mr-2 mt-1">•</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Impact */}
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="flex items-center text-blue-700 dark:text-blue-300">
                      <Users className="mr-2" size={16} />
                      <span className="font-medium text-sm">Impact: </span>
                      <span className="text-sm ml-1">{role.impact}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Leadership Philosophy */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-8 rounded-lg max-w-4xl mx-auto">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Leadership Philosophy
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                "Great products are built by empowered teams. My leadership approach focuses on creating 
                environments where innovation thrives, technical excellence is pursued, and every team member 
                can contribute their best work towards meaningful impact."
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Leadership