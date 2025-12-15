import { motion } from 'framer-motion'
import { cn } from '../../lib'

const shimmer = {
  animate: {
    backgroundPosition: ['200% 0', '-200% 0'],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'linear',
    },
  },
}

const BannerSkeleton = ({ className }) => {
  return (
    <div
      className={cn(
        'relative w-full max-w-4xl mx-auto overflow-hidden rounded-2xl',
        'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900',
        'shadow-2xl',
        className
      )}
    >
      <div className="p-8 md:p-12">
        {/* Header skeleton */}
        <div className="flex justify-center gap-3 mb-6">
          <motion.div
            variants={shimmer}
            animate="animate"
            className={cn(
              'h-12 w-32 rounded-lg',
              'bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700',
              'bg-[length:400%_100%]'
            )}
          />
          <motion.div
            variants={shimmer}
            animate="animate"
            className={cn(
              'h-12 w-36 rounded-lg',
              'bg-gradient-to-r from-amber-900/30 via-orange-800/30 to-amber-900/30',
              'bg-[length:400%_100%]'
            )}
          />
        </div>

        {/* Icons skeleton */}
        <div className="flex justify-center items-center gap-4 md:gap-8 mb-8">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              variants={shimmer}
              animate="animate"
              className={cn(
                'w-14 h-14 md:w-16 md:h-16 rounded-xl',
                'bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700',
                'bg-[length:400%_100%]'
              )}
            />
          ))}
        </div>

        {/* Title skeleton */}
        <div className="flex justify-center mb-4">
          <motion.div
            variants={shimmer}
            animate="animate"
            className={cn(
              'h-8 w-64 rounded-lg',
              'bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700',
              'bg-[length:400%_100%]'
            )}
          />
        </div>

        {/* Subtitle skeleton */}
        <div className="flex justify-center mb-2">
          <motion.div
            variants={shimmer}
            animate="animate"
            className={cn(
              'h-6 w-80 rounded-lg',
              'bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700',
              'bg-[length:400%_100%]'
            )}
          />
        </div>

        {/* Tagline skeleton */}
        <div className="flex justify-center">
          <motion.div
            variants={shimmer}
            animate="animate"
            className={cn(
              'h-5 w-48 rounded-lg',
              'bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700',
              'bg-[length:400%_100%]'
            )}
          />
        </div>
      </div>
    </div>
  )
}

export default BannerSkeleton
