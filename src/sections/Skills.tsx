import { motion } from 'framer-motion'

const skillCategories = [
  {
    category: 'Frontend',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'HTML5/CSS3']
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'REST APIs']
  },
  {
    category: 'Tools & Others',
    skills: ['Git/GitHub', 'Figma', 'Vite', 'Postman', 'VS Code']
  }
]

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold gradient-text mb-4">Skills & Expertise</h2>
          <p className="text-gray-400 text-lg mb-16 max-w-2xl">
            I've developed a strong foundation in modern web development technologies and best practices.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 hover:bg-opacity-60 transition"
            >
              <h3 className="text-2xl font-bold text-cyan-400 mb-6">{category.category}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-purple-600/20 rounded-full text-sm font-medium border border-purple-500/30 hover:border-purple-500 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}