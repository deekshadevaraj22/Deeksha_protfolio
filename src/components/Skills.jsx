import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { skillsData } from '../data/skills'

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState(Object.keys(skillsData)[0])
  const categories = Object.keys(skillsData)

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <p className="text-sm uppercase tracking-[0.35em] text-sky-600 mb-4">Skillset</p>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-900">
            Skills & Expertise
          </h2>
          <p className="mt-4 max-w-3xl text-gray-700 leading-7">
            A polished skill portfolio with a strong focus on machine learning, modern frontend frameworks, and backend data platforms.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
                selectedCategory === category
                  ? 'bg-slate-900 text-white border border-sky-400/20 shadow-[0_20px_60px_rgba(56,189,248,0.12)]'
                  : 'bg-white/80 text-slate-700 border border-slate-200/70 hover:bg-slate-100'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {skillsData[selectedCategory].map((skill) => (
            <motion.div
              key={skill.name}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              className="glass p-6 rounded-[28px] border border-slate-200/60 shadow-[0_25px_70px_rgba(15,23,42,0.08)]"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{skill.name}</h3>
                  <p className="mt-1 text-sm text-gray-700">Professional proficiency</p>
                </div>
                <span className="text-sm font-semibold text-sky-600">{skill.level}%</span>
              </div>

              <div className="mt-5 rounded-full bg-slate-200/60 h-3 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 via-violet-500 to-fuchsia-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                />
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-slate-100/80 px-3 py-1 text-xs text-gray-700">Top skill</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
