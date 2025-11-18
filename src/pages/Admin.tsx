import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Package, Users, MessageSquare, ShoppingCart, BarChart3, LogOut, Image, Upload } from 'lucide-react';
import { Product, SiteImage, SiteContentEntry } from '../types';
import { ProductService, ContactService, TeamService, OrderService, SiteImageService, SiteContentService } from '../lib/firebaseService';
import ProductForm from '../components/ProductForm';
import ImageUploadForm from '../components/ImageUploadForm';
import { useAuth } from '../contexts/AuthContext';
import { getLogoUrl, getDynamicLogoUrl } from '../lib/logoUtils';
import { SITE_CONTENT_DEFAULTS } from '../constants/siteContentDefaults';

type SiteContentEditState = {
  value: string;
  note: string;
  hasChanges: boolean;
};

const Admin: React.FC = () => {
  const { user, logout } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [siteImages, setSiteImages] = useState<SiteImage[]>([]);
  const [logoUrl, setLogoUrl] = useState(getLogoUrl());
  const [loading, setLoading] = useState(true);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState('products');
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalContacts: 0,
    totalTeams: 0,
    totalOrders: 0
  });
  const [siteContent, setSiteContent] = useState<SiteContentEntry[]>([]);
  const [newContentKey, setNewContentKey] = useState('');
  const [newContentValue, setNewContentValue] = useState('');
  const [newContentNote, setNewContentNote] = useState('');
  const [contentEdits, setContentEdits] = useState<Record<string, SiteContentEditState>>({});

  useEffect(() => {
    loadData();
    loadDynamicLogo();
  }, []);

  const loadDynamicLogo = async () => {
    try {
      const dynamicUrl = await getDynamicLogoUrl();
      setLogoUrl(dynamicUrl);
    } catch (error) {
      console.error('Error loading dynamic logo:', error);
      // Keep the static logo as fallback
    }
  };

  const refreshSiteContent = useCallback(async () => {
    try {
      const contentData = await SiteContentService.getAll();
      setSiteContent(contentData);
    } catch (error) {
      console.error('Error refreshing site content:', error);
    }
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [productsData, imagesData, contentData] = await Promise.all([
        ProductService.getAllProducts(),
        SiteImageService.getAllImages(),
        SiteContentService.getAll()
      ]);
      
      setProducts(productsData);
      setSiteImages(imagesData);
      setSiteContent(contentData);
      setStats(prev => ({
        ...prev,
        totalProducts: productsData.length
      }));
    } catch (error) {
      console.error('Error loading admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setShowProductForm(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setShowProductForm(true);
  };

  const handleDeleteProduct = async (productId: string) => {
    if (window.confirm('Bu ürünü silmek istediğinizden emin misiniz?')) {
      try {
        await ProductService.deleteProduct(productId);
        setProducts(products.filter(p => p.id !== productId));
        setStats(prev => ({
          ...prev,
          totalProducts: prev.totalProducts - 1
        }));
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Ürün silinirken hata oluştu');
      }
    }
  };

  const handleLogout = async () => {
    if (window.confirm('Çıkış yapmak istediğinizden emin misiniz?')) {
      try {
        await logout();
      } catch (error) {
        console.error('Logout error:', error);
        alert('Çıkış yapılırken bir hata oluştu.');
      }
    }
  };

  const handleSaveProduct = (product: Product) => {
    if (editingProduct) {
      // Update existing product
      setProducts(products.map(p => p.id === product.id ? product : p));
    } else {
      // Add new product
      setProducts([...products, product]);
      setStats(prev => ({
        ...prev,
        totalProducts: prev.totalProducts + 1
      }));
    }
    setShowProductForm(false);
    setEditingProduct(null);
  };

  const handleImageUpload = async (file: File, type: SiteImage['type'], name: string, alt: string, description?: string) => {
    try {
      console.log('Uploading image:', { file, type, name, alt, description });
      
      const imageId = await SiteImageService.addImage({
        file,
        type,
        name,
        alt,
        description
      });
      
      console.log('Image uploaded with ID:', imageId);
      
      // Reload images
      const imagesData = await SiteImageService.getAllImages();
      console.log('All images after upload:', imagesData);
      setSiteImages(imagesData);
      
      alert('Görsel başarıyla yüklendi!');
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Görsel yüklenirken hata oluştu: ' + error.message);
    }
  };

  const handleDeleteImage = async (imageId: string) => {
    if (window.confirm('Bu görseli silmek istediğinizden emin misiniz?')) {
      try {
        await SiteImageService.deleteImage(imageId);
        setSiteImages(siteImages.filter(img => img.id !== imageId));
        alert('Görsel başarıyla silindi!');
      } catch (error) {
        console.error('Error deleting image:', error);
        alert('Görsel silinirken hata oluştu');
      }
    }
  };

  const handleSetImageActive = async (imageId: string, type: SiteImage['type']) => {
    try {
      await SiteImageService.setImageActive(imageId, type);
      // Reload images to update active status
      const imagesData = await SiteImageService.getAllImages();
      setSiteImages(imagesData);
      alert('Görsel aktif olarak ayarlandı!');
    } catch (error) {
      console.error('Error setting image active:', error);
      alert('Görsel ayarlanırken hata oluştu');
    }
  };

  const handleContentSave = async (key: string, value: string, note?: string) => {
    try {
      await SiteContentService.upsertByKey({
        key,
        value,
        note
      });
      await refreshSiteContent();
      return true;
    } catch (error) {
      console.error('Error saving site content:', error);
      alert('İçerik kaydedilirken hata oluştu');
      return false;
    }
  };

  const tabs = [
    { id: 'products', name: 'Ürünler', icon: Package },
    { id: 'images', name: 'Görseller', icon: Image },
    { id: 'content', name: 'Site İçerikleri', icon: Edit },
    { id: 'contacts', name: 'İletişim', icon: MessageSquare },
    { id: 'teams', name: 'Takımlar', icon: Users },
    { id: 'orders', name: 'Siparişler', icon: ShoppingCart },
    { id: 'analytics', name: 'Analitik', icon: BarChart3 }
  ];

  const sortedSiteContent = siteContent
    .filter((entry): entry is SiteContentEntry => !!entry && typeof entry.key === 'string');

  const siteContentMap = useMemo(() => {
    const map = new Map<string, SiteContentEntry>();
    sortedSiteContent.forEach((entry) => {
      map.set(entry.key, entry);
    });
    return map;
  }, [sortedSiteContent]);

  const defaultKeysSet = useMemo(() => {
    return new Set(SITE_CONTENT_DEFAULTS.map((item) => item.key));
  }, []);

  const displaySiteContent = useMemo(() => {
    const defaultEntries = SITE_CONTENT_DEFAULTS.map((item) => {
      const existing = siteContentMap.get(item.key);
      return {
        key: item.key,
        label: item.label,
        value: existing?.value ?? item.defaultValue,
        note: existing?.note ?? '',
        originalValue: existing?.value ?? item.defaultValue,
        originalNote: existing?.note ?? '',
        defaultValue: item.defaultValue,
        isDefault: true,
        hasCustomValue: !!existing,
        id: existing?.id ?? null
      };
    });

    const customEntries = sortedSiteContent
      .filter((entry) => !defaultKeysSet.has(entry.key))
      .map((entry) => ({
        key: entry.key,
        label: entry.key,
        value: entry.value,
        note: entry.note ?? '',
        originalValue: entry.value,
        originalNote: entry.note ?? '',
        defaultValue: '',
        isDefault: false,
        hasCustomValue: true,
        id: entry.id ?? null
      }));

    return [...defaultEntries, ...customEntries].sort((a, b) =>
      (a.label || a.key).localeCompare(b.label || b.key)
    );
  }, [defaultKeysSet, siteContentMap, sortedSiteContent]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6 flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <img
                src={logoUrl}
                alt="NefSports Logo"
                className="w-12 h-12 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div>
                <h1 className="text-3xl font-bold text-black">NefSports Admin</h1>
                <p className="text-gray-600 mt-2">Ürün yönetimi ve analitik</p>
                {user && (
                  <p className="text-sm text-gray-500 mt-1">
                    Hoş geldiniz, {user.email}
                  </p>
                )}
              </div>
            </div>
            <motion.button
              onClick={handleLogout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Çıkış Yap
            </motion.button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-xl shadow-sm"
          >
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Toplam Ürün</p>
                <p className="text-2xl font-bold text-black">{stats.totalProducts}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-xl shadow-sm"
          >
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <MessageSquare className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">İletişim</p>
                <p className="text-2xl font-bold text-black">{stats.totalContacts}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-6 rounded-xl shadow-sm"
          >
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Takım Talepleri</p>
                <p className="text-2xl font-bold text-black">{stats.totalTeams}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white p-6 rounded-xl shadow-sm"
          >
            <div className="flex items-center">
              <div className="p-3 bg-orange-100 rounded-lg">
                <ShoppingCart className="w-6 h-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Siparişler</p>
                <p className="text-2xl font-bold text-black">{stats.totalOrders}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-black text-black'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {/* Products Tab */}
            {activeTab === 'products' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-black">Ürün Yönetimi</h2>
                  <button
                    onClick={handleAddProduct}
                    className="flex items-center space-x-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Yeni Ürün</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gray-50 rounded-xl p-4 border border-gray-200"
                    >
                      <div className="aspect-square mb-4 bg-white rounded-lg overflow-hidden">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <h3 className="font-semibold text-black mb-2">{product.name}</h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                          {product.category}
                        </span>
                        
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEditProduct(product)}
                            className="p-2 text-gray-600 hover:text-black hover:bg-gray-200 rounded-lg transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {products.length === 0 && (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Henüz ürün yok</h3>
                    <p className="text-gray-600 mb-4">İlk ürününüzü ekleyerek başlayın</p>
                    <button
                      onClick={handleAddProduct}
                      className="flex items-center space-x-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors mx-auto"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Ürün Ekle</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Images Tab */}
            {activeTab === 'images' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-black">Görsel Yönetimi</h2>
                  <ImageUploadForm onUpload={handleImageUpload} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {siteImages.map((image, index) => (
                    <motion.div
                      key={image.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`bg-gray-50 rounded-xl p-4 border ${
                        image.isActive ? 'border-green-500 bg-green-50' : 'border-gray-200'
                      }`}
                    >
                      <div className="aspect-square mb-4 bg-white rounded-lg overflow-hidden">
                        <img
                          src={image.url}
                          alt={image.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="font-semibold text-black">{image.name}</h3>
                        <p className="text-sm text-gray-600">{image.alt}</p>
                        <div className="flex items-center justify-between">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            image.isActive 
                              ? 'bg-green-200 text-green-800' 
                              : 'bg-gray-200 text-gray-700'
                          }`}>
                            {image.isActive ? 'Aktif' : 'Pasif'}
                          </span>
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                            {image.type}
                          </span>
                        </div>
                        
                        <div className="flex space-x-2">
                          {!image.isActive && (
                            <button
                              onClick={() => handleSetImageActive(image.id, image.type)}
                              className="flex-1 px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors"
                            >
                              Aktif Yap
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteImage(image.id)}
                            className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {siteImages.length === 0 && (
                  <div className="text-center py-12">
                    <Image className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Henüz görsel yok</h3>
                    <p className="text-gray-600 mb-4">İlk görselinizi yükleyerek başlayın</p>
                  </div>
                )}
              </div>
            )}

            {/* Site Content Tab */}
            {activeTab === 'content' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-black">Site İçerikleri (Başlıklar ve Açıklamalar)</h2>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 mb-6">
                  <h3 className="font-semibold text-black mb-3">Yeni İçerik Ekle</h3>
                  <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
                    <input
                      value={newContentKey}
                      onChange={(e) => setNewContentKey(e.target.value)}
                      placeholder="Anahtar (örn: home.heroTitle)"
                      className="md:col-span-2 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    />
                    <input
                      value={newContentValue}
                      onChange={(e) => setNewContentValue(e.target.value)}
                      placeholder="Değer (metin)"
                      className="md:col-span-3 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    />
                    <button
                      onClick={async () => {
                        if (!newContentKey.trim()) {
                          alert('Anahtar boş olamaz');
                          return;
                        }
                        try {
                          const key = newContentKey.trim();
                          const success = await handleContentSave(
                            key,
                            newContentValue,
                            newContentNote
                          );
                          if (!success) {
                            return;
                          }
                          setNewContentKey('');
                          setNewContentValue('');
                          setNewContentNote('');
                          setContentEdits(prev => {
                            const next = { ...prev };
                            delete next[key];
                            return next;
                          });
                          alert('İçerik kaydedildi');
                        } catch (error) {
                          console.error(error);
                          alert('İçerik kaydedilirken hata oluştu');
                        }
                      }}
                      className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                    >
                      Kaydet
                    </button>
                    <input
                      value={newContentNote}
                      onChange={(e) => setNewContentNote(e.target.value)}
                      placeholder="Not (opsiyonel)"
                      className="md:col-span-6 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  {displaySiteContent.map((entry) => {
                    const editState = contentEdits[entry.key];
                    const currentValue = editState?.value ?? entry.value;
                    const currentNote = editState?.note ?? entry.note ?? '';
                    const hasChanges =
                      editState?.hasChanges ??
                      (currentValue !== entry.originalValue || currentNote !== entry.originalNote);

                    return (
                      <div key={entry.key} className="bg-white rounded-xl p-4 border border-gray-200">
                        <div className="grid grid-cols-1 md:grid-cols-6 gap-3 items-start">
                          <div className="md:col-span-2">
                            <label className="text-xs text-gray-500">Anahtar</label>
                            <div className="mt-1 font-mono text-sm break-words">{entry.key}</div>
                            {entry.isDefault && (
                              <p className="text-xs text-gray-400 mt-2">
                                {entry.label}
                              </p>
                            )}
                          </div>
                          <div className="md:col-span-3">
                            <label className="text-xs text-gray-500">Değer</label>
                            <textarea
                              value={currentValue}
                              onChange={(e) => {
                                const newValue = e.target.value;
                                setContentEdits(prev => {
                                  const prevEntry = prev[entry.key];
                                  const note = prevEntry?.note ?? entry.originalNote;
                                  const changed =
                                    newValue !== entry.originalValue || note !== entry.originalNote;
                                  const next = { ...prev };
                                  if (changed) {
                                    next[entry.key] = {
                                      value: newValue,
                                      note,
                                      hasChanges: true
                                    };
                                  } else {
                                    delete next[entry.key];
                                  }
                                  return next;
                                });
                              }}
                              rows={2}
                              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                            />
                          </div>
                          <div className="md:col-span-1 flex flex-col items-end space-y-2">
                            <button
                              onClick={async () => {
                                if (!hasChanges) return;
                                const valueToSave = currentValue;
                                const noteToSave = currentNote;
                                const success = await handleContentSave(entry.key, valueToSave, noteToSave);
                                if (success) {
                                  setContentEdits(prev => {
                                    const next = { ...prev };
                                    delete next[entry.key];
                                    return next;
                                  });
                                }
                              }}
                              disabled={!hasChanges}
                              className="px-3 py-1 bg-black text-white text-xs rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              Kaydet
                            </button>
                            {entry.isDefault && entry.hasCustomValue && (
                              <button
                                onClick={async () => {
                                  const success = await handleContentSave(entry.key, entry.defaultValue, '');
                                  if (success) {
                                    setContentEdits(prev => {
                                      const next = { ...prev };
                                      delete next[entry.key];
                                      return next;
                                    });
                                  }
                                }}
                                className="px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-lg hover:bg-gray-300 transition-colors"
                              >
                                Varsayılanı Kullan
                              </button>
                            )}
                            {!entry.isDefault && (
                              <button
                                onClick={async () => {
                                  if (window.confirm('Bu içeriği silmek istiyor musunuz?')) {
                                    try {
                                      if (entry.id) {
                                        await SiteContentService.delete(entry.id);
                                      }
                                      await refreshSiteContent();
                                      setContentEdits(prev => {
                                        const next = { ...prev };
                                        delete next[entry.key];
                                        return next;
                                      });
                                    } catch (error) {
                                      console.error(error);
                                      alert('Silme işlemi sırasında hata oluştu');
                                    }
                                  }
                                }}
                                className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                          <div className="md:col-span-6">
                            <label className="text-xs text-gray-500">Not (opsiyonel)</label>
                            <input
                              value={currentNote}
                              onChange={(e) => {
                                const newNote = e.target.value;
                                setContentEdits(prev => {
                                  const prevEntry = prev[entry.key];
                                  const value = prevEntry?.value ?? entry.originalValue;
                                  const changed =
                                    value !== entry.originalValue || newNote !== entry.originalNote;
                                  const next = { ...prev };
                                  if (changed) {
                                    next[entry.key] = {
                                      value,
                                      note: newNote,
                                      hasChanges: true
                                    };
                                  } else {
                                    delete next[entry.key];
                                  }
                                  return next;
                                });
                              }}
                              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  {displaySiteContent.length === 0 && (
                    <div className="text-center py-12 text-gray-600">
                      Henüz içerik eklenmemiş. Yukarıdan yeni bir anahtar ve değer ekleyin.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Other tabs placeholder */}
            {activeTab !== 'products' && activeTab !== 'images' && activeTab !== 'content' && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  {activeTab === 'contacts' && <MessageSquare className="w-16 h-16 mx-auto" />}
                  {activeTab === 'teams' && <Users className="w-16 h-16 mx-auto" />}
                  {activeTab === 'orders' && <ShoppingCart className="w-16 h-16 mx-auto" />}
                  {activeTab === 'analytics' && <BarChart3 className="w-16 h-16 mx-auto" />}
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {tabs.find(t => t.id === activeTab)?.name} Bölümü
                </h3>
                <p className="text-gray-600">Bu bölüm yakında eklenecek</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Form Modal */}
      {showProductForm && (
        <ProductForm
          product={editingProduct || undefined}
          onSave={handleSaveProduct}
          onCancel={() => {
            setShowProductForm(false);
            setEditingProduct(null);
          }}
          isEditing={!!editingProduct}
        />
      )}
    </div>
  );
};

export default Admin;
