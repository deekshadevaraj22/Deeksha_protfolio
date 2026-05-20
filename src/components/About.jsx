import React from 'react'
import { motion } from 'framer-motion'
import { FiMapPin, FiMail, FiPhone } from 'react-icons/fi'

export default function About() {
  const contactInfo = [
    { icon: FiMapPin, label: 'Location', value: 'Sidlaghatta, Chikkaballapur, Karnataka' },
    { icon: FiMail, label: 'Email', value: 'deekshald22@gmail.com', link: 'mailto:deekshald22@gmail.com' },
    { icon: FiPhone, label: 'Phone', value: '7349366578', link: 'tel:7349366578' },
  ]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl lg:text-5xl font-display font-bold mb-12 text-gray-900"
        >
          About Me
        </motion.h2>

        <div className="grid grid-cols-1 xl:grid-cols-[1.7fr_1fr] gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-10 rounded-[32px]"
          >
            <h3 className="text-2xl font-semibold mb-4 text-gray-900">My Journey</h3>
            <p className="text-gray-800 leading-relaxed mb-5">
              I am an MCA student from Sidlaghatta, Chikkaballapur, Karnataka. My passion lies in building intelligent applications using Python, Java, and modern web stacks. I love combining data science, machine learning, and elegant UI to create premium digital experiences.
            </p>

            <h3 className="text-xl font-semibold mb-3 text-gray-900">Career Goals</h3>
            <ul className="list-disc list-inside space-y-3 text-gray-800">
              <li>Build production-ready AI/ML systems that solve real problems.</li>
              <li>Contribute to data science projects and open-source tools.</li>
              <li>Pursue internships in machine learning and analytics.</li>
              <li>Master deep learning, pipelines and cloud-driven data apps.</li>
            </ul>

            <h3 className="text-xl font-semibold mt-8 mb-4 text-gray-900">Core Strengths</h3>
            <div className="grid grid-cols-2 gap-4">
              {['Problem Solving', 'Fast Learner', 'Team Player', 'Analytical Mind', 'Creative Outputs', 'Reliable Execution'].map((strength, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-black/5 bg-white/80 px-4 py-3 text-sm text-gray-800"
                >
                  {strength}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.a
                  key={index}
                  href={info.link || '#'}
                  target={info.link ? '_blank' : undefined}
                  rel={info.link ? 'noreferrer' : undefined}
                  whileHover={{ scale: 1.02 }}
                  className="glass p-5 rounded-3xl flex items-start gap-4 border border-slate-200/60"
                >
                  <div className="w-12 h-12 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-700">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                      <p className="text-sm font-semibold text-black mb-1">{info.label}</p>
                      <p className="text-base text-gray-800 font-semibold break-words">{info.value}</p>
                  </div>
                </motion.a>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
