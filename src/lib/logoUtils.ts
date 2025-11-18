import { SiteImageService } from './firebaseService';

// Firebase Storage'dan logo URL'ini almak için utility fonksiyonu
export const getLogoUrl = (): string => {
  // Firebase Storage'daki logo dosyasının URL'i
  // Path: logos/1755527290926/logo.jpeg
  const encodedPath = encodeURIComponent('logos/1755527290926/logo.jpeg');
  return `https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/${encodedPath}?alt=media`;
};

// Dinamik logo URL'ini almak için yeni fonksiyon
export const getDynamicLogoUrl = async (): Promise<string> => {
  try {
    const activeLogo = await SiteImageService.getActiveLogo();
    if (activeLogo) {
      return activeLogo.url;
    }
    // Fallback to static logo if no dynamic logo found
    return getLogoUrl();
  } catch (error) {
    console.error('Error getting dynamic logo:', error);
    // Fallback to static logo on error
    return getLogoUrl();
  }
};

// Alternatif olarak, eğer logo farklı bir path'te ise
export const getAlternativeLogoUrl = (): string => {
  // Diğer olası path'ler
  const possiblePaths = [
    'logos/logo.jpeg',
    'images/logo.jpeg',
    'assets/logo.jpeg',
    'logo.jpeg'
  ];
  
  // İlk path'i döndür (gerekirse diğerlerini de deneyebiliriz)
  const encodedPath = encodeURIComponent(possiblePaths[0]);
  return `https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/${encodedPath}?alt=media`;
};
