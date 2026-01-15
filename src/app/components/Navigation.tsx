import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Sparkles } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navigation({ activeSection, onNavigate }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'team', label: 'Team' },
    { id: 'services', label: 'Services' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Main Navigation - Enhanced Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'py-2'
            : 'py-3'
        }`}
      >
        {/* Ultra Premium Glassmorphic Container with Vibrant Design */}
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-10">
          <motion.div
            animate={{
              boxShadow: scrolled 
                ? '0 25px 80px rgba(217, 70, 239, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.6)'
                : '0 20px 70px rgba(217, 70, 239, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.5)',
              backdropFilter: scrolled ? 'blur(40px)' : 'blur(32px)',
            }}
            className={`relative rounded-3xl backdrop-blur-3xl border transition-all duration-700 overflow-hidden ${
              scrolled
                ? 'bg-gradient-to-r from-white/93 via-[#FFF5FF]/90 to-white/93 border-white/50'
                : 'bg-gradient-to-r from-white/88 via-[#FFF5FF]/85 to-white/88 border-white/40'
            }`}
          >
            {/* Ultra Vibrant animated gradient border glow */}
            <motion.div
              className="absolute -inset-1 rounded-3xl opacity-0"
              animate={{
                opacity: scrolled ? 0.5 : 0.4,
                background: [
                  'linear-gradient(135deg, #4A2A5C 0%, #D946EF 25%, #FF6B9D 50%, #D946EF 75%, #4A2A5C 100%)',
                  'linear-gradient(135deg, #D946EF 0%, #FF6B9D 25%, #4A2A5C 50%, #FF6B9D 75%, #D946EF 100%)',
                  'linear-gradient(135deg, #4A2A5C 0%, #D946EF 25%, #FF6B9D 50%, #D946EF 75%, #4A2A5C 100%)',
                ],
              }}
              transition={{ duration: 8, repeat: Infinity }}
              style={{ filter: 'blur(25px)' }}
            />

            {/* Enhanced animated particles background */}
            <motion.div
              className="absolute inset-0 opacity-50"
              animate={{
                background: [
                  'radial-gradient(circle at 15% 40%, rgba(217, 70, 239, 0.15) 0%, transparent 50%), radial-gradient(circle at 85% 60%, rgba(255, 107, 157, 0.15) 0%, transparent 50%)',
                  'radial-gradient(circle at 20% 50%, rgba(217, 70, 239, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255, 107, 157, 0.15) 0%, transparent 50%)',
                  'radial-gradient(circle at 15% 40%, rgba(217, 70, 239, 0.15) 0%, transparent 50%), radial-gradient(circle at 85% 60%, rgba(255, 107, 157, 0.15) 0%, transparent 50%)',
                ]
              }}
              transition={{ duration: 8, repeat: Infinity }}
            />

            <div className={`relative flex items-center justify-between px-6 transition-all duration-700 ${
              scrolled ? 'py-3' : 'py-6'
            }`}>
              {/* DOMINANT Logo Section - Vibrant & Eye-catching */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-3 cursor-hover flex-shrink-0"
                onClick={() => handleNavClick('home')}
              >
                {/* Ultra Premium Dominant Logo Mark */}
                <div className="relative group">
                  <motion.div
                    animate={{
                      boxShadow: [
                        '0 0 40px rgba(217, 70, 239, 0.6), 0 0 80px rgba(255, 107, 157, 0.4)',
                        '0 0 60px rgba(217, 70, 239, 0.8), 0 0 100px rgba(255, 107, 157, 0.6)',
                        '0 0 40px rgba(217, 70, 239, 0.6), 0 0 80px rgba(255, 107, 157, 0.4)',
                      ],
                    }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    className={`rounded-3xl bg-gradient-to-br from-[#D946EF] via-[#4A2A5C] to-[#FF6B9D] flex items-center justify-center relative overflow-hidden transition-all duration-700 ${
                      scrolled ? 'w-14 h-14' : 'w-16 h-16'
                    }`}
                  >
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="relative z-10"
                    >
                      <Sparkles className={scrolled ? 'w-7 h-7 text-white' : 'w-8 h-8 text-white'} />
                    </motion.div>
                    
                    {/* Pulsing background gradient */}
                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.5, 0.8, 0.5],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute inset-0 bg-gradient-to-br from-[#FF6B9D]/30 to-[#D946EF]/20 rounded-3xl"
                    />
                  </motion.div>
                </div>

                {/* DOMINANT Company Branding - Bold & Clear */}
                <div className={`flex flex-col leading-tight transition-all duration-700 ${
                  scrolled ? 'gap-0.5' : 'gap-0'
                }`}>
                  <motion.span
                    className={`font-black tracking-tighter text-transparent transition-all duration-700 ${
                      scrolled ? 'text-xl' : 'text-4xl'
                    }`}
                    style={{ 
                      backgroundImage: 'linear-gradient(90deg, #D946EF 0%, #4A2A5C 50%, #FF6B9D 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}
                  >
                    ThinknInk
                  </motion.span>
                  <span 
                    className={`font-black tracking-widest text-transparent transition-all duration-700 ${
                      scrolled ? 'text-[9px]' : 'text-xs'
                    }`}
                    style={{ 
                      backgroundImage: 'linear-gradient(90deg, #FF6B9D 0%, #D946EF 50%, #4A2A5C 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}
                  >
                    ✨ DIGITAL ✨
                  </span>
                </div>
              </motion.div>

              {/* Desktop Navigation - Enhanced Buttons */}
              <div className="hidden lg:flex items-center gap-1.5">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-6 py-2.5 rounded-xl transition-all duration-300 cursor-hover font-semibold text-sm group overflow-hidden ${
                      activeSection === item.id
                        ? 'text-white'
                        : 'text-gray-700 hover:text-[#4A2A5C]'
                    }`}
                  >
                    {activeSection === item.id && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 bg-gradient-to-r from-[#4A2A5C] via-[#7B4B9A] to-[#D946EF] rounded-xl"
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      />
                    )}
                    {activeSection !== item.id && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-[#4A2A5C]/10 to-[#D946EF]/10 rounded-xl opacity-0 group-hover:opacity-100"
                        transition={{ duration: 0.3 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </motion.button>
                ))}
              </div>

              {/* CTA Button - Premium Desktop */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavClick('contact')}
                className="hidden lg:flex items-center gap-3 px-8 py-2.5 bg-gradient-to-r from-[#4A2A5C] via-[#7B4B9A] to-[#D946EF] text-white rounded-xl font-bold text-sm shadow-xl cursor-hover hover:shadow-2xl transition-all duration-300 relative overflow-hidden group flex-shrink-0"
              >
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="relative z-10">Let's Talk</span>
                <motion.span
                  className="relative z-10 text-lg"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.button>

              {/* Mobile Menu Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-3 rounded-xl bg-gradient-to-br from-[#4A2A5C] to-[#7B4B9A] text-white cursor-hover shadow-lg hover:shadow-xl transition-all duration-300 flex-shrink-0"
              >
                <motion.div
                  animate={{ rotate: mobileMenuOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </motion.div>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Mobile Menu - Enhanced */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            className="lg:hidden mt-3 px-4"
          >
            <motion.div
              className="bg-white/92 backdrop-blur-3xl rounded-2xl border border-white/40 shadow-2xl overflow-hidden"
            >
              <div className="p-6 space-y-3">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-6 py-3.5 rounded-xl transition-all duration-300 cursor-hover font-semibold text-base ${
                      activeSection === item.id
                        ? 'bg-gradient-to-r from-[#4A2A5C] to-[#7B4B9A] text-white shadow-lg'
                        : 'text-gray-700 hover:bg-[#FFF5FF] hover:text-[#4A2A5C]'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                ))}
                
                {/* Mobile CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleNavClick('contact')}
                  className="w-full mt-4 py-3.5 bg-gradient-to-r from-[#4A2A5C] via-[#7B4B9A] to-[#D946EF] text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Let's Talk
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </motion.nav>

      {/* Floating Navigation Dots - Innovative Side Navigation */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden xl:block">
        <div className="flex flex-col gap-4">
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.3, x: -5 }}
              onClick={() => handleNavClick(item.id)}
              className="group relative cursor-hover"
            >
              {/* Dot */}
              <motion.div
                animate={{
                  scale: activeSection === item.id ? 1.4 : 1,
                  backgroundColor: activeSection === item.id ? '#D946EF' : '#4A2A5C40',
                }}
                className="w-3 h-3 rounded-full transition-all"
              />
              
              {/* Label on hover */}
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                whileHover={{ opacity: 1, x: 0 }}
                className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-white/95 backdrop-blur-lg rounded-lg shadow-lg border border-[#4A2A5C]/10 whitespace-nowrap pointer-events-none"
              >
                <span className="text-sm font-semibold text-[#4A2A5C]">{item.label}</span>
              </motion.div>

              {/* Active indicator ring */}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeDot"
                  className="absolute inset-0 -m-1.5 rounded-full border-2 border-[#D946EF]"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </>
  );
}
