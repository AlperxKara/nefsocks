import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Shield, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SiteImageService, SiteContentService } from '../lib/firebaseService';
import { SiteImage } from '../types';
import { getSiteContentDefault } from '../constants/siteContentDefaults';

const Home: React.FC = () => {
  const [heroImage, setHeroImage] = useState<SiteImage | null>(null);
  const [showcaseImage, setShowcaseImage] = useState<SiteImage | null>(null);
  const [loading, setLoading] = useState(true);
  const [heroTitleLine1, setHeroTitleLine1] = useState(getSiteContentDefault('home.hero.title.line1'));
  const [heroTitleLine2, setHeroTitleLine2] = useState(getSiteContentDefault('home.hero.title.line2'));
  const [heroSubtitle, setHeroSubtitle] = useState(getSiteContentDefault('home.hero.subtitle'));
  const [featuresTitle, setFeaturesTitle] = useState(getSiteContentDefault('home.features.title'));
  const [featuresSubtitle, setFeaturesSubtitle] = useState(getSiteContentDefault('home.features.subtitle'));
  const [featuresContent, setFeaturesContent] = useState([
    {
      icon: <Star className="w-8 h-8" />,
      titleKey: 'home.features.item1.title',
      descriptionKey: 'home.features.item1.description',
      title: getSiteContentDefault('home.features.item1.title'),
      description: getSiteContentDefault('home.features.item1.description')
    },
    {
      icon: <Shield className="w-8 h-8" />,
      titleKey: 'home.features.item2.title',
      descriptionKey: 'home.features.item2.description',
      title: getSiteContentDefault('home.features.item2.title'),
      description: getSiteContentDefault('home.features.item2.description')
    },
    {
      icon: <Truck className="w-8 h-8" />,
      titleKey: 'home.features.item3.title',
      descriptionKey: 'home.features.item3.description',
      title: getSiteContentDefault('home.features.item3.title'),
      description: getSiteContentDefault('home.features.item3.description')
    }
  ]);
  const [ctaTitle, setCtaTitle] = useState(getSiteContentDefault('home.cta.title'));
  const [ctaDescription, setCtaDescription] = useState(getSiteContentDefault('home.cta.description'));
  const [ctaButtonText, setCtaButtonText] = useState(getSiteContentDefault('home.cta.buttonText'));

  useEffect(() => {
    const loadData = async () => {
      try {
        console.log('Loading home page images...');
        const [heroImages, showcaseImages] = await Promise.all([
          SiteImageService.getImagesByType('home_hero'),
          SiteImageService.getImagesByType('home_showcase')
        ]);
        
        console.log('Hero images found:', heroImages.length, heroImages);
        console.log('Showcase images found:', showcaseImages.length, showcaseImages);
        
        // Set hero image if available
        if (heroImages.length > 0) {
          console.log('Setting hero image:', heroImages[0]);
          setHeroImage(heroImages[0]);
        } else {
          console.log('No hero images found');
        }
        
        // Set showcase image if available
        if (showcaseImages.length > 0) {
          console.log('Setting showcase image:', showcaseImages[0]);
          setShowcaseImage(showcaseImages[0]);
        } else {
          console.log('No showcase images found');
        }
        // Load dynamic texts
        const contentKeys = [
          'home.hero.title.line1',
          'home.hero.title.line2',
          'home.hero.subtitle',
          'home.features.title',
          'home.features.subtitle',
          'home.features.item1.title',
          'home.features.item1.description',
          'home.features.item2.title',
          'home.features.item2.description',
          'home.features.item3.title',
          'home.features.item3.description',
          'home.cta.title',
          'home.cta.description',
          'home.cta.buttonText'
        ];
        const contentResults = await Promise.all(
          contentKeys.map((key) => SiteContentService.getByKey(key))
        );
        const contentMap = new Map<string, string>();
        contentResults.forEach((result, index) => {
          if (result?.value) {
            contentMap.set(contentKeys[index], result.value);
          }
        });
        if (contentMap.has('home.hero.title.line1')) {
          setHeroTitleLine1(contentMap.get('home.hero.title.line1') as string);
        }
        if (contentMap.has('home.hero.title.line2')) {
          setHeroTitleLine2(contentMap.get('home.hero.title.line2') as string);
        }
        if (contentMap.has('home.hero.subtitle')) {
          setHeroSubtitle(contentMap.get('home.hero.subtitle') as string);
        }
        if (contentMap.has('home.features.title')) {
          setFeaturesTitle(contentMap.get('home.features.title') as string);
        }
        if (contentMap.has('home.features.subtitle')) {
          setFeaturesSubtitle(contentMap.get('home.features.subtitle') as string);
        }
        setFeaturesContent((prev) =>
          prev.map((item) => ({
            ...item,
            title: contentMap.get(item.titleKey) ?? getSiteContentDefault(item.titleKey),
            description:
              contentMap.get(item.descriptionKey) ?? getSiteContentDefault(item.descriptionKey)
          }))
        );
        if (contentMap.has('home.cta.title')) {
          setCtaTitle(contentMap.get('home.cta.title') as string);
        }
        if (contentMap.has('home.cta.description')) {
          setCtaDescription(contentMap.get('home.cta.description') as string);
        }
        if (contentMap.has('home.cta.buttonText')) {
          setCtaButtonText(contentMap.get('home.cta.buttonText') as string);
        }
      } catch (error) {
        console.error('Error loading home page images:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black leading-tight">
                {heroTitleLine1}
                <span className="block text-gray-600">{heroTitleLine2}</span>
              </h1>
              <p className="mt-6 text-lg text-gray-600 max-w-lg">
                {heroSubtitle}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/urunlerimiz"
                  className="inline-flex items-center px-6 py-3 bg-black text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Ürünleri Keşfet
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link
                  to="/hakkimizda"
                  className="inline-flex items-center px-6 py-3 border-2 border-black text-black font-medium rounded-lg hover:bg-black hover:text-white transition-colors"
                >
                  Hakkımızda
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {loading ? (
                <div className="w-full h-96 bg-gray-100 rounded-2xl flex items-center justify-center">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-black"></div>
                </div>
              ) : (
                <div className="w-full h-96 bg-white rounded-2xl shadow-sm flex items-center justify-center p-8">
                  {heroImage ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                      className="flex items-center justify-center bg-gray-50 rounded-2xl w-full h-full"
                    >
                      <img
                        src={heroImage.url}
                        alt={heroImage.alt}
                        className="w-full h-full object-contain p-8"
                        onError={(e) => {
                          console.error('Hero image load error:', heroImage.url);
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </motion.div>
                  ) : (
                    <div className="text-center text-gray-500">
                      <p>Ana sayfa hero görseli yüklenmedi</p>
                      <p className="text-sm mt-2">Admin panelinden "Ana Sayfa Hero" görseli yükleyin</p>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
              {featuresTitle}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {featuresSubtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuresContent.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="text-black mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-black mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              {ctaTitle}
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              {ctaDescription}
            </p>
            <Link
              to="/urunlerimiz"
              className="inline-flex items-center px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              {ctaButtonText}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>

          {/* Featured Product Showcase */}
          {!loading && showcaseImage && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow max-w-md"
              >
                <img
                  src={showcaseImage.url}
                  alt={showcaseImage.alt}
                  className="w-full h-48 object-contain"
                  onError={(e) => {
                    console.error('Showcase image load error:', showcaseImage.url);
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div className="text-center mt-4">
                  <h3 className="text-lg font-semibold text-black">{showcaseImage.name}</h3>
                  <p className="text-sm text-gray-600 mt-2">{showcaseImage.description || 'Premium Kalite Spor Çorap'}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
          
          {!loading && !showcaseImage && (
            <div className="text-center py-12">
              <p className="text-gray-500">Ana sayfa showcase görseli yüklenmedi</p>
              <p className="text-sm text-gray-400 mt-2">Admin panelinden "Ana Sayfa Showcase" görseli yükleyin</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;