// Firebase Storage utility functions for getting proper URLs

// Direct URLs for SVG models from Firebase Storage
export const SVG_MODEL_URLS = {
  'Euro Foldover;-01.svg': 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FEuro%20Foldover%3B-01.svg?alt=media',
  'Euro Foldover;-01 (1).svg': 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FEuro%20Foldover%3B-01%20(1).svg?alt=media',
  'Euro Foldover;-02.svg': 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FEuro%20Foldover%3B-02.svg?alt=media',
  'Knehigh-01.svg': 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FKnehigh-01.svg?alt=media',
  'Knehigh-02.svg': 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FKnehigh-02.svg?alt=media',
  'Knehigh-02 (1).svg': 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FKnehigh-02%20(1).svg?alt=media',
  'Knehigh-03.svg': 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FKnehigh-03.svg?alt=media',
  'Quarter;-01.svg': 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FQuarter%3B-01.svg?alt=media',
  'Quarter;-02.svg': 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FQuarter%3B-02.svg?alt=media',
  'Quarter ;-02 (2).svg': 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FQuarter%20%3B-02%20(2).svg?alt=media'
};

// Function to get SVG model URL by name
export const getSVGModelUrl = (modelName: string): string => {
  return SVG_MODEL_URLS[modelName as keyof typeof SVG_MODEL_URLS] || '';
};

// Function to get all available SVG model names
export const getAvailableSVGModels = (): string[] => {
  return Object.keys(SVG_MODEL_URLS);
};

// Function to get SVG model URL with fallback
export const getSVGModelUrlWithFallback = (modelName: string, fallbackUrl?: string): string => {
  const url = getSVGModelUrl(modelName);
  if (url) return url;
  
  // If no direct URL found, try to construct it
  if (fallbackUrl) return fallbackUrl;
  
  // Fallback to a default image
  return 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg';
};
