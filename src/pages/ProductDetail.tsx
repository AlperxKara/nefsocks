import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Share2, Check } from 'lucide-react';
import { Product } from '../types';
import { ProductService } from '../lib/firebaseService';
import { getAllSVGModels, convertSVGToProduct } from '../lib/storageService';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      try {
        if (id) {
          // First try to load from Firebase Storage
          const svgModels = await getAllSVGModels();
          const svgProduct = svgModels.find((_, index) => `svg-${index}` === id);
          
          if (svgProduct) {
            const convertedProduct = convertSVGToProduct(svgProduct, parseInt(id.replace('svg-', '')));
            setProduct(convertedProduct);
            
            // Load related products (other SVG models)
            const allProducts = svgModels.map((model, index) => 
              convertSVGToProduct(model, index)
            );
            // Filter out current product and get 3 random related products
            const filteredProducts = allProducts.filter(p => p.id !== convertedProduct.id);
            const shuffled = filteredProducts.sort(() => 0.5 - Math.random());
            setRelatedProducts(shuffled.slice(0, 3));
          } else {
            // Try to load from Firestore
            const firestoreProduct = await ProductService.getProduct(id);
            if (firestoreProduct) {
              setProduct(firestoreProduct);
              
              // Load related products from Firestore
              const allProducts = await ProductService.getAllProducts();
              const filteredProducts = allProducts.filter(p => p.id !== firestoreProduct.id);
              const shuffled = filteredProducts.sort(() => 0.5 - Math.random());
              setRelatedProducts(shuffled.slice(0, 3));
            }
          }
        }
      } catch (error) {
        console.error('Error loading product:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);


  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product?.name,
          text: product?.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link kopyalandı!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-black"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Ürün Bulunamadı</h1>
          <button
            onClick={() => navigate('/urunlerimiz')}
            className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            Ürünlere Dön
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <button
              onClick={() => navigate('/urunlerimiz')}
              className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Ürünlere Dön</span>
            </button>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className={`p-2 rounded-full transition-colors ${
                  isFavorite ? 'text-red-500 bg-red-50' : 'text-gray-600 hover:text-red-500 hover:bg-red-50'
                }`}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
              
              <button
                onClick={handleShare}
                className="p-2 text-gray-600 hover:text-black hover:bg-gray-100 rounded-full transition-colors"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <div className="aspect-square bg-white rounded-2xl shadow-sm overflow-hidden">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-contain p-8"
              />
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Product Title */}
            <div>
              <h1 className="text-3xl font-bold text-black mb-6">{product.name}</h1>
            </div>

            {/* Product Description */}
            <div>
              <h3 className="text-lg font-semibold text-black mb-2">Ürün Açıklaması</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Özellikler</h3>
              <div className="grid grid-cols-2 gap-2">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Materials */}
            <div>
              <h3 className="text-lg font-semibold text-black mb-2">Malzeme Bileşimi</h3>
              <div className="space-y-1">
                {product.materials.map((material, index) => (
                  <div key={index} className="text-sm text-gray-600">{material}</div>
                ))}
              </div>
            </div>

            {/* Available Colors */}
            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Mevcut Renkler</h3>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <span
                    key={color}
                    className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 bg-gray-50"
                  >
                    {color}
                  </span>
                ))}
              </div>
            </div>

            {/* Additional Info */}
            <div className="space-y-4 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Yüksek kalite malzeme</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Özel tasarım seçenekleri</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>15-20 gün teslimat</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold text-black mb-8">Diğer Çoraplarımız</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <motion.div
                key={relatedProduct.id}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                onClick={() => navigate(`/urun/${relatedProduct.id}`)}
                className="bg-white rounded-xl shadow-sm p-4 cursor-pointer hover:shadow-lg transition-shadow"
              >
                <div className="aspect-square bg-white rounded-lg mb-4 overflow-hidden">
                  <img
                    src={relatedProduct.imageUrl}
                    alt={relatedProduct.name}
                    className="w-full h-full object-contain p-4"
                  />
                </div>
                <h3 className="font-semibold text-black mb-2">{relatedProduct.name}</h3>
                <p className="text-sm text-gray-600 mb-2 line-clamp-2">{relatedProduct.description}</p>
                <div className="flex flex-wrap gap-1 mb-2">
                  {relatedProduct.features.slice(0, 2).map((feature, index) => (
                    <span
                      key={index}
                      className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <div className="text-sm text-gray-500">Detayları görüntüle →</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetail;
