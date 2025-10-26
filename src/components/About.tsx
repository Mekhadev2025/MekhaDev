import React from 'react'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { skills } from '../data/portfolioData'
import { Code2, Palette, Zap, Target, Users, TrendingUp, Award, Brain } from 'lucide-react'

const About: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8
      }
    }
  }

  const skillCategories = [
    {
      title: "Development",
      icon: Code2,
      color: "from-blue-500 to-cyan-500",
      skills: skills["Languages & Frameworks"]
    },
    {
      title: "Tools & Platforms",
      icon: Zap,
      color: "from-purple-500 to-pink-500",
      skills: skills["Tools"]
    },
    {
      title: "Data & Analytics",
      icon: TrendingUp,
      color: "from-green-500 to-emerald-500",
      skills: skills["Libraries"]
    },
    {
      title: "Leadership & Soft Skills",
      icon: Users,
      color: "from-orange-500 to-red-500",
      skills: skills["Soft Skills"]
    }
  ]

  const highlights = [
    {
      icon: Target,
      title: "500+",
      subtitle: "Problems Solved",
      description: "Consistent practice across multiple platforms",
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: Users,
      title: "4+",
      subtitle: "Leadership Roles",
      description: "Cross-functional team management experience",
      color: "from-purple-400 to-purple-600"
    },
    {
      icon: TrendingUp,
      title: "200+",
      subtitle: "Students Impacted",
      description: "Through workshops and technical sessions",
      color: "from-green-400 to-green-600"
    },
    {
      icon: Award,
      title: "9.2",
      subtitle: "CGPA",
      description: "Academic excellence in Computer Science",
      color: "from-orange-400 to-orange-600"
    }
  ]

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-900 dark:via-blue-900/10 dark:to-purple-900/10 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-blue-400/10 to-purple-600/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-pink-400/10 to-orange-600/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-20">
            <motion.div
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full mb-6 glass-effect"
              whileHover={{ scale: 1.05 }}
            >
              <Brain className="text-blue-500" size={20} />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">About Me</span>
            </motion.div>
            
            <h2 className="heading-lg mb-6">
              Bridging <span className="text-gradient">Technology</span> & <span className="text-gradient">Leadership</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              A passionate innovator combining technical excellence with strategic leadership to drive meaningful impact
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
            {/* Left Column - Story & Philosophy */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="glass-effect p-8 rounded-3xl relative overflow-hidden group">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  whileHover={{ scale: 1.02 }}
                />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl">
                      <Palette className="text-white" size={24} />
                    </div>
                    <h3 className="heading-md text-gray-900 dark:text-gray-100">
                      Leadership-Driven Developer
                    </h3>
                  </div>
                  
                  <div className="space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed">
                    <p className="text-lg">
                      As a final-year Computer Science student at Government Model Engineering College with a 
                      <span className="text-gradient font-semibold"> CGPA of 9.2</span>, I combine technical excellence 
                      with strong leadership capabilities that make me a well-rounded technology professional.
                    </p>
                    
                    <p>
                      My journey spans full-stack development, UI/UX design, and team leadership across multiple organizations. 
                      I've successfully led initiatives that resulted in measurable impact - from 
                      <span className="text-blue-500 font-semibold"> increasing user engagement by 30%</span> to 
                      <span className="text-purple-500 font-semibold"> reducing manual work by 80%</span> through automation.
                    </p>
                    
                    <p>
                      What sets me apart is my ability to bridge the gap between technical implementation and business strategy. 
                      I've co-founded student chapters, managed cross-functional teams, and delivered projects that solve 
                      real-world problems while maintaining a focus on user experience and technical excellence.
                    </p>
                  </div>
                </div>
              </div>

              {/* Philosophy Card */}
              <motion.div
                className="glass-effect p-8 rounded-3xl bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-900/20 dark:to-purple-900/20"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  💡 Product Philosophy
                </h4>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed italic">
                  "Great products are born from empathy, built with precision, and scaled through collaboration. 
                  Every line of code should serve a purpose, every feature should solve a problem, and every team member should feel empowered to innovate."
                </p>
              </motion.div>
            </motion.div>

            {/* Right Column - Highlights Grid */}
            <motion.div variants={itemVariants}>
              <div className="grid grid-cols-2 gap-6">
                {highlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    className="glass-effect p-6 rounded-2xl text-center group card-hover"
                    whileHover={{ y: -8, scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    custom={index}
                  >
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${highlight.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <highlight.icon size={28} className="text-white" />
                    </div>
                    <div className="text-3xl font-bold text-gradient mb-2">
                      {highlight.title}
                    </div>
                    <div className="text-sm font-medium text-gray-800 dark:text-gray-200 mb-2">
                      {highlight.subtitle}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                      {highlight.description}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Skills Section */}
          <motion.div variants={itemVariants}>
            <div className="text-center mb-12">
              <h3 className="heading-md text-gray-900 dark:text-gray-100 mb-4">
                Technical Expertise & Skills
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                A comprehensive toolkit for building exceptional products
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
              {skillCategories.map((category, categoryIndex) => (
                <motion.div
                  key={category.title}
                  className="glass-effect p-6 rounded-2xl group card-hover"
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ delay: categoryIndex * 0.2 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color} group-hover:scale-110 transition-transform duration-300`}>
                      <category.icon size={24} className="text-white" />
                    </div>
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                      {category.title}
                    </h4>
                  </div>
                  
                  <div className="space-y-3">
                    {category.skills.slice(0, 6).map((skill, skillIndex) => (
                      <motion.div
                        key={skill}
                        className="px-3 py-2 text-sm bg-gradient-to-r from-gray-100/50 to-gray-200/50 dark:from-gray-700/50 dark:to-gray-600/50 rounded-lg text-gray-700 dark:text-gray-300 font-medium"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                        transition={{ delay: (categoryIndex * 0.2) + (skillIndex * 0.1) }}
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(102, 126, 234, 0.1)" }}
                      >
                        {skill}
                      </motion.div>
                    ))}
                    {category.skills.length > 6 && (
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                        +{category.skills.length - 6} more
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About