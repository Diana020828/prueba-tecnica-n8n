import { getApiUrl } from '../config'

/**
 * Obtiene los datos del banner desde el API
 * @param {string | undefined} userId - ID del usuario (opcional)
 * @returns {Promise<{message: string}>}
 */
export const fetchBannerData = async (userId) => {
  const baseUrl = getApiUrl();
  const url = userId ? `${baseUrl}?user_id=${encodeURIComponent(userId)}` : baseUrl;

  console.log('[BannerService] Fetching:', url);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Error fetching banner: ${response.status}`);
  }

  const data = await response.json();

  console.log('[BannerService] Response:', data);

  // El API devuelve { message: "Categoría" }
  return data;
};
