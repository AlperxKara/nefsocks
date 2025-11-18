import { ref, listAll, getDownloadURL } from 'firebase/storage';
import { storage } from './firebase';

// Interface for SVG file info
export interface SVGFileInfo {
  name: string;
  url: string;
  size: number;
  lastModified: Date;
}

// Function to get all SVG models from Firebase Storage
export const getAllSVGModels = async (): Promise<SVGFileInfo[]> => {
  try {
    // Try different possible paths
    const possiblePaths = [
      'svg-icons/models',
      'models',
      'svg-icons',
      'images',
      'products'
    ];
    
    for (const path of possiblePaths) {
      try {
        console.log(`Trying path: ${path}`);
        const svgModelsRef = ref(storage, path);
        const result = await listAll(svgModelsRef);
        
        console.log(`Found ${result.items.length} items in ${path}`);
        
        if (result.items.length > 0) {
          console.log(`Processing ${result.items.length} files from ${path}`);
          const svgFiles: SVGFileInfo[] = [];
          
          for (const itemRef of result.items) {
            try {
              console.log(`Processing file: ${itemRef.name}`);
              const url = await getDownloadURL(itemRef);
              console.log(`Got URL for ${itemRef.name}: ${url}`);
              
              svgFiles.push({
                name: itemRef.name,
                url: url,
                size: 0, // Skip metadata for now
                lastModified: new Date()
              });
            } catch (error) {
              console.error(`Error getting info for ${itemRef.name}:`, error);
            }
          }
          
          console.log(`Successfully processed ${svgFiles.length} files`);
          // Sort by name
          return svgFiles.sort((a, b) => a.name.localeCompare(b.name));
        }
      } catch (error) {
        console.error(`Error with path ${path}:`, error);
        continue;
      }
    }
    
    console.log('No SVG files found in any path, using fallback URLs');
    // Fallback to hardcoded SVG URLs
    return getFallbackSVGModels();
  } catch (error) {
    console.error('Error listing SVG models:', error);
    return getFallbackSVGModels();
  }
};

// Fallback SVG models when Firebase Storage is not accessible
const getFallbackSVGModels = (): SVGFileInfo[] => {
  const baseUrl = 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2F';
  const suffix = '?alt=media';
  
  const fallbackModels = [
    'Euro%20Foldover%3B-01.svg',
    'Euro%20Foldover%3B-01%20(1).svg',
    'Euro%20Foldover%3B-02.svg',
    'Knehigh-01.svg',
    'Knehigh-02.svg',
    'Knehigh-02%20(1).svg',
    'Knehigh-03.svg',
    'Quarter%3B-01.svg',
    'Quarter%3B-02.svg',
    'Quarter%20%3B-02%20(2).svg'
  ];
  
  return fallbackModels.map((model, index) => ({
    name: decodeURIComponent(model),
    url: `${baseUrl}${model}${suffix}`,
    size: 0,
    lastModified: new Date()
  }));
};

// Function to convert SVG file to product
export const convertSVGToProduct = (svgFile: SVGFileInfo, index: number) => {
  // Extract category from filename
  let category = 'crew'; // default
  let productName = 'Spor Çorap';
  
  if (svgFile.name.toLowerCase().includes('euro')) {
    category = 'euro-fold-over';
    productName = 'Euro Fold-Over Çorap';
  } else if (svgFile.name.toLowerCase().includes('knehigh')) {
    category = 'knee-high';
    productName = 'Knee-High Çorap';
  } else if (svgFile.name.toLowerCase().includes('quarter')) {
    category = 'quarter';
    productName = 'Quarter Çorap';
  }
  
  // Generate unique product name with variant
  const variant = svgFile.name.match(/\((\d+)\)/)?.[1] || 
                  svgFile.name.match(/-(\d+)\.svg/)?.[1] || 
                  (index + 1).toString();
  
  const finalProductName = `${productName} ${variant}`;
  
  return {
    id: `svg-${index}`,
    name: finalProductName,
    description: `${productName} - ${svgFile.name.replace('.svg', '')} modeli. Yüksek kaliteli spor çorap.`,
    imageUrl: svgFile.url,
    category: category,
    colors: ['Beyaz', 'Siyah', 'Gri', 'Lacivert'],
    materials: ['%70 Pamuk', '%25 Polyester', '%5 Elastan'],
    features: ['Nefes Alabilir', 'Ter Emici', 'Dayanıklı', 'Konforlu']
  };
};
