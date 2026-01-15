import { motion } from 'motion/react';
import { Pen, Sparkles } from 'lucide-react';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
  animated?: boolean;
}

export function Logo({ size = 'medium', showText = true, animated = true }: LogoProps) {
  const sizes = {
    small: { icon: 'w-8 h-8', text: 'text-base', container: 'gap-2' },
    medium: { icon: 'w-12 h-12', text: 'text-xl', container: 'gap-3' },
    large: { icon: 'w-16 h-16', text: 'text-3xl', container: 'gap-4' },
  };

  const currentSize = sizes[size];

  return (
    <div className={`flex items-center ${currentSize.container}`}>
      {/* Logo Icon */}
      <motion.div
        animate={
          animated
            ? {
                boxShadow: [
                  '0 0 20px rgba(74, 42, 92, 0.3)',
                  '0 0 40px rgba(217, 70, 239, 0.5)',
                  '0 0 20px rgba(74, 42, 92, 0.3)',
                ],
              }
            : {}
        }
        transition={{ duration: 3, repeat: Infinity }}
        className={`relative ${currentSize.icon} rounded-xl bg-gradient-to-br from-[#4A2A5C] via-[#7B4B9A] to-[#D946EF] flex items-center justify-center overflow-hidden`}
      >
        {/* Rotating shimmer */}
        <motion.div
          animate={animated ? { rotate: 360 } : {}}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent"
        />
        
        {/* Ink pen icon */}
        <div className="relative z-10 flex items-center justify-center">
          <Pen className={`${size === 'small' ? 'w-4 h-4' : size === 'medium' ? 'w-6 h-6' : 'w-8 h-8'} text-white absolute`} />
          <Sparkles className={`${size === 'small' ? 'w-3 h-3' : size === 'medium' ? 'w-4 h-4' : 'w-5 h-5'} text-[#FFB800] absolute top-0 right-0`} />
        </div>

        {/* Corner accent */}
        <div className="absolute bottom-0 right-0 w-3 h-3 bg-gradient-to-tl from-white/30 to-transparent" />
      </motion.div>

      {/* Logo Text */}
      {showText && (
        <div className="flex flex-col">
          <motion.span
            className={`${currentSize.text} font-bold bg-gradient-to-r from-[#4A2A5C] via-[#7B4B9A] to-[#D946EF] bg-clip-text text-transparent leading-tight`}
            animate={
              animated
                ? {
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }
                : {}
            }
            transition={{ duration: 5, repeat: Infinity }}
            style={{ backgroundSize: '200% 200%' }}
          >
            ThinknInk Digital
          </motion.span>
          <span className={`${size === 'small' ? 'text-[10px]' : size === 'medium' ? 'text-xs' : 'text-sm'} text-gray-500 leading-tight`}>
            Inking Your Thoughts
          </span>
        </div>
      )}
    </div>
  );
}
