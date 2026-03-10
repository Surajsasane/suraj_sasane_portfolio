import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Cpu, Target, TrendingUp, Code2 } from 'lucide-react'

const highlights = [
  {
    icon: Cpu,
    title: 'Automation Engineering',
    desc: 'Building intelligent automation systems that replace manual, repetitive workflows with scalable solutions.',
  },
  {
    icon: Target,
    title: 'Precision Testing',
    desc: 'Designing robust automation test suites with Selenium to ensure application quality at scale.',
  },
  {
    icon: TrendingUp,
    title: 'Performance Optimization',
    desc: 'Optimizing ad campaign performance using rule-based automation systems driven by real-time data.',
  },
  {
    icon: Code2,
    title: 'Data Processing',
    desc: 'Processing and transforming large datasets efficiently using Python, Pandas, and optimized batch operations.',
  },
]

export default function About() {
  const { ref, inView } = useInView(0.15)

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-subtitle">Get to Know Me</p>
          <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Code snippet visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="glass-card rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-5 py-4 border-b border-dark-400/30 bg-dark-700/50">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-3 text-dark-300 text-xs font-mono">about_suraj.py</span>
              </div>
              {/* Code content */}
              <div className="p-6 font-mono text-sm leading-7">
                <div className="text-accent-400">class <span className="text-yellow-300">SurajSasane</span>:</div>
                <div className="ml-6 mt-2">
                  <span className="text-primary-400">def </span>
                  <span className="text-yellow-300">__init__</span>
                  <span className="text-white">(self):</span>
                </div>
                <div className="ml-10 text-dark-300">
                  self.<span className="text-primary-300">name</span> = <span className="text-green-400">"Suraj Sasane"</span>
                </div>
                <div className="ml-10 text-dark-300">
                  self.<span className="text-primary-300">role</span> = <span className="text-green-400">"Python Automation Engineer"</span>
                </div>
                <div className="ml-10 text-dark-300">
                  self.<span className="text-primary-300">expertise</span> = [
                </div>
                <div className="ml-14 text-dark-300">
                  <span className="text-green-400">"Web Automation"</span>,
                </div>
                <div className="ml-14 text-dark-300">
                  <span className="text-green-400">"Data Processing"</span>,
                </div>
                <div className="ml-14 text-dark-300">
                  <span className="text-green-400">"Ads Optimization"</span>,
                </div>
                <div className="ml-14 text-dark-300">
                  <span className="text-green-400">"Workflow Automation"</span>,
                </div>
                <div className="ml-10 text-dark-300">]</div>
                <div className="ml-10 text-dark-300 mt-2">
                  self.<span className="text-primary-300">open_to_work</span> = <span className="text-orange-400">True</span>
                </div>
                <div className="mt-4 ml-6">
                  <span className="text-primary-400">def </span>
                  <span className="text-yellow-300">get_passion</span>
                  <span className="text-white">(self):</span>
                </div>
                <div className="ml-10 text-dark-300">
                  <span className="text-accent-400">return </span>
                  <span className="text-green-400">"Automating the world, one script at a time"</span>
                </div>
                <div className="mt-6 flex items-center gap-2">
                  <span className="text-dark-300 text-xs"># Run it</span>
                </div>
                <div className="mt-1 text-dark-300">
                  suraj = <span className="text-yellow-300">SurajSasane</span>()
                </div>
                <div className="mt-1">
                  <span className="text-primary-400">print</span>(suraj.<span className="text-yellow-300">get_passion</span>())
                </div>
                <div className="mt-3 text-green-400 text-xs border-t border-dark-400/30 pt-3">
                  &gt; "Automating the world, one script at a time"
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Building the Future of{' '}
              <span className="gradient-text">Automation</span>
            </h3>
            <div className="space-y-4 text-dark-300 text-base leading-relaxed">
              <p>
                I am a <span className="text-white font-medium">Python Automation Engineer</span> passionate about creating
                systems that do the heavy lifting so humans don't have to. My work spans automation testing,
                web automation, data processing, and workflow automation.
              </p>
              <p>
                With expertise in <span className="text-primary-400">Selenium</span> and{' '}
                <span className="text-primary-400">Python</span>, I build bots that navigate complex
                web interfaces including Shadow DOM elements, extract structured data, and automate
                complete business workflows end-to-end.
              </p>
              <p>
                I've also built rule-based{' '}
                <span className="text-white font-medium">Ads Automation Systems</span> that automatically
                adjust budgets, optimize ROAS and CPA metrics, and monitor campaign performance — replacing
                hours of manual work with intelligent automation.
              </p>
            </div>

            {/* Quick info */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { label: 'Focus', value: 'Automation Engineering' },
                { label: 'Language', value: 'Python' },
                { label: 'Tools', value: 'Selenium, Pandas, SQL' },
                { label: 'Status', value: 'Open to Work' },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-start gap-2">
                  <span className="text-primary-500 font-mono text-sm mt-0.5">›</span>
                  <div>
                    <span className="text-dark-300 text-xs font-mono uppercase tracking-wider">{label}</span>
                    <p className="text-white text-sm font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex gap-4">
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-primary"
              >
                See My Work
              </a>
              <a
                href="/resume.html" target="_blank"
                className="btn-secondary"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Resume
              </a>
            </div>
          </motion.div>
        </div>

        {/* Highlight cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className="animated-border glass-card rounded-xl p-6 group hover:border-primary-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center mb-4 group-hover:bg-primary-500/20 group-hover:border-primary-500/40 transition-all duration-300">
                <item.icon className="w-6 h-6 text-primary-400" />
              </div>
              <h4 className="text-white font-semibold mb-2">{item.title}</h4>
              <p className="text-dark-300 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
