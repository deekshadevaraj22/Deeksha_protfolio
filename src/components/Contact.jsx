import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin } from 'react-icons/fi'

export default function Contact() {
  const formRef = useRef(null)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    setSuccess(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSuccess(false), 3000)
    setLoading(false)
  }

  const contactInfo = [
    { icon: FiMail, label: 'Email', value: 'deekshald22@gmail.com', link: 'mailto:deekshald22@gmail.com' },
    { icon: FiPhone, label: 'Phone', value: '7349366578', link: 'tel:7349366578' },
    { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/deeksha-ld', link: 'https://www.linkedin.com/' },
    { icon: FiGithub, label: 'GitHub', value: 'github.com/deekshadevaraj22', link: 'https://github.com/deekshadevaraj22' },
    { icon: FiMapPin, label: 'Location', value: 'Sidlaghatta, Chikkaballapur, Karnataka' },
  ]

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl lg:text-5xl font-display font-bold tracking-tight mb-12 text-gray-900 text-center"
        >
          Contact
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-6 lg:col-span-1">
            {contactInfo.map((info, i) => {
              const Icon = info.icon
              return (
                <motion.a
                  key={i}
                  href={info.link || '#'}
                  target={info.link ? '_blank' : undefined}
                  rel={info.link ? 'noreferrer' : undefined}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/80 backdrop-blur-lg p-6 rounded-3xl border border-black/5 shadow-xl flex items-start gap-4 transition-all"
                >
                  <div className="w-12 h-12 rounded-3xl bg-sky-50 flex items-center justify-center text-sky-600 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-black mb-1 font-semibold">{info.label}</p>
                    <p className="text-base text-gray-800">{info.value}</p>
                  </div>
                </motion.a>
              )
            })}
          </div>

          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-white/80 backdrop-blur-lg p-8 rounded-3xl border border-black/5 shadow-xl"
          >
            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-black mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full rounded-3xl border border-black/5 bg-white px-4 py-3 text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-black mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full rounded-3xl border border-black/5 bg-white px-4 py-3 text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-black mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Your message here..."
                  rows="6"
                  className="w-full rounded-3xl border border-black/5 bg-white px-4 py-3 text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-sky-500 outline-none resize-none"
                />
              </div>

              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-3xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-700"
                >
                  ✓ Message sent successfully! I&apos;ll get back to you soon.
                </motion.div>
              )}

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full rounded-3xl bg-gradient-to-r from-sky-500 via-violet-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-xl hover:shadow-[0_25px_80px_rgba(56,189,248,0.25)] transition-all disabled:opacity-60"
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <div className="loader" /> Sending...
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2"><FiSend /> Send Message</span>
                )}
              </motion.button>

              <p className="text-xs text-gray-600 text-center">
                I respond within 24 hours. Let&apos;s bring your idea to life.
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
