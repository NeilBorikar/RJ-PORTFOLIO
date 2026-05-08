import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-5xl font-bold gradient-text mb-4">Let's Work Together</h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            Have a project in mind? I'd love to hear about it. Drop me a message and I'll get back to you as soon as possible.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12"
        >
          <div>
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="glass rounded-2xl p-6">
                <p className="text-gray-400 text-sm mb-2">Name</p>
                <p className="text-xl font-semibold text-cyan-400">
                  Riya Jethava
                </p>
              </div>
              <div className="glass rounded-2xl p-6">
                <p className="text-gray-400 text-sm mb-2">Email</p>
                <a href="mailto:riyajethva65@gmail.com" className="text-xl font-semibold text-cyan-400 hover:text-cyan-300 transition">
                  riyajethva65@gmail.com
                </a>
              </div>
              <div className="glass rounded-2xl p-6">
                <p className="text-gray-400 text-sm mb-3">Follow Me</p>
                <div className="flex gap-4">
                  <a href="https://github.com/riyajethava-05" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-cyan-400 transition" title="GitHub">
                    👨‍💻
                  </a>
                  <a href="https://www.linkedin.com/in/riya-jethava" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-cyan-400 transition" title="LinkedIn">
                    🔗
                  </a>
                </div>
              </div>
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-8"
          >
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-purple-500 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-purple-500 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-purple-500 transition resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-purple-600/50 transition"
              >
                Send Message
              </button>
            </div>
          </motion.form>
        </motion.div>
      </div>
    </section>
  )
}