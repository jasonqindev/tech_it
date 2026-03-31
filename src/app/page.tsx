'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, ChevronDown, Code, Database, Cloud, Briefcase, GraduationCap } from 'lucide-react'
import { resumeData } from './data/resume'

// ScrollProgress component
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#d946ef] z-50 origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  )
}

// Hero Section
function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 200])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])
  
  return (
    <motion.section 
      className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden px-6"
      style={{ y, opacity }}
    >
      {/* Background Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{ 
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
            top: '10%',
            left: '-10%'
          }}
          animate={{ 
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{ 
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, transparent 70%)',
            bottom: '10%',
            right: '-5%'
          }}
          animate={{ 
            x: [0, -30, 0],
            y: [0, -20, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.span 
            className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{ 
              background: 'rgba(99, 102, 241, 0.1)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              color: '#a5b4fc'
            }}
          >
            Full Stack Developer
          </motion.span>
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl font-bold mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-gradient">{resumeData.name.split(' ')[0]}</span>
          <br />
          <span>{resumeData.name.split(' ')[1]}</span>
        </motion.h1>

        <motion.p 
          className="text-xl md:text-2xl text-[#94a3b8] mb-10 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {resumeData.summary}
        </motion.p>

        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {[
            { icon: Mail, text: resumeData.email },
            { icon: Phone, text: resumeData.phone },
            { icon: MapPin, text: resumeData.location }
          ].map((item, index) => (
            <motion.a
              key={index}
              href={item.icon === Mail ? `mailto:${item.text}` : item.icon === Phone ? `tel:${item.text}` : '#'}
              className="flex items-center gap-2 px-4 py-2 rounded-lg"
              style={{ 
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}
              whileHover={{ 
                background: 'rgba(99, 102, 241, 0.1)',
                borderColor: 'rgba(99, 102, 241, 0.3)'
              }}
            >
              <item.icon size={16} className="text-[#6366f1]" />
              <span className="text-[#94a3b8] text-sm">{item.text}</span>
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="animate-bounce"
        >
          <ChevronDown className="w-8 h-8 text-[#64748b] mx-auto" />
        </motion.div>
      </div>
    </motion.section>
  )
}

// Skills Section
function Skills() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gradient">Skills</span> & Expertise
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'Frontend', icon: Code, skills: resumeData.skills.frontend, color: '#6366f1' },
            { title: 'Backend', icon: Database, skills: resumeData.skills.backend, color: '#8b5cf6' },
            { title: 'Other', icon: Cloud, skills: resumeData.skills.other, color: '#d946ef' }
          ].map((category, catIndex) => (
            <motion.div
              key={category.title}
              className="glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: `${category.color}20` }}
                >
                  <category.icon size={20} style={{ color: category.color }} />
                </div>
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    className="px-3 py-1 rounded-full text-sm"
                    style={{ 
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIndex * 0.1 + index * 0.05 }}
                    whileHover={{ 
                      background: `${category.color}20`,
                      borderColor: `${category.color}40`
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Experience Section
function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0)

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Work <span className="text-gradient">Experience</span>
        </motion.h2>

        <div className="space-y-4">
          {resumeData.experience.map((job, index) => (
            <motion.div
              key={index}
              className="glass-card overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <motion.div
                className="p-6 cursor-pointer"
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.02)' }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{job.title}</h3>
                    <p className="text-[#6366f1]">{job.company}</p>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="text-[#64748b]" />
                  </motion.div>
                </div>
                
                <div className="flex flex-wrap gap-3 text-sm text-[#64748b]">
                  <span className="flex items-center gap-1">
                    <Briefcase size={14} />
                    {job.period}
                  </span>
                  {job.location && (
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {job.location}
                    </span>
                  )}
                  {job.type && (
                    <span className="px-2 py-0.5 rounded-full text-xs"
                      style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#a5b4fc' }}>
                      {job.type}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {job.stack.slice(0, 4).map((tech) => (
                    <span 
                      key={tech}
                      className="px-2 py-1 rounded text-xs"
                      style={{ background: 'rgba(139, 92, 246, 0.1)', color: '#a78bfa' }}
                    >
                      {tech}
                    </span>
                  ))}
                  {job.stack.length > 4 && (
                    <span className="px-2 py-1 rounded text-xs text-[#64748b]">
                      +{job.stack.length - 4} more
                    </span>
                  )}
                </div>
              </motion.div>

              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-2" style={{ borderTop: '1px solid rgba(99, 102, 241, 0.1)' }}>
                      <div className="mb-4">
                        <p className="text-sm text-[#64748b] mb-2">Projects: {job.projects.join(', ')}</p>
                      </div>
                      <ul className="space-y-2">
                        {job.highlights.map((highlight, hIndex) => (
                          <motion.li
                            key={hIndex}
                            className="text-sm text-[#94a3b8] flex gap-2"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: hIndex * 0.05 }}
                          >
                            <span className="text-[#6366f1] mt-1">•</span>
                            {highlight}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Education Section
function Education() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gradient">Education</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {resumeData.education.map((edu, index) => (
            <motion.div
              key={index}
              className="glass-card p-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <GraduationCap className="w-10 h-10 mx-auto mb-4 text-[#6366f1]" />
              <h3 className="text-lg font-semibold mb-2">{edu.degree}</h3>
              <p className="text-[#6366f1] text-sm mb-1">{edu.school}</p>
              <p className="text-[#64748b] text-sm">{edu.period}</p>
              <p className="text-[#64748b] text-xs mt-1">{edu.location}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="py-12 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-[#64748b] mb-4">© 2024 {resumeData.name}. All rights reserved.</p>
        <div className="flex justify-center gap-6">
          <a 
            href={`mailto:${resumeData.email}`}
            className="text-[#64748b] hover:text-[#6366f1] transition-colors"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  )
}

// Main Page
export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <main className="min-h-screen relative">
      {/* Background effects */}
      <div className="bg-pattern" />
      <div className="grid-overlay" />
      
      <ScrollProgress />
      
      <Hero />
      <Skills />
      <Experience />
      <Education />
      <Footer />
    </main>
  )
}