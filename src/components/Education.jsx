import React from 'react'
import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'

export default function Education() {
  const education = [
    {
      institute: 'Nagarjuna College of Engineering and Technology',
      degree: 'Master of Computer Applications',
      field: 'MCA',
      year: 'Current - 1st Year',
      cgpa: '8.2',
    },
  ]

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl lg:text-5xl font-display font-bold mb-12 text-gray-900"
        >
          Education
        </motion.h2>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-lg rounded-3xl border border-black/5 shadow-xl p-8 transition-all hover:shadow-[0_30px_90px_rgba(59,130,246,0.08)]"
            >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                  <div className="flex items-center justify-center w-14 h-14 rounded-full bg-sky-50 text-sky-600 shadow-sm">
                    <FiAward className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-semibold text-gray-900 mb-2">{edu.degree}</h3>
                    <p className="text-gray-700 text-lg mb-5">{edu.institute}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                      <div>
                        <p className="text-sm font-semibold text-black">Field</p>
                        <p className="mt-2 text-gray-800">{edu.field}</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-black">Year</p>
                        <p className="mt-2 text-gray-800">{edu.year}</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-black">CGPA</p>
                        <p className="mt-2 text-gray-800">{edu.cgpa} / 10</p>
                      </div>
                    </div>
                  </div>
                </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
