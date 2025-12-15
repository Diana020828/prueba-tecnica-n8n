import { motion } from 'framer-motion'
import { MdError, MdRefresh } from 'react-icons/md'
import { cn } from '../../lib'

const BannerError = ({ error, onRetry, className }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        'relative w-full max-w-4xl mx-auto overflow-hidden rounded-2xl',
        'bg-gradient-to-br from-red-950 via-rose-950 to-red-950',
        'shadow-2xl shadow-red-500/20',
        'border border-red-500/30',
        className
      )}
    >
      <div className="p-8 md:p-12 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
          className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-red-500/20"
        >
          <MdError className="w-10 h-10 text-red-400" />
        </motion.div>

        <h3 className="text-xl font-bold text-white mb-2">
          Error al cargar el banner
        </h3>

        <p className="text-red-200/70 mb-6 text-sm">
          {error?.message || 'Ocurrió un error inesperado'}
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRetry}
          className={cn(
            'inline-flex items-center gap-2 px-6 py-3 rounded-full',
            'bg-gradient-to-r from-red-600 to-rose-600',
            'text-white font-semibold',
            'hover:from-red-500 hover:to-rose-500',
            'transition-all duration-200',
            'shadow-lg shadow-red-500/30'
          )}
        >
          <MdRefresh className="w-5 h-5" />
          Reintentar
        </motion.button>
      </div>
    </motion.div>
  )
}

export default BannerError
