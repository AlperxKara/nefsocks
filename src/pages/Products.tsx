import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import { ProductService } from '../lib/firebaseService';
import { checkAndSeedFirebase } from '../lib/seedData';
import { getAllSVGModels, convertSVGToProduct } from '../lib/storageService';
import { getSVGModelUrl } from '../lib/firebaseStorageUtils';

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);


  // Mock data - In real app, this would come from Firebase
  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'Crew Spor Çorap',
      description: 'Klasik crew uzunluğunda, sporcular için tasarlanmış yüksek performanslı çorap.',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FQuarter%3B-01.svg?alt=media',
      category: 'crew',
      colors: ['Beyaz', 'Siyah', 'Gri'],
      materials: ['%70 Pamuk', '%25 Polyester', '%5 Elastan'],
      features: ['Ter Emici', 'Yastıklı Taban', 'Nefes Alabilir']
    },
    {
      id: '2',
      name: 'Calf Sleeve Çorap',
      description: 'Baldır koruması sağlayan, kompresyon özellikli calf sleeve çorap.',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FKnehigh-01.svg?alt=media',
      category: 'calf-sleeve',
      colors: ['Siyah', 'Beyaz', 'Mavi'],
      materials: ['%80 Polyester', '%15 Elastan', '%5 Nylon'],
      features: ['Kompresyon', 'Kas Desteği', 'Hızlı Kuruma']
    },
    {
      id: '3',
      name: 'Euro Fold-Over Çorap',
      description: 'Avrupa tarzı katlanabilir özellikli, şık ve konforlu çorap.',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FEuro%20Foldover%3B-01.svg?alt=media',
      category: 'euro-fold-over',
      colors: ['Siyah', 'Lacivert', 'Gri'],
      materials: ['%85 Pamuk', '%13 Polyamid', '%2 Elastan'],
      features: ['Katlanabilir', 'Şık Tasarım', 'Günlük Kullanım']
    },
    {
      id: '4',
      name: 'Ankle Spor Çorap',
      description: 'Ayak bileği seviyesinde, hafif ve rahat ankle çorap.',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FQuarter%3B-02.svg?alt=media',
      category: 'ankle',
      colors: ['Beyaz', 'Siyah', 'Gri'],
      materials: ['%75 Pamuk', '%23 Polyamid', '%2 Elastan'],
      features: ['Hafif', 'Rahat', 'Hızlı Kuruma']
    },
    {
      id: '5',
      name: 'Quarter Çorap',
      description: 'Çeyrek uzunlukta, spor ve günlük kullanım için ideal çorap.',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FQuarter%3B-01.svg?alt=media',
      category: 'quarter',
      colors: ['Beyaz', 'Siyah', 'Lacivert'],
      materials: ['%80 Pamuk', '%18 Polyamid', '%2 Elastan'],
      features: ['Çok Amaçlı', 'Konforlu', 'Dayanıklı']
    },
    {
      id: '6',
      name: 'Knee-High Çorap',
      description: 'Diz seviyesinde uzun, maksimum koruma sağlayan knee-high çorap.',
      imageUrl: 'https://firebasestorage.googleapis.com/v0/b/socks-b72e8.firebasestorage.app/o/svg-icons%2Fmodels%2FKnehigh-02.svg?alt=media',
      category: 'knee-high',
      colors: ['Siyah', 'Beyaz', 'Gri'],
      materials: ['%70 Pamuk', '%25 Polyester', '%5 Elastan'],
      features: ['Maksimum Koruma', 'Uzun Ömürlü', 'Spor Odaklı']
    }
  ];

  // Dynamic categories based on loaded products
  const [categories, setCategories] = useState([
    { id: 'all', name: 'Tümü' },
    { id: 'crew', name: 'Crew' },
    { id: 'calf-sleeve', name: 'Calf Sleeve' },
    { id: 'euro-fold-over', name: 'Euro Fold-Over' },
    { id: 'ankle', name: 'Ankle' },
    { id: 'quarter', name: 'Quarter' },
    { id: 'knee-high', name: 'Knee-High' }
  ]);

  // Update categories when products change
  useEffect(() => {
    if (products.length > 0) {
      const uniqueCategories = Array.from(new Set(products.map(p => p.category)));
      const dynamicCategories = [
        { id: 'all', name: 'Tümü' },
        ...uniqueCategories.map(cat => {
          const categoryNames: { [key: string]: string } = {
            'crew': 'Crew',
            'calf-sleeve': 'Calf Sleeve',
            'euro-fold-over': 'Euro Fold-Over',
            'ankle': 'Ankle',
            'quarter': 'Quarter',
            'knee-high': 'Knee-High'
          };
          return { id: cat, name: categoryNames[cat] || cat };
        })
      ];
      setCategories(dynamicCategories);
    }
  }, [products]);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        // First try to load from Firebase Storage (all SVG models)
        const svgModels = await getAllSVGModels();
        
        if (svgModels.length > 0) {
          // Convert SVG models to products
          const svgProducts = svgModels.map((svgModel, index) => 
            convertSVGToProduct(svgModel, index)
          );
          setProducts(svgProducts);
          console.log(`Loaded ${svgProducts.length} products from Firebase Storage`);
        } else {
          // Fallback: Check and seed Firebase if needed
          await checkAndSeedFirebase();
          
          // Load products from Firestore
          const productsData = await ProductService.getAllProducts();
          setProducts(productsData);
        }
      } catch (error) {
        console.error('Error loading products:', error);
        // Final fallback to mock data
        setProducts(mockProducts);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-black mb-6">
              Çorap Koleksiyonumuz
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {products.length > 0 ? (
                <>
                  <strong>{products.length} farklı çorap modeli</strong> ile her ihtiyaca uygun, 
                  kaliteli ve konforlu çorap modellerimizi keşfedin. 
                  Farklı kategorilerde geniş seçenek yelpazesi.
                </>
              ) : (
                <>
                  Her ihtiyaca uygun, kaliteli ve konforlu çorap modellerimizi keşfedin.
                  Farklı kategorilerde geniş seçenek yelpazesi.
                </>
              )}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                Bu kategoride henüz ürün bulunmamaktadır.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Products;