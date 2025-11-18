import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Settings, Palette, Scissors, CheckCircle, Truck } from 'lucide-react';
import { SiteImageService, SiteContentService } from '../lib/firebaseService';
import { SiteImage } from '../types';
import { getSiteContentDefault } from '../constants/siteContentDefaults';

const Production: React.FC = () => {
  const [heroImage, setHeroImage] = useState<SiteImage | null>(null);
  const [showcaseImages, setShowcaseImages] = useState<SiteImage[]>([]);
  const [heroTitle, setHeroTitle] = useState(getSiteContentDefault('production.hero.title'));
  const [heroLead1, setHeroLead1] = useState(getSiteContentDefault('production.hero.lead1'));
  const [heroLead2, setHeroLead2] = useState(getSiteContentDefault('production.hero.lead2'));
  const [processTitle, setProcessTitle] = useState(getSiteContentDefault('production.process.title'));
  const [processSubtitle, setProcessSubtitle] = useState(
    getSiteContentDefault('production.process.subtitle')
  );
  const [productionSteps, setProductionSteps] = useState([
    {
      icon: <Palette className="w-8 h-8" />,
      titleKey: 'production.process.step1.title',
      descriptionKey: 'production.process.step1.description',
      title: getSiteContentDefault('production.process.step1.title'),
      description: getSiteContentDefault('production.process.step1.description')
    },
    {
      icon: <Scissors className="w-8 h-8" />,
      titleKey: 'production.process.step2.title',
      descriptionKey: 'production.process.step2.description',
      title: getSiteContentDefault('production.process.step2.title'),
      description: getSiteContentDefault('production.process.step2.description')
    },
    {
      icon: <Settings className="w-8 h-8" />,
      titleKey: 'production.process.step3.title',
      descriptionKey: 'production.process.step3.description',
      title: getSiteContentDefault('production.process.step3.title'),
      description: getSiteContentDefault('production.process.step3.description')
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      titleKey: 'production.process.step4.title',
      descriptionKey: 'production.process.step4.description',
      title: getSiteContentDefault('production.process.step4.title'),
      description: getSiteContentDefault('production.process.step4.description')
    },
    {
      icon: <Truck className="w-8 h-8" />,
      titleKey: 'production.process.step5.title',
      descriptionKey: 'production.process.step5.description',
      title: getSiteContentDefault('production.process.step5.title'),
      description: getSiteContentDefault('production.process.step5.description')
    }
  ]);
  const [qualityTitle, setQualityTitle] = useState(getSiteContentDefault('production.quality.title'));
  const [qualityDescription, setQualityDescription] = useState(
    getSiteContentDefault('production.quality.description')
  );
  const [technologyTitle, setTechnologyTitle] = useState(
    getSiteContentDefault('production.technology.title')
  );
  const [technologyDescription, setTechnologyDescription] = useState(
    getSiteContentDefault('production.technology.description')
  );
  const [metricOneValue, setMetricOneValue] = useState(
    getSiteContentDefault('production.technology.metric1.value')
  );
  const [metricOneLabel, setMetricOneLabel] = useState(
    getSiteContentDefault('production.technology.metric1.label')
  );
  const [metricTwoValue, setMetricTwoValue] = useState(
    getSiteContentDefault('production.technology.metric2.value')
  );
  const [metricTwoLabel, setMetricTwoLabel] = useState(
    getSiteContentDefault('production.technology.metric2.label')
  );

  useEffect(() => {
    const loadImages = async () => {
      try {
        console.log('Production page: Loading images...');
        const [heroImages, showcaseImages] = await Promise.all([
          SiteImageService.getImagesByType('production_hero'),
          SiteImageService.getImagesByType('production_showcase')
        ]);
        
        // Set hero image if available
        if (heroImages.length > 0) {
          setHeroImage(heroImages[0]);
        }
        
        // Set showcase images
        setShowcaseImages(showcaseImages);

        const contentKeys = [
          'production.hero.title',
          'production.hero.lead1',
          'production.hero.lead2',
          'production.process.title',
          'production.process.subtitle',
          'production.process.step1.title',
          'production.process.step1.description',
          'production.process.step2.title',
          'production.process.step2.description',
          'production.process.step3.title',
          'production.process.step3.description',
          'production.process.step4.title',
          'production.process.step4.description',
          'production.process.step5.title',
          'production.process.step5.description',
          'production.quality.title',
          'production.quality.description',
          'production.technology.title',
          'production.technology.description',
          'production.technology.metric1.value',
          'production.technology.metric1.label',
          'production.technology.metric2.value',
          'production.technology.metric2.label'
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

        if (contentMap.has('production.hero.title')) {
          setHeroTitle(contentMap.get('production.hero.title') as string);
        }
        if (contentMap.has('production.hero.lead1')) {
          setHeroLead1(contentMap.get('production.hero.lead1') as string);
        }
        if (contentMap.has('production.hero.lead2')) {
          setHeroLead2(contentMap.get('production.hero.lead2') as string);
        }
        if (contentMap.has('production.process.title')) {
          setProcessTitle(contentMap.get('production.process.title') as string);
        }
        if (contentMap.has('production.process.subtitle')) {
          setProcessSubtitle(contentMap.get('production.process.subtitle') as string);
        }

        setProductionSteps((prev) =>
          prev.map((item) => ({
            ...item,
            title: contentMap.get(item.titleKey) ?? getSiteContentDefault(item.titleKey),
            description:
              contentMap.get(item.descriptionKey) ?? getSiteContentDefault(item.descriptionKey)
          }))
        );

        if (contentMap.has('production.quality.title')) {
          setQualityTitle(contentMap.get('production.quality.title') as string);
        }
        if (contentMap.has('production.quality.description')) {
          setQualityDescription(contentMap.get('production.quality.description') as string);
        }
        if (contentMap.has('production.technology.title')) {
          setTechnologyTitle(contentMap.get('production.technology.title') as string);
        }
        if (contentMap.has('production.technology.description')) {
          setTechnologyDescription(contentMap.get('production.technology.description') as string);
        }
        if (contentMap.has('production.technology.metric1.value')) {
          setMetricOneValue(contentMap.get('production.technology.metric1.value') as string);
        }
        if (contentMap.has('production.technology.metric1.label')) {
          setMetricOneLabel(contentMap.get('production.technology.metric1.label') as string);
        }
        if (contentMap.has('production.technology.metric2.value')) {
          setMetricTwoValue(contentMap.get('production.technology.metric2.value') as string);
        }
        if (contentMap.has('production.technology.metric2.label')) {
          setMetricTwoLabel(contentMap.get('production.technology.metric2.label') as string);
        }
      } catch (error) {
        console.error('Production page: Error loading images:', error);
      }
    };

    loadImages();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl sm:text-5xl font-bold text-black mb-6">
                {heroTitle}
              </h1>
              <div className="text-lg text-gray-600 space-y-4">
                <p>{heroLead1}</p>
                <p>{heroLead2}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {heroImage ? (
                <div className="w-full h-96 bg-white rounded-2xl shadow-lg flex items-center justify-center p-8">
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
                </div>
              ) : (
                <div className="w-full h-96 bg-gray-100 rounded-2xl shadow-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <p>Üretim hero görseli yüklenmedi</p>
                    <p className="text-sm mt-2">Admin panelinden "Üretim Hero" görseli yükleyin</p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Production Process Section */}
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
              {processTitle}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {processSubtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {productionSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow text-center relative"
              >
                <div className="text-black mb-4 flex justify-center">{step.icon}</div>
                <h3 className="text-lg font-semibold text-black mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
                
                {/* Connection line for desktop */}
                {index < productionSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gray-300 transform -translate-y-1/2">
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-gray-300 border-t-2 border-b-2 border-t-transparent border-b-transparent"></div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Commitment Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-blue-50 to-green-50 p-8 rounded-2xl">
              <div className="text-6xl mb-6">🏆</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-black mb-6">
                {qualityTitle}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {qualityDescription}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                {technologyTitle}
              </h2>
              <p className="text-lg text-gray-300 mb-6">
                {technologyDescription}
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">{metricOneValue}</div>
                  <div className="text-gray-300 text-sm">{metricOneLabel}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">{metricTwoValue}</div>
                  <div className="text-gray-300 text-sm">{metricTwoLabel}</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {showcaseImages.length > 0 ? (
                <div className="w-full h-96 bg-white rounded-2xl shadow-lg flex items-center justify-center p-8">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex items-center justify-center bg-gray-50 rounded-2xl w-full h-full"
                  >
                    <img
                      src={showcaseImages[0].url}
                      alt={showcaseImages[0].alt}
                      className="w-full h-full object-contain p-8"
                      onError={(e) => {
                        console.error('Showcase image load error:', showcaseImages[0].url);
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </motion.div>
                </div>
              ) : (
                <div className="w-full h-96 bg-gray-100 rounded-2xl shadow-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <p>Üretim showcase görseli yüklenmedi</p>
                    <p className="text-sm mt-2">Admin panelinden "Üretim Showcase" görseli yükleyin</p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Production;
