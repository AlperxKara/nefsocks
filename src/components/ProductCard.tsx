import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/urun/${product.id}`);
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow overflow-hidden border border-gray-100"
    >
      <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-200">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-64 object-cover"
        />
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-black mb-2">
          {product.name}
        </h3>
        <p className="text-gray-600 mb-4 text-sm leading-relaxed">
          {product.description}
        </p>

        {/* Colors */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Renk Seçenekleri:</h4>
          <div className="flex flex-wrap gap-1">
            {product.colors.map((color, index) => (
              <span
                key={index}
                className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full"
              >
                {color}
              </span>
            ))}
          </div>
        </div>

        {/* Materials */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Malzeme:</h4>
          <div className="text-xs text-gray-600">
            {product.materials.join(', ')}
          </div>
        </div>

        {/* Features */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Özellikler:</h4>
          <div className="flex flex-wrap gap-1">
            {product.features.map((feature, index) => (
              <span
                key={index}
                className="inline-block px-2 py-1 text-xs bg-black text-white rounded-full"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        <button 
          onClick={handleViewDetails}
          className="w-full bg-black text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-800 transition-colors"
        >
          Detayları Görüntüle
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;