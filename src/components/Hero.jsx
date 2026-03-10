import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ArrowRight, Code2, Zap, Database } from 'lucide-react'

const titles = [
  'Python Automation Engineer',
  'Selenium Web Automation Dev',
  'Automation Testing Specialist',
  'Data Processing Engineer',
  'Workflow Automation Builder',
]

const floatingBadges = [
  { icon: '🐍', label: 'Python', x: '8%', y: '30%', delay: 0 },
  { icon: '⚡', label: 'Selenium', x: '88%', y: '25%', delay: 0.5 },
  { icon: '🗄️', label: 'Pandas', x: '5%', y: '65%', delay: 1 },
  { icon: '🔧', label: 'Automation', x: '85%', y: '65%', delay: 1.5 },
  { icon: '📊', label: 'MySQL', x: '50%', y: '88%', delay: 2 },
]

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = titles[titleIndex]
    let timeout

    if (!isDeleting && displayed === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2200)
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false)
      setTitleIndex((i) => (i + 1) % titles.length)
    } else {
      timeout = setTimeout(() => {
        setDisplayed(isDeleting
          ? current.slice(0, displayed.length - 1)
          : current.slice(0, displayed.length + 1)
        )
      }, isDeleting ? 40 : 80)
    }

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, titleIndex])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-dark-900" />
      <div className="absolute inset-0 dot-grid opacity-40" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/8 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/8 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/4 rounded-full blur-3xl" />

      {/* Floating tech badges */}
      {floatingBadges.map((badge, i) => (
        <motion.div
          key={badge.label}
          className="absolute hidden lg:flex items-center gap-2 glass-card px-3 py-2 rounded-full text-xs font-mono"
          style={{ left: badge.x, top: badge.y }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: [0.6, 1, 0.6],
            y: [0, -8, 0],
            scale: 1,
          }}
          transition={{
            opacity: { duration: 3, repeat: Infinity, delay: badge.delay },
            y: { duration: 3, repeat: Infinity, delay: badge.delay, ease: 'easeInOut' },
            scale: { duration: 0.5, delay: badge.delay + 0.8 },
          }}
        >
          <span className="text-base">{badge.icon}</span>
          <span className="text-primary-300">{badge.label}</span>
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/5 text-green-400 text-sm font-mono mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for hire
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-4 tracking-tight"
        >
          Suraj{' '}
          <span className="gradient-text">Sasane</span>
        </motion.h1>

        {/* Typing title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-xl sm:text-2xl md:text-3xl font-mono text-primary-400 mb-6 h-10 flex items-center justify-center"
        >
          <span>{displayed}</span>
          <span className="inline-block w-0.5 h-7 bg-primary-400 ml-1 animate-pulse" />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-dark-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          I build systems that automate repetitive tasks, extract large datasets, and
          optimize digital advertising using{' '}
          <span className="text-white font-medium">intelligent automation</span>. Turning
          manual workflows into scalable solutions.
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex items-center justify-center gap-8 mb-10"
        >
          {[
            { value: '5+', label: 'Projects Built' },
            { value: '10+', label: 'Tech Skills' },
            { value: '100%', label: 'Automation Focus' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-dark-300 font-mono mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            onClick={(e) => { e.preventDefault(); document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }) }}
            className="btn-primary text-base px-8 py-4"
          >
            View Projects <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }) }}
            className="btn-secondary text-base px-8 py-4"
          >
            <Mail className="w-5 h-5" /> Get in Touch
          </a>
          <a
            href="/resume.html" target="_blank"
            className="btn-secondary text-base px-8 py-4"
          >
            <Download className="w-5 h-5" /> Resume
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex items-center justify-center gap-4"
        >
          {[
            { icon: Github, href: 'https://github.com/9398151083', label: 'GitHub' },
            { icon: Linkedin, href: 'https://www.linkedin.com/in/suraj-sasane?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
            { icon: Mail, href: 'mailto:surajsasane8581@gmail.com', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-11 h-11 rounded-xl bg-dark-700/50 border border-dark-400/40 flex items-center justify-center text-dark-300 hover:text-primary-400 hover:border-primary-500/40 transition-all duration-300"
              aria-label={label}
            >
              <Icon className="w-5 h-5" />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-dark-300 text-xs font-mono tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-9 rounded-full border border-dark-400/60 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-primary-400" />
        </motion.div>
      </motion.div>
    </section>
  )
}
