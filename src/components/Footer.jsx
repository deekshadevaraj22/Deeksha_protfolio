import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FiLinkedin, FiGithub, FiMail, FiInstagram } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socials = [
    { icon: FiLinkedin, url: 'https://www.linkedin.com/in/deeksha-l-d-12988533a', label: 'LinkedIn' },
    { icon: FiGithub, url: 'https://github.com/deekshadevaraj22', label: 'GitHub' },
    { icon: SiLeetcode, url: 'https://leetcode.com/u/Deeksha22_L_D/', label: 'LeetCode' },
    { icon: FiInstagram, url: 'https://www.instagram.com/deksha__devaraj', label: 'Instagram' },
    { icon: FiMail, url: 'mailto:deekshald22@gmail.com', label: 'Email' },
  ]

  const navLinks = [
    { name: 'Home', to: 'home' },
    { name: 'About', to: 'about' },
    { name: 'Skills', to: 'skills' },
    { name: 'Projects', to: 'projects' },
    { name: 'Contact', to: 'contact' },
  ]

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8"
        >
          <div className="text-center md:text-left">
            <h3 className="font-display font-bold text-2xl mb-2 text-gray-900">
              Deeksha L D
            </h3>
            <p className="text-gray-700 text-sm">
              MCA Student | Aspiring Data Scientist
            </p>
          </div>

          <div className="text-center">
            <h4 className="font-semibold mb-4 text-gray-900">Quick Links</h4>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth={true}
                  className="text-gray-700 hover:text-sky-600 transition-colors cursor-pointer"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="text-center md:text-right">
            <h4 className="font-semibold mb-4 text-gray-900">Follow Me</h4>
            <div className="flex justify-center md:justify-end gap-4">
              {socials.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-2xl bg-white/80 flex items-center justify-center text-gray-700 hover:text-sky-600 transition-colors shadow-sm"
                    aria-label={social.label}
                  >
                    <Icon size={20} />
                  </motion.a>
                )
              })}
            </div>
          </div>
        </motion.div>

        <div className="h-px bg-slate-200 my-8" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-2"
        >
          <p className="text-gray-700 text-sm">
            © {currentYear} Designed & Developed by <span className="font-semibold text-gray-900">Deeksha L D</span>
          </p>
          <p className="text-xs text-gray-600">
            Made with React • Tailwind CSS • Framer Motion
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
