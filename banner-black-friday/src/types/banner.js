/**
 * @typedef {Object} BannerResponse
 * @property {string} message - La categoría del banner devuelta por el API
 */

/**
 * @typedef {Object} BannerConfig
 * @property {string} title - Título principal del banner
 * @property {string} subtitle - Subtítulo descriptivo
 * @property {string} tagline - Línea adicional de texto
 * @property {import('react').ComponentType[]} icons - Array de componentes de iconos
 * @property {string} gradient - Gradiente de fondo
 * @property {string} blurColor - Color para el efecto de blur
 * @property {string} baseColor - Color base de fondo
 * @property {string} accentColor - Color de acento
 */

export const BannerCategories = {
  ACCESORIOS_PC: 'Accesorios PC',
  NUEVA_COLECCION_INVIERNO: 'Nueva Colección Invierno',
  OFERTAS_HOGAR: 'Ofertas para el Hogar',
  EQUIPAMIENTO_DEPORTIVO: 'Equipamiento Deportivo',
  BESTSELLERS: 'Bestsellers del Mes',
  JUGUETES_DESCUENTO: 'Juguetes en Descuento',
  DESPENSA: 'Despensa Completa',
  BELLEZA: 'Productos de Belleza',
  AUTO: 'Accesorios para tu Auto',
  MASCOTAS: 'Todo para tu Mascota',
  TOP_VENTAS: 'Top Ventas General',
};
