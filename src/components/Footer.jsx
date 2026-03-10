import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Terminal, Heart, ArrowUp } from 'lucide-react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: Github, href: 'https://github.com/9398151083', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/suraj-sasane?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:surajsasane8581@gmail.com', label: 'Email' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative border-t border-dark-400/20 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-500/10 border border-primary-500/30 rounded-lg flex items-center justify-center">
                <Terminal className="w-4 h-4 text-primary-400" />
              </div>
              <span className="font-mono font-bold text-white">
                <span className="text-primary-400">S</span>uraj
                <span className="text-dark-300">.</span>
                <span className="text-primary-400">dev</span>
              </span>
            </div>
            <p className="text-dark-300 text-sm leading-relaxed max-w-xs">
              Python Automation Engineer building scalable automation systems that save time and drive business value.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="text-dark-300 hover:text-primary-400 text-sm transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Connect</h4>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-lg bg-dark-700/50 border border-dark-400/30 flex items-center justify-center text-dark-300 hover:text-primary-400 hover:border-primary-500/30 transition-all duration-300"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
            <p className="text-dark-300 text-xs mt-4 font-mono">
              <span className="text-green-400">●</span> Open to opportunities
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-dark-400/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-300 text-xs font-mono">
            © 2024 Suraj Sasane. Built with React + Tailwind CSS + Framer Motion.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-dark-300 hover:text-primary-400 text-xs font-mono transition-colors group"
          >
            Back to top
            <span className="w-6 h-6 rounded border border-dark-400/40 flex items-center justify-center group-hover:border-primary-500/40 transition-colors">
              <ArrowUp className="w-3 h-3" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
