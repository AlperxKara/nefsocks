import { ProductService } from './firebaseService';
import { Product } from '../types';
import { getSVGModelUrl } from './firebaseStorageUtils';

// Initial product data to seed Firebase
export const seedProducts: Omit<Product, 'id'>[] = [
  {
    name: 'Crew Spor Çorap',
    description: 'Klasik crew uzunluğunda, sporcular için tasarlanmış yüksek performanslı çorap.',
    imageUrl: getSVGModelUrl('Quarter;-01.svg'),
    category: 'crew',
    colors: ['Beyaz', 'Siyah', 'Gri'],
    materials: ['%70 Pamuk', '%25 Polyester', '%5 Elastan'],
    features: ['Ter Emici', 'Yastıklı Taban', 'Nefes Alabilir']
  },
  {
    name: 'Calf Sleeve Çorap',
    description: 'Baldır koruması sağlayan, kompresyon özellikli calf sleeve çorap.',
    imageUrl: getSVGModelUrl('Knehigh-01.svg'),
    category: 'calf-sleeve',
    colors: ['Siyah', 'Beyaz', 'Mavi'],
    materials: ['%80 Polyester', '%15 Elastan', '%5 Nylon'],
    features: ['Kompresyon', 'Kas Desteği', 'Hızlı Kuruma']
  },
  {
    name: 'Euro Fold-Over Çorap',
    description: 'Avrupa tarzı katlanabilir özellikli, şık ve konforlu çorap.',
    imageUrl: getSVGModelUrl('Euro Foldover;-01.svg'),
    category: 'euro-fold-over',
    colors: ['Siyah', 'Lacivert', 'Gri'],
    materials: ['%85 Pamuk', '%13 Polyamid', '%2 Elastan'],
    features: ['Katlanabilir', 'Şık Tasarım', 'Günlük Kullanım']
  },
  {
    name: 'Ankle Spor Çorap',
    description: 'Ayak bileği seviyesinde, hafif ve rahat ankle çorap.',
    imageUrl: getSVGModelUrl('Quarter;-02.svg'),
    category: 'ankle',
    colors: ['Beyaz', 'Siyah', 'Gri'],
    materials: ['%75 Pamuk', '%23 Polyamid', '%2 Elastan'],
    features: ['Hafif', 'Rahat', 'Hızlı Kuruma']
  },
  {
    name: 'Quarter Çorap',
    description: 'Çeyrek uzunlukta, spor ve günlük kullanım için ideal çorap.',
    imageUrl: getSVGModelUrl('Quarter;-01.svg'),
    category: 'quarter',
    colors: ['Beyaz', 'Siyah', 'Lacivert'],
    materials: ['%80 Pamuk', '%18 Polyamid', '%2 Elastan'],
    features: ['Çok Amaçlı', 'Konforlu', 'Dayanıklı']
  },
  {
    name: 'Knee-High Çorap',
    description: 'Diz seviyesinde uzun, maksimum koruma sağlayan knee-high çorap.',
    imageUrl: getSVGModelUrl('Knehigh-02.svg'),
    category: 'knee-high',
    colors: ['Siyah', 'Beyaz', 'Gri'],
    materials: ['%70 Pamuk', '%25 Polyester', '%5 Elastan'],
    features: ['Maksimum Koruma', 'Uzun Ömürlü', 'Spor Odaklı']
  }
];

// Function to seed Firebase with initial data
export const seedFirebase = async () => {
  try {
    console.log('Starting to seed Firebase with initial data...');
    
    for (const product of seedProducts) {
      await ProductService.addProduct(product);
      console.log(`Added product: ${product.name}`);
    }
    
    console.log('Firebase seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding Firebase:', error);
    throw error;
  }
};

// Function to check if Firebase needs seeding
export const checkAndSeedFirebase = async () => {
  try {
    const existingProducts = await ProductService.getAllProducts();
    
    if (existingProducts.length === 0) {
      console.log('No products found in Firebase. Starting seeding process...');
      await seedFirebase();
    } else {
      console.log(`Found ${existingProducts.length} existing products in Firebase.`);
    }
  } catch (error) {
    console.error('Error checking Firebase data:', error);
  }
};
