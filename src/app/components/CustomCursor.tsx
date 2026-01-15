import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [smoothX, setSmoothX] = useState(0);
  const [smoothY, setSmoothY] = useState(0);

  useEffect(() => {
    let animationFrameId: number;
    
    const smoothMousePosition = () => {
      setSmoothX(prev => prev + (mousePosition.x - prev) * 0.25);
      setSmoothY(prev => prev + (mousePosition.y - prev) * 0.25);
      animationFrameId = requestAnimationFrame(smoothMousePosition);
    };
    
    animationFrameId = requestAnimationFrame(smoothMousePosition);
    
    return () => cancelAnimationFrame(animationFrameId);
  }, [mousePosition]);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.classList.contains('cursor-hover') ||
        target.closest('button') ||
        target.closest('a') ||
        target.closest('.cursor-hover')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Minimal elegant main cursor dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          left: smoothX,
          top: smoothY,
        }}
      >
        <motion.div
          className="relative -translate-x-1/2 -translate-y-1/2"
        >
          {/* Soft glow background - minimal */}
          <motion.div
            animate={{
              scale: isHovering ? [0.6, 0.8, 0.6] : [0.5, 0.7, 0.5],
              opacity: isHovering ? [0.4, 0.6, 0.4] : [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 w-6 h-6 -left-3 -top-3 bg-gradient-to-br from-[#D946EF]/40 to-[#FF6B9D]/20 rounded-full blur-lg"
          />

          {/* Core cursor - small and elegant */}
          <motion.div
            animate={{
              scale: isHovering ? 1.3 : 1,
            }}
            transition={{ duration: 0.2 }}
            className="relative w-2.5 h-2.5 bg-gradient-to-br from-[#D946EF] to-[#4A2A5C] rounded-full shadow-lg border border-white/80"
          />

          {/* Subtle accent ring - very minimal */}
          <motion.div
            animate={{
              scale: isHovering ? 1.8 : 1.5,
              opacity: isHovering ? 0.6 : 0.4,
            }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 -m-1.5 w-5 h-5 rounded-full border border-[#D946EF]/50"
          />
        </motion.div>
      </motion.div>

      {/* Subtle outer ring - minimal and non-intrusive */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          left: smoothX,
          top: smoothY,
        }}
      >
        <motion.div
          animate={{
            scale: isHovering ? 1.3 : 1,
            opacity: isHovering ? 0.5 : 0.3,
          }}
          transition={{ duration: 0.2 }}
          className="relative -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="w-8 h-8 rounded-full border border-[#D946EF]/30"
            style={{
              borderStyle: 'dashed',
            }}
          />
        </motion.div>
      </motion.div>
    </>
  );
}
