import { motion } from 'framer-motion';
import { cn } from '../../lib';

const iconVariants = {
  initial: { scale: 0, rotate: -180 },
  animate: (i) => ({
    scale: 1,
    rotate: 0,
    transition: {
      type: 'spring',
      stiffness: 200,
      damping: 15,
      delay: 0.1 + i * 0.1,
    },
  }),
  hover: {
    scale: 1.2,
    rotate: 15,
    transition: { type: 'spring', stiffness: 400 },
  },
};

const containerVariants = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const textVariants = {
  initial: { opacity: 0, y: 20 },
  animate: (delay) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay,
      ease: 'easeOut',
    },
  }),
};

const floatAnimation = {
  animate: {
    y: [0, -8, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

const pulseAnimation = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [0.6, 1, 0.6],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

const Banner = ({ config, className }) => {
  const {
    title,
    subtitle,
    tagline,
    icons,
    gradient,
    blurColor,
    baseColor,
    accentColor,
    borderColor,
    glowColor,
  } = config;

  return (
    <motion.div
      variants={containerVariants}
      initial='initial'
      animate='animate'
      className={cn(
        'relative w-full max-w-4xl mx-auto overflow-hidden rounded-2xl',
        'shadow-2xl',
        glowColor,
        className,
      )}
    >
      {/* Base background */}
      <div className={cn('absolute inset-0', baseColor)} />

      {/* Gradient overlay */}
      <div
        className={cn(
          'absolute inset-0 bg-gradient-to-br',
          gradient,
          'opacity-90',
        )}
      />

      {/* Animated blur effects */}
      <motion.div
        variants={pulseAnimation}
        animate='animate'
        className={cn(
          'absolute -top-20 -left-20 w-64 h-64 rounded-full blur-3xl',
          blurColor,
        )}
      />
      <motion.div
        variants={pulseAnimation}
        animate='animate'
        style={{ animationDelay: '1.5s' }}
        className={cn(
          'absolute -bottom-20 -right-20 w-80 h-80 rounded-full blur-3xl',
          blurColor,
          'opacity-50',
        )}
      />
      <motion.div
        variants={pulseAnimation}
        animate='animate'
        style={{ animationDelay: '0.75s' }}
        className={cn(
          'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl',
          blurColor,
          'opacity-30',
        )}
      />

      {/* Content */}
      <div className='relative z-10 p-8 md:p-12'>
        {/* Black Friday Header */}
        <motion.div
          variants={textVariants}
          initial='initial'
          animate='animate'
          custom={0}
          className='flex justify-center gap-3 mb-6'
        >
          <span
            className='font-display text-4xl md:text-5xl lg:text-6xl font-black tracking-widest text-white drop-shadow-lg'
            style={{ fontFamily: 'var(--font-display)' }}
          >
            BLACK
          </span>
          <span
            className={cn(
              'font-display text-4xl md:text-5xl lg:text-6xl font-black tracking-widest',
              'bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500',
              'bg-clip-text text-transparent drop-shadow-lg',
            )}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            FRIDAY
          </span>
        </motion.div>

        {/* Animated Icons Row */}
        <motion.div
          variants={floatAnimation}
          animate='animate'
          className='flex justify-center items-center gap-4 md:gap-8 mb-8'
        >
          {icons.map((Icon, index) => (
            <motion.div
              key={index}
              variants={iconVariants}
              initial='initial'
              animate='animate'
              whileHover='hover'
              custom={index}
              className={cn(
                'p-3 md:p-4 rounded-xl bg-black/30 backdrop-blur-sm',
                'border',
                borderColor,
                'cursor-pointer',
              )}
            >
              <Icon className={cn('w-8 h-8 md:w-10 md:h-10', accentColor)} />
            </motion.div>
          ))}
        </motion.div>

        {/* Title */}
        <motion.h2
          variants={textVariants}
          initial='initial'
          animate='animate'
          custom={0.3}
          className={cn(
            'text-center text-2xl md:text-3xl lg:text-4xl font-extrabold uppercase tracking-wider mb-3',
            accentColor,
            'drop-shadow-md',
          )}
        >
          {title}
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          variants={textVariants}
          initial='initial'
          animate='animate'
          custom={0.4}
          className='text-center text-white/90 text-lg md:text-xl font-medium mb-2'
        >
          {subtitle}
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={textVariants}
          initial='initial'
          animate='animate'
          custom={0.5}
          className={cn(
            'text-center text-sm md:text-base font-semibold',
            accentColor,
            'opacity-80',
          )}
        >
          {tagline}
        </motion.p>
      </div>

      {/* Decorative border */}
      <div
        className={cn(
          'absolute inset-0 rounded-2xl border-2 pointer-events-none',
          borderColor,
        )}
      />

      {/* Corner decorations */}
      <div
        className={cn(
          'absolute top-0 left-0 w-20 h-20',
          'border-t-4 border-l-4 rounded-tl-2xl',
          borderColor,
        )}
      />
      <div
        className={cn(
          'absolute top-0 right-0 w-20 h-20',
          'border-t-4 border-r-4 rounded-tr-2xl',
          borderColor,
        )}
      />
      <div
        className={cn(
          'absolute bottom-0 left-0 w-20 h-20',
          'border-b-4 border-l-4 rounded-bl-2xl',
          borderColor,
        )}
      />
      <div
        className={cn(
          'absolute bottom-0 right-0 w-20 h-20',
          'border-b-4 border-r-4 rounded-br-2xl',
          borderColor,
        )}
      />
    </motion.div>
  );
};

export default Banner;
