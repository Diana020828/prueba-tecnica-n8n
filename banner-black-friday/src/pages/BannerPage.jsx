import { useParams } from 'react-router-dom'
import { BannerContainer } from '../components'

const BannerPage = () => {
  const { userId } = useParams()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 gap-8">
      <header className="text-center">
        <h1
          className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 mb-2"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          🔥 Black Friday Banner Demo
        </h1>
        {userId && (
          <p className="text-white/60 text-sm">
            Personalizado para usuario:{' '}
            <span className="text-amber-400 font-semibold">{userId}</span>
          </p>
        )}
      </header>

      <BannerContainer userId={userId} />

      <footer className="text-white/50 text-sm text-center">
        <p>
          Prueba con diferentes rutas:{' '}
          <code className="text-amber-400 bg-black/30 px-2 py-1 rounded">
            /1
          </code>
          ,{' '}
          <code className="text-amber-400 bg-black/30 px-2 py-1 rounded">
            /5
          </code>
          ,{' '}
          <code className="text-amber-400 bg-black/30 px-2 py-1 rounded">
            /10
          </code>
        </p>
      </footer>
    </div>
  )
}

export default BannerPage
