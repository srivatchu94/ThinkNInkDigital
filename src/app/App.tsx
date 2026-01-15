import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import {
  Sparkles,
  Code2,
  Rocket,
  Users,
  Shield,
  Zap,
  Monitor,
  Smartphone,
  Cloud,
  Award,
  Brain,
  Target,
  Layers,
  Star,
  Trophy,
  Crown,
  Briefcase,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Play
} from 'lucide-react';
import { CustomCursor } from './components/CustomCursor';
import { Navigation } from './components/Navigation';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Logo } from './components/Logo';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'team', 'services', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden" style={{ cursor: 'none' }}>
      {/* Custom Cursor */}
      <CustomCursor />

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#4A2A5C] via-[#D946EF] to-[#FF6B9D] origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <Navigation activeSection={activeSection} onNavigate={scrollToSection} />

      {/* Hero Section - Enhanced with More Content */}
      <section id="home" className="relative pt-32 pb-20 px-4 overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFF5FF] via-white to-[#FFF5FF]" />

        {/* Multiple Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, 180, 360],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/2 -right-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#4A2A5C]/20 to-[#D946EF]/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.3, 1, 1.3],
              rotate: [360, 180, 0],
              opacity: [0.5, 0.3, 0.5],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-1/2 -left-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-[#FF6B9D]/20 to-[#7B4B9A]/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              y: [0, -50, 0],
              x: [0, 30, 0],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-[#FFB800]/20 to-[#06B6D4]/20 rounded-full blur-3xl"
          />
        </div>

        {/* Floating Geometric Shapes - Elegant Animation */}
        {[...Array(15)].map((_, i) => {
          const shapes = ['square', 'triangle', 'diamond', 'hexagon'];
          const shapeType = shapes[i % shapes.length];
          const size = Math.random() * 60 + 40;
          
          return (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: size,
                height: size,
              }}
              animate={{
                y: [0, -80, 0],
                x: [0, Math.sin(i) * 50, 0],
                rotate: [0, 360],
                opacity: [0.1, 0.4, 0.1],
              }}
              transition={{
                duration: Math.random() * 8 + 10,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut",
              }}
            >
              {shapeType === 'square' && (
                <div className="w-full h-full bg-gradient-to-br from-[#4A2A5C]/20 to-[#D946EF]/20 rounded-lg backdrop-blur-sm" />
              )}
              {shapeType === 'triangle' && (
                <div 
                  className="w-full h-full bg-gradient-to-br from-[#7B4B9A]/20 to-[#FF6B9D]/20"
                  style={{
                    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                  }}
                />
              )}
              {shapeType === 'diamond' && (
                <div 
                  className="w-full h-full bg-gradient-to-br from-[#D946EF]/20 to-[#FFB800]/20"
                  style={{
                    clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
                  }}
                />
              )}
              {shapeType === 'hexagon' && (
                <div 
                  className="w-full h-full bg-gradient-to-br from-[#FF6B9D]/20 to-[#06B6D4]/20"
                  style={{
                    clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
                  }}
                />
              )}
            </motion.div>
          );
        })}

        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/90 backdrop-blur-sm rounded-full border-2 border-[#4A2A5C]/20 mb-6 shadow-xl cursor-hover"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-5 h-5 text-[#D946EF]" />
                </motion.div>
                <span className="text-sm font-semibold bg-gradient-to-r from-[#4A2A5C] to-[#D946EF] bg-clip-text text-transparent">
                  Welcome to ThinknInk Digital
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight"
              >
                <motion.span
                  className="inline-block bg-gradient-to-r from-[#4A2A5C] via-[#7B4B9A] to-[#D946EF] bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  style={{ backgroundSize: '200% 200%' }}
                >
                  Inking Your Thoughts
                </motion.span>
                <br />
                <motion.span
                  className="inline-block bg-gradient-to-r from-[#D946EF] via-[#FF6B9D] to-[#FFB800] bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: ['100% 50%', '0% 50%', '100% 50%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  style={{ backgroundSize: '200% 200%' }}
                >
                  Digitally
                </motion.span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="space-y-4 mb-8"
              >
                <p className="text-xl text-gray-700 leading-relaxed">
                  <span className="font-bold text-[#4A2A5C]">More than just a software company</span> — we are a group of passionate friends united by{' '}
                  <span className="font-bold text-[#7B4B9A]">technology</span>,{' '}
                  <span className="font-bold text-[#D946EF]">creativity</span>, and a shared vision.
                </p>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex items-start gap-3 bg-white/80 backdrop-blur-sm p-4 rounded-2xl border-2 border-[#4A2A5C]/10"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#4A2A5C] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Enterprise-Grade Solutions</h3>
                    <p className="text-gray-600">Robust, scalable applications built with cutting-edge technologies</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 }}
                  className="flex items-start gap-3 bg-white/80 backdrop-blur-sm p-4 rounded-2xl border-2 border-[#4A2A5C]/10"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#7B4B9A] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">End-to-End Development</h3>
                    <p className="text-gray-600">From concept to deployment, we handle your entire digital journey</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 }}
                  className="flex items-start gap-3 bg-white/80 backdrop-blur-sm p-4 rounded-2xl border-2 border-[#4A2A5C]/10"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#D946EF] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Continuous Support & Innovation</h3>
                    <p className="text-gray-600">24/7 support with regular updates and feature enhancements</p>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="flex flex-col sm:flex-row items-center gap-4"
              >
                <motion.button
                  whileHover={{
                    scale: 1.08,
                    boxShadow: "0 25px 50px rgba(74, 42, 92, 0.4)",
                    y: -5,
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('contact')}
                  className="group relative px-10 py-5 bg-gradient-to-r from-[#4A2A5C] via-[#7B4B9A] to-[#D946EF] text-white rounded-full shadow-2xl overflow-hidden cursor-hover"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-[#D946EF] to-[#FF6B9D]"
                    initial={{ x: '100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative z-10 flex items-center gap-2 font-semibold text-lg">
                    Start Your Project
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.span>
                  </span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.08, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('products')}
                  className="group relative px-10 py-5 bg-white text-[#4A2A5C] rounded-full border-3 border-[#4A2A5C] shadow-xl font-semibold text-lg overflow-hidden cursor-hover"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-[#4A2A5C] to-[#7B4B9A]"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative z-10 group-hover:text-white transition-colors flex items-center gap-2">
                    <Play className="w-5 h-5" />
                    View Our Work
                  </span>
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Right Column - Image & Stats */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              {/* Main Image with magnification effect */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
                className="relative rounded-3xl overflow-hidden shadow-2xl cursor-hover"
              >
                <img
                  src="https://images.unsplash.com/photo-1759884247144-53d52c31f859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwdGVhbSUyMGNvZGluZ3xlbnwxfHx8fDE3Njg0ODExNDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Software Development Team"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A2A5C]/50 to-transparent" />

                {/* Floating stats cards */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  className="absolute top-6 right-6 bg-white/95 backdrop-blur-lg p-4 rounded-2xl shadow-xl cursor-hover"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#4A2A5C] to-[#D946EF] rounded-xl flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">100+</div>
                      <div className="text-xs text-gray-600">Projects Done</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  whileHover={{ scale: 1.1, rotate: -2 }}
                  className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-lg p-4 rounded-2xl shadow-xl cursor-hover"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#D946EF] to-[#FF6B9D] rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">50+</div>
                      <div className="text-xs text-gray-600">Happy Clients</div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Decorative elements */}
              <motion.div
                animate={{
                  rotate: 360,
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-[#D946EF]/20 to-[#FF6B9D]/20 rounded-full blur-2xl"
              />
              <motion.div
                animate={{
                  rotate: -360,
                  scale: [1.1, 1, 1.1],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-10 -left-10 w-40 h-40 bg-gradient-to-br from-[#4A2A5C]/20 to-[#7B4B9A]/20 rounded-full blur-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-white relative overflow-hidden">
        {/* Elegant Line Pattern Background */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="elegant-lines" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <motion.path
                  d="M0 50 L100 50 M50 0 L50 100"
                  stroke="#4A2A5C"
                  strokeWidth="1"
                  fill="none"
                  animate={{ strokeDashoffset: [0, 100] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
                <circle cx="50" cy="50" r="3" fill="#D946EF" opacity="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#elegant-lines)" />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: [0, 5, -5, 0] }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#FFF5FF] to-white rounded-full mb-6 border-2 border-[#4A2A5C]/20 shadow-lg cursor-hover"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Code2 className="w-5 h-5 text-[#4A2A5C]" />
              </motion.div>
              <span className="text-sm font-bold text-[#4A2A5C]">About Us</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-[#4A2A5C] via-[#7B4B9A] to-[#D946EF] bg-clip-text text-transparent"
            >
              Transforming Ideas Into Reality
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed"
            >
              At ThinknInk Digital, we bring together expertise from diverse domains to craft
              robust, exceptional websites, apps, and digital solutions that empower businesses
              and individuals alike.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: 'Passionate Team',
                description: 'A group of dedicated friends united by technology and creativity',
                color: 'from-[#4A2A5C] to-[#7B4B9A]',
              },
              {
                icon: Rocket,
                title: 'Innovation First',
                description: 'We design with precision, reliability, and innovation at the core',
                color: 'from-[#7B4B9A] to-[#D946EF]',
              },
              {
                icon: Shield,
                title: 'Trusted Partner',
                description: 'Building long-term partnerships based on trust and transparency',
                color: 'from-[#D946EF] to-[#FF6B9D]',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{
                  y: -15,
                  boxShadow: "0 30px 60px rgba(74, 42, 92, 0.25)",
                  scale: 1.02,
                }}
                className="group relative p-8 bg-gradient-to-br from-white to-[#FFF5FF] rounded-3xl border-2 border-[#4A2A5C]/10 transition-all duration-500 overflow-hidden cursor-hover"
              >
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />

                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`relative w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-xl`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>

                <motion.div
                  className="absolute -bottom-2 -right-2 w-20 h-20 bg-gradient-to-br from-[#D946EF]/20 to-[#FF6B9D]/20 rounded-tl-3xl"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.5 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section - Enhanced with Roles */}
      <section id="team" className="py-24 px-4 bg-gradient-to-br from-[#FFF5FF] via-white to-[#FFF5FF] relative overflow-hidden">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-br from-[#4A2A5C]/10 to-[#D946EF]/10 rounded-full blur-3xl"
        />

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full mb-6 border-2 border-[#4A2A5C]/20 shadow-xl cursor-hover"
            >
              <Crown className="w-5 h-5 text-[#FFB800]" />
              <span className="text-sm font-bold bg-gradient-to-r from-[#4A2A5C] to-[#D946EF] bg-clip-text text-transparent">
                Meet Our Core Team
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-[#4A2A5C] via-[#7B4B9A] to-[#D946EF] bg-clip-text text-transparent"
            >
              The Visionaries Behind Innovation
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-700 max-w-3xl mx-auto mb-4"
            >
              Four extraordinary minds, one unstoppable force — the core pillars of ThinknInk Digital
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-sm text-gray-500 italic"
            >
              * Supported by a talented extended team of developers and designers
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: 'Kasthurirangan S',
                role: 'Co-Founder & Chief Technology Officer',
                title: 'Architect of Digital Dreams',
                icon: Brain,
                color: 'from-[#4A2A5C] to-[#7B4B9A]',
                description:
                  'A visionary technologist and master strategist who transforms complex challenges into elegant solutions. With an unparalleled ability to foresee market trends, Kasthuri orchestrates digital symphonies that resonate across industries.',
                specialty: 'Full-Stack Virtuoso',
                badge: 'CTO',
                accent: '#4A2A5C',
              },
              {
                name: 'Adhithya PS',
                role: 'Co-Founder & Lead Frontend Architect',
                title: 'Code Maestro & UX Alchemist',
                icon: Layers,
                color: 'from-[#7B4B9A] to-[#D946EF]',
                description:
                  'A brilliant craftsman who weaves pixel-perfect experiences with flawless code architecture. Adhithya\'s genius lies in creating interfaces that don\'t just function—they mesmerize, turning every interaction into an unforgettable journey.',
                specialty: 'Frontend Sorcerer',
                badge: 'Lead Frontend',
                accent: '#7B4B9A',
              },
              {
                name: 'Vikenesh S',
                role: 'Co-Founder & Backend Infrastructure Lead',
                title: 'Backend Wizard & Data Sage',
                icon: Target,
                color: 'from-[#D946EF] to-[#FF6B9D]',
                description:
                  'The silent force behind scalable systems and robust architectures. Vikenesh engineers the invisible foundations that power millions of operations, crafting backend ecosystems with precision, security, and unmatched performance.',
                specialty: 'Infrastructure Titan',
                badge: 'Lead Backend',
                accent: '#D946EF',
              },
              {
                name: 'Manimekalai S',
                role: 'Co-Founder & Chief Product Officer',
                title: 'Product Visionary & Growth Catalyst',
                icon: Award,
                color: 'from-[#FF6B9D] to-[#FFB800]',
                description:
                  'A strategic powerhouse who transforms concepts into market-leading products. With razor-sharp business acumen and creative brilliance, Manimekalai drives growth strategies that turn startups into success stories.',
                specialty: 'Business Strategist',
                badge: 'CPO',
                accent: '#FF6B9D',
              },
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100, rotateY: -30 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                  type: 'spring',
                  stiffness: 100,
                }}
                whileHover={{
                  y: -20,
                  rotateY: 5,
                  boxShadow: `0 40px 80px ${member.accent}40`,
                  scale: 1.05,
                }}
                className="group relative bg-white rounded-3xl overflow-hidden border-2 border-[#4A2A5C]/10 hover:border-[#4A2A5C]/30 transition-all duration-500 cursor-hover"
              >
                {/* Animated gradient header */}
                <motion.div
                  className={`relative h-32 bg-gradient-to-br ${member.color} overflow-hidden`}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%'],
                    }}
                    transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
                      backgroundSize: '20px 20px',
                    }}
                  />

                  {/* Badge */}
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.5 }}
                    className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold"
                    style={{ color: member.accent }}
                  >
                    {member.badge}
                  </motion.div>
                </motion.div>

                {/* Icon Avatar */}
                <motion.div
                  className="absolute top-16 left-1/2 transform -translate-x-1/2"
                  whileHover={{
                    rotate: 360,
                    scale: 1.2,
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <div
                    className={`w-24 h-24 bg-gradient-to-br ${member.color} rounded-full flex items-center justify-center shadow-2xl border-4 border-white relative`}
                  >
                    <member.icon className="w-12 h-12 text-white" />

                    {/* Pulse ring */}
                    <motion.div
                      animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className={`absolute inset-0 rounded-full bg-gradient-to-br ${member.color}`}
                    />
                  </div>
                </motion.div>

                <div className="pt-16 p-6 text-center">
                  <motion.h3
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.3 }}
                    className="text-xl font-bold text-gray-900 mb-1"
                  >
                    {member.name}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.35 }}
                    className="text-xs font-bold text-gray-500 mb-2"
                  >
                    {member.role}
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.4 }}
                    className={`text-sm font-semibold mb-3 bg-gradient-to-r ${member.color} bg-clip-text text-transparent`}
                  >
                    {member.title}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.5 }}
                    className="mb-4 px-3 py-1.5 bg-gradient-to-r from-[#FFF5FF] to-white rounded-full inline-block border border-[#4A2A5C]/10"
                  >
                    <span className="text-xs font-bold text-gray-700">{member.specialty}</span>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.6 }}
                    className="text-sm text-gray-600 leading-relaxed"
                  >
                    {member.description}
                  </motion.p>

                  {/* Animated star rating */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.7 }}
                    className="flex justify-center gap-1 mt-4"
                  >
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15 + 0.8 + i * 0.1 }}
                        whileHover={{ scale: 1.3, rotate: 72 }}
                      >
                        <Star className="w-4 h-4 fill-[#FFB800] text-[#FFB800]" />
                      </motion.div>
                    ))}
                  </motion.div>
                </div>

                {/* Decorative corner */}
                <motion.div
                  className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl ${member.color} opacity-10 rounded-tl-full`}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.8 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-4 bg-white relative overflow-hidden">
        {/* Animated grid background */}
        <motion.div
          animate={{ backgroundPosition: ['0px 0px', '50px 50px'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(#4A2A5C 1px, transparent 1px), linear-gradient(90deg, #4A2A5C 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#FFF5FF] to-white rounded-full mb-6 border-2 border-[#4A2A5C]/20 shadow-xl cursor-hover"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Zap className="w-5 h-5 text-[#FFB800]" />
              </motion.div>
              <span className="text-sm font-bold text-[#4A2A5C]">Our Services</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-[#4A2A5C] via-[#7B4B9A] to-[#D946EF] bg-clip-text text-transparent"
            >
              Digital Solutions for Everyone
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-700 max-w-3xl mx-auto"
            >
              From ready-to-use digital products to bespoke software services, we cover the full
              spectrum of your digital journey.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Monitor,
                title: 'Web Development',
                description:
                  'Responsive, modern websites built with cutting-edge technologies and frameworks',
                gradient: 'from-[#4A2A5C] to-[#7B4B9A]',
                features: ['React & Next.js', 'Tailwind CSS', 'SEO Optimized'],
                image: 'https://images.unsplash.com/photo-1657812159077-90649115008c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGRlc2lnbnxlbnwxfHx8fDE3Njg0MDEyNTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
              },
              {
                icon: Smartphone,
                title: 'Mobile Apps',
                description: 'Native and cross-platform mobile applications for iOS and Android',
                gradient: 'from-[#7B4B9A] to-[#D946EF]',
                features: ['React Native', 'Flutter', 'iOS & Android'],
                image: 'https://images.unsplash.com/photo-1633250391894-397930e3f5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3Njg0NjY0NDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
              },
              {
                icon: Cloud,
                title: 'Cloud Solutions',
                description: 'Scalable cloud infrastructure and deployment services for your business',
                gradient: 'from-[#D946EF] to-[#FF6B9D]',
                features: ['AWS & Azure', 'Docker', 'Kubernetes'],
                image: 'https://images.unsplash.com/photo-1667984390553-7f439e6ae401?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzY4MzgxNDg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
              },
              {
                icon: Code2,
                title: 'Custom Software',
                description: 'Tailored software solutions designed to meet your unique business needs',
                gradient: 'from-[#FF6B9D] to-[#FFB800]',
                features: ['Agile Development', 'Clean Code', 'Scalable Architecture'],
                image: 'https://images.unsplash.com/photo-1762279389053-d5a30239ae45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5JTIwYWJzdHJhY3R8ZW58MXx8fHwxNzY4NDY0MTQxfDA&ixlib=rb-4.1.0&q=80&w=1080',
              },
              {
                icon: Zap,
                title: 'API Development',
                description: 'Robust and secure APIs to power your applications and integrations',
                gradient: 'from-[#FFB800] to-[#06B6D4]',
                features: ['RESTful APIs', 'GraphQL', 'Microservices'],
                image: 'https://images.unsplash.com/photo-1745847768382-816bfc32e1bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwaW5ub3ZhdGlvbiUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3Njg0ODQ2MjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
              },
              {
                icon: Shield,
                title: 'Consulting',
                description: 'Expert guidance and strategic planning for your digital transformation',
                gradient: 'from-[#06B6D4] to-[#4A2A5C]',
                features: ['Tech Strategy', 'Code Review', 'Team Training'],
                image: 'https://images.unsplash.com/photo-1759884247144-53d52c31f859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwdGVhbSUyMGNvZGluZ3xlbnwxfHx8fDE3Njg0ODExNDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  type: 'spring',
                }}
                whileHover={{
                  scale: 1.05,
                  y: -15,
                  rotateY: 5,
                  boxShadow: '0 30px 60px rgba(74, 42, 92, 0.2)',
                }}
                className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-transparent hover:border-[#4A2A5C]/20 cursor-hover"
              >
                {/* Service Image - Zoom on hover */}
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.6 }}
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${service.gradient} opacity-60`} />
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{
                    rotate: [0, -10, 10, -10, 0],
                    scale: 1.1,
                  }}
                  transition={{ duration: 0.5 }}
                  className={`absolute top-36 left-6 w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center shadow-2xl border-4 border-white z-10`}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </motion.div>

                <div className="relative p-8 pt-12">
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-[#4A2A5C] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                  {/* Feature tags with stagger animation */}
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + i * 0.1 }}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="px-3 py-1.5 bg-gradient-to-r from-[#FFF5FF] to-white rounded-full text-xs font-semibold text-gray-700 border border-[#4A2A5C]/10 cursor-hover"
                      >
                        {feature}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Animated corner accent */}
                <motion.div
                  initial={{ scale: 0, rotate: 45 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className={`absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br ${service.gradient} opacity-10 rounded-tl-full`}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="py-24 px-4 bg-gradient-to-br from-[#FFF5FF] via-white to-[#FFF5FF] relative overflow-hidden">
        {/* Floating orbs */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-br from-[#4A2A5C]/20 to-[#D946EF]/20 blur-3xl"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

        <div className="max-w-6xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full mb-6 border-2 border-[#4A2A5C]/20 shadow-xl cursor-hover"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles className="w-5 h-5 text-[#D946EF]" />
              </motion.div>
              <span className="text-sm font-bold text-[#4A2A5C]">Why Choose Us</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-[#4A2A5C] via-[#7B4B9A] to-[#D946EF] bg-clip-text text-transparent"
            >
              Your Growth is Our Mission
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {[
              {
                title: 'Expertise Across Technologies',
                description:
                  'Our team is skilled in modern frameworks, backend systems, and user-friendly design.',
                icon: Code2,
                color: 'from-[#4A2A5C] to-[#7B4B9A]',
              },
              {
                title: 'Tailored Solutions',
                description:
                  "We don't believe in one-size-fits-all. Every project is customized to meet your unique needs.",
                icon: Target,
                color: 'from-[#7B4B9A] to-[#D946EF]',
              },
              {
                title: 'Trust & Transparency',
                description:
                  'We value long-term partnerships built on honesty, clarity, and consistent delivery.',
                icon: Shield,
                color: 'from-[#D946EF] to-[#FF6B9D]',
              },
              {
                title: 'Products & Services',
                description:
                  'From ready-to-use digital products to bespoke software services, we cover the full spectrum.',
                icon: Briefcase,
                color: 'from-[#FF6B9D] to-[#FFB800]',
              },
            ].map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                whileHover={{ scale: 1.03, y: -10 }}
                className="relative p-8 bg-white rounded-3xl border-2 border-[#4A2A5C]/10 hover:border-[#4A2A5C]/30 transition-all duration-500 group overflow-hidden cursor-hover"
              >
                <motion.div
                  className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${reason.color} rounded-l-3xl`}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.3 }}
                />

                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${reason.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />

                <div className="flex items-start gap-6 relative">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.15 }}
                    transition={{ duration: 0.6 }}
                    className={`flex-shrink-0 w-14 h-14 bg-gradient-to-br ${reason.color} rounded-xl flex items-center justify-center shadow-xl`}
                  >
                    <reason.icon className="w-7 h-7 text-white" />
                  </motion.div>

                  <div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-[#4A2A5C] transition-colors">
                      {reason.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{reason.description}</p>
                  </div>
                </div>

                <motion.div
                  className="absolute bottom-0 right-0 w-20 h-20 opacity-10"
                  initial={{ scale: 0, rotate: -45 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.5 }}
                >
                  <div className={`w-full h-full bg-gradient-to-tl ${reason.color} rounded-tl-3xl`} />
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Promise Card */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.02, boxShadow: '0 40px 80px rgba(74, 42, 92, 0.3)' }}
            className="relative p-12 sm:p-16 bg-gradient-to-br from-[#4A2A5C] via-[#7B4B9A] to-[#D946EF] rounded-3xl text-white overflow-hidden cursor-hover"
          >
            {/* Animated pattern overlay */}
            <motion.div
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjMiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')`,
              }}
            />

            {/* Floating icons */}
            {[Rocket, Star, Trophy, TrendingUp].map((Icon, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  left: `${20 + i * 20}%`,
                  top: `${10 + (i % 2) * 70}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 360],
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 5 + i,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
              >
                <Icon className="w-8 h-8 text-white/30" />
              </motion.div>
            ))}

            <div className="relative text-center">
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="w-20 h-20 mx-auto mb-8 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center"
              >
                <Rocket className="w-10 h-10 text-white" />
              </motion.div>

              <h3 className="text-3xl sm:text-5xl font-bold mb-6">Our Promise</h3>

              <p className="text-lg sm:text-2xl opacity-95 max-w-4xl mx-auto leading-relaxed">
                We ink your ideas into reality—transforming thoughts into powerful digital
                experiences. With ThinknInk Digital, you gain not just a service provider, but a{' '}
                <span className="font-bold text-[#FFB800]">trusted partner</span> committed to your
                growth.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <footer className="py-16 px-4 bg-gradient-to-br from-[#2D1B3D] via-[#4A2A5C] to-[#2D1B3D] text-white relative overflow-hidden">
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
          }}
        />

        <div className="max-w-6xl mx-auto relative">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <motion.div whileHover={{ scale: 1.05 }} className="mb-4 cursor-hover">
                <Logo size="medium" showText={true} animated={true} />
              </motion.div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Inking your thoughts and business digitally. Transforming ideas into powerful
                digital experiences with passion, creativity, and innovation.
              </p>
              <div className="flex gap-3">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors cursor-hover"
                  >
                    <div className="w-5 h-5 bg-gradient-to-br from-[#D946EF] to-[#FF6B9D] rounded" />
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
              <div className="space-y-2">
                {['Home', 'About', 'Team', 'Services', 'Products', 'Contact'].map((item) => (
                  <motion.button
                    key={item}
                    whileHover={{ x: 5, color: '#D946EF' }}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block text-gray-300 hover:text-white transition-colors cursor-hover"
                  >
                    {item}
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-lg">Connect</h4>
              <div className="space-y-3 text-gray-300">
                <motion.p
                  whileHover={{ x: 5, color: '#D946EF' }}
                  className="cursor-pointer cursor-hover"
                >
                  📧 hello@thinknink.digital
                </motion.p>
                <motion.p
                  whileHover={{ x: 5, color: '#D946EF' }}
                  className="cursor-pointer cursor-hover"
                >
                  📱 +1 (555) 123-4567
                </motion.p>
                <motion.p
                  whileHover={{ x: 5, color: '#D946EF' }}
                  className="cursor-pointer cursor-hover"
                >
                  📍 Innovation Hub, Tech Valley
                </motion.p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="border-t border-white/10 pt-8 text-center"
          >
            <p className="text-gray-300">
              © 2026 ThinknInk Digital. All rights reserved.{' '}
              <span className="font-bold bg-gradient-to-r from-[#D946EF] to-[#FF6B9D] bg-clip-text text-transparent">
                Software is for everyone.
              </span>
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
