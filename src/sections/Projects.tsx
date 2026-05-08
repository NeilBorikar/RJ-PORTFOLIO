import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Restaurant Website',
    description: 'A modern, fully responsive restaurant website with menu showcase, reservation system, and online ordering capabilities. Built with React and integrated with payment gateway.',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Stripe API'],
    image: '🍽️'
  },
  {
    title: 'AI Healthcare Analytics',
    description: 'Advanced analytics dashboard for healthcare professionals featuring AI-powered insights, patient data visualization, and real-time monitoring capabilities.',
    technologies: ['React', 'TypeScript', 'Python', 'TensorFlow'],
    image: '🏥'
  },
  {
    title: 'Footstep Power Generation',
    description: 'Innovative IoT project tracking energy generation from footsteps with real-time data visualization and environmental impact metrics.',
    technologies: ['React', 'Arduino', 'MongoDB', 'Express.js'],
    image: '⚡'
  },
  {
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates, team collaboration features, and productivity tracking analytics.',
    technologies: ['React', 'Firebase', 'Material-UI'],
    image: '✓'
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold gradient-text mb-4">Featured Projects</h2>
          <p className="text-gray-400 text-lg mb-16 max-w-2xl">
            Here are some of my recent projects that showcase my skills in web development and problem solving.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 hover:bg-opacity-60 transition group"
            >
              <div className="text-5xl mb-4">{project.image}</div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition">{project.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-purple-600/20 rounded-full text-xs font-medium border border-purple-500/30 text-purple-300"
                  >
                    {tech}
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