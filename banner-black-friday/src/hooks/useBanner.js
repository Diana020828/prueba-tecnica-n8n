import { useQuery } from '@tanstack/react-query'
import { fetchBannerData } from '../services'

export const useBanner = (userId) => {
  return useQuery({
    queryKey: ['banner', userId],
    queryFn: () => fetchBannerData(userId),
    staleTime: 1000 * 60 * 5, // 5 minutos
    gcTime: 1000 * 60 * 10, // 10 minutos
    retry: 2,
    refetchOnWindowFocus: false,
  })
}
