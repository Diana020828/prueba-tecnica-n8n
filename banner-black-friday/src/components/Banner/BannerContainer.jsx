import { useBanner } from '../../hooks'
import { getBannerConfig } from '../../config'
import Banner from './Banner'
import BannerSkeleton from './BannerSkeleton'
import BannerError from './BannerError'

/**
 * Contenedor del Banner que maneja el fetching y estados
 * @param {Object} props
 * @param {string | undefined} props.userId - ID del usuario para personalización
 * @param {string} props.className - Clases adicionales
 */
const BannerContainer = ({ userId, className }) => {
  const { data, isLoading, isError, error, refetch } = useBanner(userId)

  if (isLoading) {
    return <BannerSkeleton className={className} />
  }

  if (isError) {
    return <BannerError error={error} onRetry={refetch} className={className} />
  }

  const bannerConfig = getBannerConfig(data?.message)

  return <Banner config={bannerConfig} className={className} />
}

export default BannerContainer
