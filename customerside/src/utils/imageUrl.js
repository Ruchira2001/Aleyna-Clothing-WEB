/**
 * Resolves product / category / asset image URLs dynamically.
 * Works seamlessly in development (Vite port 5173/5174) and production (same domain).
 */
export const getImageUrl = (img) => {
  if (!img || typeof img !== 'string') return img || '';
  if (img.startsWith('http://') || img.startsWith('https://') || img.startsWith('data:')) {
    return img;
  }
  const cleanPath = img.startsWith('/') ? img : `/${img}`;
  if (cleanPath.startsWith('/uploads')) {
    if (typeof window !== 'undefined') {
      if (window.location.port === '5173' || window.location.port === '5174') {
        return `http://localhost:5000${cleanPath}`;
      }
      return `${window.location.origin}${cleanPath}`;
    }
    return cleanPath;
  }
  return img;
};

export default getImageUrl;

