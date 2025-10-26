import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { education } from '../data/portfolioData'
import { GraduationCap, Calendar } from 'lucide-react'

const Education: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section id="education" className="section-padding">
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
              <span className="text-gradient">Education</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Academic foundation for technical excellence
            </p>
          </div>

          {/* Education Timeline */}
          <div className="max-w-4xl mx-auto space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                className="relative pl-8 border-l-2 border-blue-200 dark:border-blue-800"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                {/* Timeline Dot */}
                <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full"></div>
                
                {/* Education Card */}
                <div className="card-hover bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start">
                      <GraduationCap className="text-blue-600 dark:text-blue-400 mr-3 mt-1" size={24} />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-1">
                          {edu.degree}
                        </h3>
                        <h4 className="text-lg font-medium text-blue-600 dark:text-blue-400 mb-2">
                          {edu.institution}
                        </h4>
                        <div className="flex items-center text-gray-600 dark:text-gray-300 text-sm">
                          <Calendar size={16} className="mr-1" />
                          {edu.duration}
                        </div>
                      </div>
                    </div>
                    
                    {/* Grade/CGPA */}
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {edu.cgpa || edu.percentage}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">
                        {edu.cgpa ? 'CGPA' : 'Percentage'}
                      </div>
                    </div>
                  </div>
                  
                  <div className="inline-block px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded">
                    {edu.type}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education