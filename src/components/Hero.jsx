import React from 'react'
import { motion } from 'framer-motion'
import { FiDownload, FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-scroll'
// TypeAnimation removed: using static role display

const profileImage = 'https://i.postimg.cc/RVtm9vyx/Whats-App-Image-2026-05-20-at-9-05-02-AM.jpg'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      <div className="relative max-w-7xl w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 xl:grid-cols-[1fr_1fr] gap-12 items-center"
        >
          <motion.div variants={itemVariants} className="space-y-8">
            <motion.p
              className="text-base uppercase tracking-[0.3em] text-sky-600 font-semibold"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              Hello, I'm Deeksha
            </motion.p>

            <motion.h1
              className="text-5xl sm:text-6xl lg:text-7xl font-display font-black leading-tight text-gray-900"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Deeksha LD
            </motion.h1>

            <motion.div
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-gray-900">
                Aspiring Data Scientist
              </h2>

              <p className="max-w-2xl text-base sm:text-lg leading-8 text-gray-800">
                I build modern AI-powered web experiences with clean design, intelligent data workflows, and seamless user interactions. My focus is on Python-powered machine learning, React interfaces, and premium glassmorphism UI.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <motion.a
                href="https://drive.google.com/file/d/1D2gHZUorUgDaY4YWZi6RcAD8l4Xvpw0I/view?usp=drivesdk"
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-sky-500 via-violet-500 to-fuchsia-500 px-8 py-3 text-sm font-semibold text-white shadow-2xl hover:shadow-[0_30px_100px_rgba(56,189,248,0.25)] transition-all"
              >
                <FiDownload /> Resume
              </motion.a>

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
                <Link
                  to="contact"
                  smooth={true}
                  className="inline-flex items-center gap-2 rounded-3xl border border-slate-300 bg-white px-8 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-100 transition-all cursor-pointer"
                >
                  Contact Me
                  <FiArrowRight />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} className="relative flex justify-center">
            <div className="relative w-full max-w-[420px] overflow-hidden glass p-1 flex flex-col items-center">
              <div className="absolute inset-0 hero-glow" />
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.03 }}
                className="relative rounded-3xl overflow-hidden bg-white w-[260px] h-[260px] md:w-[340px] md:h-[340px] lg:w-[420px] lg:h-[420px] border border-black/10 shadow-2xl"
              >
                <motion.img
                  src={profileImage}
                  alt="Deeksha L D"
                  className="profile-image w-full h-full object-cover"
                  transition={{ duration: 0.45 }}
                />
              </motion.div>

              <div className="mt-6 px-6 pb-6 text-center bg-white/80 backdrop-blur-xl rounded-b-[20px]">
                <p className="text-xs uppercase tracking-[0.3em] text-sky-600 mb-2">Profile</p>
                <h3 className="text-3xl font-semibold text-gray-900 mb-2">Deeksha LD</h3>
                <p className="text-sm text-gray-700">MCA Student • Aspiring Data Scientist</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
