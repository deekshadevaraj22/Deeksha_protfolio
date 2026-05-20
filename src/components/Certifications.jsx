import React from 'react'
import { motion } from 'framer-motion'
import { FiAward, FiBookOpen } from 'react-icons/fi'

export default function Certifications() {
  const certificates = [
    { title: 'Data Structures and Algorithms', issuer: 'Infosys Springboard', icon: FiAward },
    { title: 'Ethical Hacking and Penetration Testing', issuer: 'Udemy', icon: FiAward },
  ]

  const workshops = [
    { title: 'AI Unleashed: Python-Powered Artificial Intelligence', icon: FiBookOpen },
    { title: 'Flask Full Stack Web Development', icon: FiBookOpen },
  ]

  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl lg:text-5xl font-display font-bold tracking-tight mb-12 text-gray-900"
        >
          Achievements & Certifications
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <FiAward className="w-6 h-6 text-sky-400" />
              <h3 className="text-2xl font-semibold text-gray-900">Certificates</h3>
            </div>
            {certificates.map((cert, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="bg-white/80 backdrop-blur-lg p-6 rounded-3xl border border-black/5 shadow-xl"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-3xl bg-sky-50 flex items-center justify-center text-sky-600 shadow-sm">
                    <FiAward className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-lg mb-1">{cert.title}</h4>
                    <p className="text-sm text-gray-700">{cert.issuer}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <FiBookOpen className="w-6 h-6 text-fuchsia-400" />
              <h3 className="text-2xl font-semibold text-gray-900">Workshops</h3>
            </div>
            {workshops.map((workshop, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="bg-white/80 backdrop-blur-lg p-6 rounded-3xl border border-black/5 shadow-xl"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-3xl bg-fuchsia-50 flex items-center justify-center text-fuchsia-600 shadow-sm">
                    <FiBookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-lg">{workshop.title}</h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
