import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle, Linkedin, Twitter, Github } from 'lucide-react';

export function ContactSection() {
  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Us',
      value: 'hello@thinknink.digital',
      link: 'mailto:hello@thinknink.digital',
      gradient: 'from-[#4A2A5C] to-[#7B4B9A]',
    },
    {
      icon: Phone,
      title: 'Call Us',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
      gradient: 'from-[#7B4B9A] to-[#D946EF]',
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      value: 'Chat with our team',
      link: '#',
      gradient: 'from-[#D946EF] to-[#FF6B9D]',
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      value: 'Innovation Hub, Tech Valley',
      link: '#',
      gradient: 'from-[#FF6B9D] to-[#FFB800]',
    },
  ];

  const socialLinks = [
    { icon: Linkedin, name: 'LinkedIn', color: '#0A66C2' },
    { icon: Twitter, name: 'Twitter', color: '#1DA1F2' },
    { icon: Github, name: 'GitHub', color: '#333' },
    { icon: MessageCircle, name: 'Discord', color: '#5865F2' },
  ];

  return (
    <section id="contact" className="py-24 px-4 bg-gradient-to-br from-[#FFF5FF] via-white to-[#FFF5FF] relative overflow-hidden">
      {/* Animated rays background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 left-1/2 w-1 h-full origin-bottom"
            style={{
              transform: `rotate(${i * 30}deg)`,
            }}
            animate={{
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          >
            <div className="w-full h-full bg-gradient-to-t from-[#4A2A5C]/20 to-transparent" />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            whileHover={{ scale: 1.1, rotate: [0, 10, -10, 0] }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full mb-6 border-2 border-[#4A2A5C]/20 shadow-xl cursor-hover"
          >
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Mail className="w-5 h-5 text-[#4A2A5C]" />
            </motion.div>
            <span className="text-sm font-bold text-[#4A2A5C]">Get in Touch</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-[#4A2A5C] via-[#7B4B9A] to-[#D946EF] bg-clip-text text-transparent"
          >
            Let's Build Something Amazing Together
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed"
          >
            Whether you're a startup looking to establish your digital presence or an enterprise
            seeking scalable solutions, we're here to transform your vision into reality.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Methods */}
          <div className="space-y-6">
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-gray-900 mb-8"
            >
              Reach Out to Us
            </motion.h3>

            {contactMethods.map((method, index) => (
              <motion.a
                key={index}
                href={method.link}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.03, x: 10 }}
                className="group flex items-center gap-6 p-6 bg-white rounded-2xl border-2 border-[#4A2A5C]/10 hover:border-[#4A2A5C]/30 transition-all duration-300 shadow-lg hover:shadow-2xl cursor-hover"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${method.gradient} rounded-xl flex items-center justify-center shadow-xl`}
                >
                  <method.icon className="w-8 h-8 text-white" />
                </motion.div>

                <div className="flex-1">
                  <h4 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-[#4A2A5C] transition-colors">
                    {method.title}
                  </h4>
                  <p className="text-gray-600">{method.value}</p>
                </div>

                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-[#4A2A5C] opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  →
                </motion.div>
              </motion.a>
            ))}
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 border-2 border-[#4A2A5C]/10 shadow-2xl"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</h3>

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Your Name</label>
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#4A2A5C]/20 focus:border-[#4A2A5C] outline-none transition-all cursor-hover"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#4A2A5C]/20 focus:border-[#4A2A5C] outline-none transition-all cursor-hover"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Project Details</label>
                <motion.textarea
                  whileFocus={{ scale: 1.02 }}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#4A2A5C]/20 focus:border-[#4A2A5C] outline-none transition-all resize-none cursor-hover"
                  placeholder="Tell us about your project..."
                />
              </div>

              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(74, 42, 92, 0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-[#4A2A5C] via-[#7B4B9A] to-[#D946EF] text-white rounded-xl font-bold text-lg shadow-xl cursor-hover flex items-center justify-center gap-3"
              >
                <Send className="w-5 h-5" />
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Connect with Us</h3>
          <div className="flex items-center justify-center gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href="#"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  scale: 1.2,
                  rotate: 360,
                  boxShadow: `0 10px 30px ${social.color}40`,
                }}
                className="w-14 h-14 bg-white rounded-full flex items-center justify-center border-2 border-[#4A2A5C]/10 hover:border-[#4A2A5C]/30 transition-all shadow-lg cursor-hover"
                style={{ color: social.color }}
              >
                <social.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
