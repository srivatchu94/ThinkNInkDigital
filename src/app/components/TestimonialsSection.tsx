import { motion } from 'motion/react';
import { Star, Quote, Award, TrendingUp, Shield, Heart } from 'lucide-react';

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'CEO, TechVenture Inc.',
      company: 'TechVenture Inc.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
      content: 'Working with ThinknInk Digital was a game-changer for our business. They delivered a stunning web platform that exceeded our expectations. Their attention to detail and commitment to excellence is unmatched. Truly reliable partners!',
      rating: 5,
      gradient: 'from-[#4A2A5C] to-[#7B4B9A]',
      icon: Award
    },
    {
      name: 'Michael Chen',
      role: 'CTO, DataFlow Solutions',
      company: 'DataFlow Solutions',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
      content: 'The team at ThinknInk transformed our vision into a scalable, robust application. Their technical expertise and innovative approach solved complex challenges we thought were impossible. Best investment we\'ve made!',
      rating: 5,
      gradient: 'from-[#7B4B9A] to-[#D946EF]',
      icon: TrendingUp
    },
    {
      name: 'Emily Rodriguez',
      role: 'Founder, GreenStart',
      company: 'GreenStart',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
      content: 'From day one, ThinknInk Digital showed professionalism and creativity. They understood our startup needs and delivered beyond our budget. Their ongoing support has been exceptional. Highly recommended!',
      rating: 5,
      gradient: 'from-[#D946EF] to-[#FF6B9D]',
      icon: Heart
    },
    {
      name: 'David Park',
      role: 'Product Manager, CloudSync',
      company: 'CloudSync',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
      content: 'Incredible work! ThinknInk Digital built our mobile app with cutting-edge technology and beautiful UI. The project was delivered on time, within budget, and with zero compromises on quality. True professionals!',
      rating: 5,
      gradient: 'from-[#FF6B9D] to-[#FFB800]',
      icon: Shield
    },
    {
      name: 'Amanda Foster',
      role: 'Director of IT, MediHealth',
      company: 'MediHealth',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
      content: 'We needed a secure, HIPAA-compliant platform and ThinknInk delivered flawlessly. Their expertise in healthcare technology and dedication to security gave us complete confidence. Outstanding team!',
      rating: 5,
      gradient: 'from-[#FFB800] to-[#06B6D4]',
      icon: Shield
    },
    {
      name: 'James Wilson',
      role: 'VP Engineering, FinTech Pro',
      company: 'FinTech Pro',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      content: 'ThinknInk Digital is our go-to partner for all software development. Their technical depth, communication, and reliability are exceptional. They\'ve helped us scale from startup to enterprise seamlessly.',
      rating: 5,
      gradient: 'from-[#06B6D4] to-[#4A2A5C]',
      icon: TrendingUp
    }
  ];

  return (
    <section id="testimonials" className="py-24 px-4 bg-gradient-to-br from-white via-[#FFF5FF] to-white relative overflow-hidden">
      {/* Elegant wave pattern background */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="wave" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M0 50 Q 25 25, 50 50 T 100 50" stroke="#4A2A5C" strokeWidth="2" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#wave)" />
        </svg>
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
            whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full mb-6 border-2 border-[#4A2A5C]/20 shadow-xl cursor-hover"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Quote className="w-5 h-5 text-[#D946EF]" />
            </motion.div>
            <span className="text-sm font-bold text-[#4A2A5C]">Client Testimonials</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-[#4A2A5C] via-[#7B4B9A] to-[#D946EF] bg-clip-text text-transparent"
          >
            Trusted by Industry Leaders
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-700 max-w-3xl mx-auto"
          >
            Don't just take our word for it — hear what our clients have to say about working with us
          </motion.p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{
                y: -15,
                scale: 1.03,
                boxShadow: "0 30px 60px rgba(74, 42, 92, 0.2)",
              }}
              className="group relative bg-white rounded-3xl p-8 border-2 border-[#4A2A5C]/10 hover:border-[#4A2A5C]/30 transition-all duration-500 overflow-hidden cursor-hover"
            >
              {/* Gradient overlay on hover */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
              />

              {/* Quote icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.3 }}
                className="absolute top-6 right-6 opacity-10"
              >
                <Quote className="w-16 h-16 text-[#4A2A5C]" />
              </motion.div>

              {/* Content */}
              <div className="relative">
                {/* Rating Stars */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  className="flex gap-1 mb-4"
                >
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.3 + i * 0.05 }}
                      whileHover={{ scale: 1.3, rotate: 72 }}
                    >
                      <Star className="w-5 h-5 fill-[#FFB800] text-[#FFB800]" />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Testimonial text */}
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.4 }}
                  className="text-gray-700 leading-relaxed mb-6 italic"
                >
                  "{testimonial.content}"
                </motion.p>

                {/* Author info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className="flex items-center gap-4"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="relative"
                  >
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#4A2A5C]/20">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Badge icon */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.6 }}
                      className={`absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br ${testimonial.gradient} rounded-full flex items-center justify-center border-2 border-white`}
                    >
                      <testimonial.icon className="w-3 h-3 text-white" />
                    </motion.div>
                  </motion.div>

                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-xs text-[#7B4B9A] font-semibold">{testimonial.company}</p>
                  </div>
                </motion.div>
              </div>

              {/* Corner decoration */}
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.7 }}
                className={`absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl ${testimonial.gradient} opacity-10 rounded-tl-3xl`}
              />
            </motion.div>
          ))}
        </div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {[
            { value: '100%', label: 'Client Satisfaction', icon: Heart },
            { value: '50+', label: 'Happy Clients', icon: Award },
            { value: '24/7', label: 'Support Available', icon: Shield },
            { value: '5 Star', label: 'Average Rating', icon: Star },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="text-center p-6 bg-white rounded-2xl border-2 border-[#4A2A5C]/10 hover:border-[#4A2A5C]/30 transition-all cursor-hover"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-[#4A2A5C] to-[#D946EF] rounded-xl flex items-center justify-center"
              >
                <stat.icon className="w-6 h-6 text-white" />
              </motion.div>
              <div className="text-3xl font-bold bg-gradient-to-r from-[#4A2A5C] to-[#D946EF] bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-xs text-gray-600 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
