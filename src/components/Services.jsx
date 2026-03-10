import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Code2, Globe, Search, TrendingUp, Database, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Code2,
    title: 'Automation Script Development',
    desc: 'Custom Python automation scripts that eliminate repetitive manual tasks. From simple file processing to complex multi-step workflow automation — I build it.',
    tags: ['Python', 'Scripting', 'Workflow', 'Scheduling'],
    color: 'primary',
  },
  {
    icon: Globe,
    title: 'Web Automation',
    desc: 'Selenium-based bots that navigate complex websites, handle dynamic elements, Shadow DOM, authentication, and extract structured data automatically.',
    tags: ['Selenium', 'Python', 'Shadow DOM', 'Browser Bot'],
    color: 'accent',
  },
  {
    icon: Search,
    title: 'Web Scraping',
    desc: 'Reliable and scalable web scraping solutions that extract clean, structured data from websites at scale with error handling and anti-bot bypass.',
    tags: ['Python', 'BeautifulSoup', 'Selenium', 'Data Extraction'],
    color: 'green',
  },
  {
    icon: TrendingUp,
    title: 'Ads Automation Systems',
    desc: 'Rule-based advertising automation that automatically adjusts budgets, pauses underperformers, and optimizes ROAS and CPA across ad platforms.',
    tags: ['Python', 'Pandas', 'ROAS', 'CPA', 'Rule Engine'],
    color: 'yellow',
  },
  {
    icon: Database,
    title: 'Data Processing Pipelines',
    desc: 'End-to-end ETL pipelines that clean, transform, and load large datasets into databases efficiently using optimized batch operations.',
    tags: ['Python', 'Pandas', 'MySQL', 'ETL', 'Batch Insert'],
    color: 'pink',
  },
  {
    icon: Globe,
    title: 'n8n Workflow Automation',
    desc: 'Visual workflow automation using n8n to connect APIs, automate data flows, schedule tasks, and build no-code/low-code automation systems.',
    tags: ['n8n', 'API Integration', 'Webhooks', 'Scheduling'],
    color: 'orange',
  },
]

const colorMap = {
  primary: {
    icon: 'text-primary-400 bg-primary-500/10 border-primary-500/20',
    tag: 'bg-primary-500/10 text-primary-400 border-primary-500/20',
    hover: 'hover:border-primary-500/30',
    arrow: 'text-primary-400',
  },
  accent: {
    icon: 'text-accent-400 bg-accent-500/10 border-accent-500/20',
    tag: 'bg-accent-500/10 text-accent-400 border-accent-500/20',
    hover: 'hover:border-accent-500/30',
    arrow: 'text-accent-400',
  },
  green: {
    icon: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    tag: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    hover: 'hover:border-emerald-500/30',
    arrow: 'text-emerald-400',
  },
  yellow: {
    icon: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
    tag: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    hover: 'hover:border-yellow-500/30',
    arrow: 'text-yellow-400',
  },
  pink: {
    icon: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
    tag: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
    hover: 'hover:border-pink-500/30',
    arrow: 'text-pink-400',
  },
  orange: {
    icon: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
    tag: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    hover: 'hover:border-orange-500/30',
    arrow: 'text-orange-400',
  },
}

export default function Services() {
  const { ref, inView } = useInView(0.1)

  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-800 to-dark-900" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-subtitle">What I Offer</p>
          <h2 className="section-title">Services I <span className="gradient-text">Provide</span></h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-4" />
          <p className="text-dark-300 mt-6 max-w-2xl mx-auto">
            Specialized automation solutions that save time, reduce errors, and scale business operations.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const c = colorMap[service.color]
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`glass-card rounded-2xl p-6 border border-dark-400/20 ${c.hover} transition-all duration-300 group cursor-default`}
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 ${c.icon} group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <h3 className="text-white font-bold text-lg mb-3 leading-tight">{service.title}</h3>
                <p className="text-dark-300 text-sm leading-relaxed mb-5">{service.desc}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-2 py-0.5 text-xs font-mono rounded-md border ${c.tag}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }) }}
                  className={`flex items-center gap-1 text-sm font-medium ${c.arrow} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                >
                  Discuss Project <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            )
          })}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 glass-card rounded-2xl p-8 md:p-12 border border-primary-500/20 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-accent-500/5" />
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Have an Automation Challenge?
            </h3>
            <p className="text-dark-300 mb-8 max-w-xl mx-auto">
              Let's discuss how I can automate your workflows, save time, and help your business scale more efficiently.
            </p>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }) }}
              className="btn-primary text-base px-8 py-4"
            >
              Start a Conversation <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
