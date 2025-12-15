export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5678',
  bannerEndpoint:
    import.meta.env.VITE_BANNER_ENDPOINT || '/webhook-test/banner',
};

export const getApiUrl = () => `${env.apiBaseUrl}${env.bannerEndpoint}`;
