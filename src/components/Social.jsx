import React from 'react'
import { motion } from 'framer-motion'
import { FiLinkedin, FiGithub, FiMail, FiInstagram } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'

export default function Social() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
  }

  const socials = [
    {
      name: 'LinkedIn',
      icon: FiLinkedin,
      url: 'https://www.linkedin.com/in/deeksha-l-d-12988533a',
      color: 'from-blue-500 to-blue-600',
    },
    {
      name: 'GitHub',
      icon: FiGithub,
      url: 'https://github.com/deekshadevaraj22',
      color: 'from-gray-700 to-gray-900',
    },
    {
      name: 'LeetCode',
      icon: SiLeetcode,
      url: 'https://leetcode.com/u/Deeksha22_L_D/',
      color: 'from-yellow-500 to-orange-600',
    },
    {
      name: 'Instagram',
      icon: FiInstagram,
      url: 'https://www.instagram.com/deksha__devaraj',
      color: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Email',
      icon: FiMail,
      url: 'mailto:deekshald22@gmail.com',
      color: 'from-red-500 to-pink-600',
    },
  ]

  return (
    <section id="social" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl lg:text-5xl font-display font-bold tracking-tight mb-12 text-gray-900 text-center"
        >
          Let's Connect
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6"
        >
          {socials.map((social) => {
            const Icon = social.icon
            return (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                variants={itemVariants}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className={`group relative w-16 h-16 rounded-full bg-gradient-to-br ${social.color} shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center overflow-hidden`}
                title={social.name}
              >
                {/* Glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Icon */}
                <Icon className="w-8 h-8 text-white relative z-10" />

                {/* Hover label */}
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ opacity: 1, y: -30 }}
                  className="absolute -top-10 bg-slate-950 text-white px-3 py-1 rounded-2xl text-sm font-medium whitespace-nowrap shadow-xl"
                >
                  {social.name}
                </motion.span>
              </motion.a>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
