import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center px-6 pt-20">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4"
        >
          <span className="text-purple-400 font-semibold text-lg">Welcome to my portfolio</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-7xl md:text-8xl font-black gradient-text mb-2"
        >
          RIYA
        </motion.h1>

        <TypeAnimation
          sequence={[
            'Frontend Developer',
            2000,
            'React Specialist',
            2000,
            'UI/UX Designer',
            2000,
            'Web Developer',
            2000,
          ]}
          wrapper="h2"
          repeat={Infinity}
          className="text-3xl md:text-4xl font-bold text-cyan-400"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-300 mt-8 max-w-2xl text-lg leading-relaxed"
        >
          I'm a passionate frontend developer with expertise in building modern, responsive web applications using React and contemporary web technologies. I create beautiful, performant digital experiences that users love.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex gap-6 mt-10"
        >
          <a href="#projects" className="px-8 py-3 bg-purple-600 rounded-xl font-semibold hover:bg-purple-700 transition">
            View My Work
          </a>
          <a href="#contact" className="px-8 py-3 border border-purple-500 rounded-xl font-semibold hover:bg-purple-500/10 transition">
            Get In Touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 flex gap-8"
        >
          <div className="glass p-6 rounded-2xl flex-1 max-w-xs">
            <p className="text-3xl font-bold gradient-text">15+</p>
            <p className="text-gray-400 mt-2">Projects Completed</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}