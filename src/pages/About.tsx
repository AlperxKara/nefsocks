import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, Shirt, Wind, Scissors, Palette, Lightbulb, Package, Rocket } from 'lucide-react';
import { SiteImageService, SiteContentService } from '../lib/firebaseService';
import { SiteImage } from '../types';
import { getSiteContentDefault } from '../constants/siteContentDefaults';

const About: React.FC = () => {
  const [heroImage, setHeroImage] = useState<SiteImage | null>(null);
  const [showcaseImage, setShowcaseImage] = useState<SiteImage | null>(null);
  const [heroTitle, setHeroTitle] = useState(getSiteContentDefault('about.hero.title'));
  const [para1, setPara1] = useState(getSiteContentDefault('about.hero.paragraph1'));
  const [para2, setPara2] = useState(getSiteContentDefault('about.hero.paragraph2'));
  const [featuresTitle, setFeaturesTitle] = useState(getSiteContentDefault('about.features.title'));
  const [featuresSubtitle, setFeaturesSubtitle] = useState(getSiteContentDefault('about.features.subtitle'));
  const [featuresContent, setFeaturesContent] = useState([
    {
      icon: <Shirt className="w-8 h-8" />,
      titleKey: 'about.features.item1.title',
      descriptionKey: 'about.features.item1.description',
      title: getSiteContentDefault('about.features.item1.title'),
      description: getSiteContentDefault('about.features.item1.description')
    },
    {
      icon: <Wind className="w-8 h-8" />,
      titleKey: 'about.features.item2.title',
      descriptionKey: 'about.features.item2.description',
      title: getSiteContentDefault('about.features.item2.title'),
      description: getSiteContentDefault('about.features.item2.description')
    },
    {
      icon: <Scissors className="w-8 h-8" />,
      titleKey: 'about.features.item3.title',
      descriptionKey: 'about.features.item3.description',
      title: getSiteContentDefault('about.features.item3.title'),
      description: getSiteContentDefault('about.features.item3.description')
    },
    {
      icon: <Palette className="w-8 h-8" />,
      titleKey: 'about.features.item4.title',
      descriptionKey: 'about.features.item4.description',
      title: getSiteContentDefault('about.features.item4.title'),
      description: getSiteContentDefault('about.features.item4.description')
    }
  ]);
  const [missionTitle, setMissionTitle] = useState(getSiteContentDefault('about.mission.title'));
  const [missionParagraph1, setMissionParagraph1] = useState(getSiteContentDefault('about.mission.paragraph1'));
  const [missionParagraph2, setMissionParagraph2] = useState(getSiteContentDefault('about.mission.paragraph2'));
  const [missionParagraph3, setMissionParagraph3] = useState(getSiteContentDefault('about.mission.paragraph3'));
  const [statsTitle, setStatsTitle] = useState(getSiteContentDefault('about.stats.title'));
  const [statsSubtitle, setStatsSubtitle] = useState(getSiteContentDefault('about.stats.subtitle'));

  useEffect(() => {
    const loadImages = async () => {
      try {
        console.log('About page: Loading images...');
        const [heroImages, showcaseImages] = await Promise.all([
          SiteImageService.getImagesByType('about_hero'),
          SiteImageService.getImagesByType('about_showcase')
        ]);
        
        // Set hero image if available
        if (heroImages.length > 0) {
          setHeroImage(heroImages[0]);
        }
        
        // Set showcase image if available
        if (showcaseImages.length > 0) {
          setShowcaseImage(showcaseImages[0]);
        }
        // Load dynamic texts
        const contentKeys = [
          'about.hero.title',
          'about.hero.paragraph1',
          'about.hero.paragraph2',
          'about.features.title',
          'about.features.subtitle',
          'about.features.item1.title',
          'about.features.item1.description',
          'about.features.item2.title',
          'about.features.item2.description',
          'about.features.item3.title',
          'about.features.item3.description',
          'about.features.item4.title',
          'about.features.item4.description',
          'about.mission.title',
          'about.mission.paragraph1',
          'about.mission.paragraph2',
          'about.mission.paragraph3',
          'about.stats.title',
          'about.stats.subtitle'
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
        if (contentMap.has('about.hero.title')) {
          setHeroTitle(contentMap.get('about.hero.title') as string);
        }
        if (contentMap.has('about.hero.paragraph1')) {
          setPara1(contentMap.get('about.hero.paragraph1') as string);
        }
        if (contentMap.has('about.hero.paragraph2')) {
          setPara2(contentMap.get('about.hero.paragraph2') as string);
        }
        if (contentMap.has('about.features.title')) {
          setFeaturesTitle(contentMap.get('about.features.title') as string);
        }
        if (contentMap.has('about.features.subtitle')) {
          setFeaturesSubtitle(contentMap.get('about.features.subtitle') as string);
        }
        setFeaturesContent((prev) =>
          prev.map((item) => ({
            ...item,
            title: contentMap.get(item.titleKey) ?? getSiteContentDefault(item.titleKey),
            description:
              contentMap.get(item.descriptionKey) ?? getSiteContentDefault(item.descriptionKey)
          }))
        );
        if (contentMap.has('about.mission.title')) {
          setMissionTitle(contentMap.get('about.mission.title') as string);
        }
        if (contentMap.has('about.mission.paragraph1')) {
          setMissionParagraph1(contentMap.get('about.mission.paragraph1') as string);
        }
        if (contentMap.has('about.mission.paragraph2')) {
          setMissionParagraph2(contentMap.get('about.mission.paragraph2') as string);
        }
        if (contentMap.has('about.mission.paragraph3')) {
          setMissionParagraph3(contentMap.get('about.mission.paragraph3') as string);
        }
        if (contentMap.has('about.stats.title')) {
          setStatsTitle(contentMap.get('about.stats.title') as string);
        }
        if (contentMap.has('about.stats.subtitle')) {
          setStatsSubtitle(contentMap.get('about.stats.subtitle') as string);
        }
      } catch (error) {
        console.error('About page: Error loading images:', error);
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
                <p>{para1}</p>
                <p>{para2}</p>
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
                    <p>Hakkımızda hero görseli yüklenmedi</p>
                    <p className="text-sm mt-2">Admin panelinden "Hakkımızda Hero" görseli yükleyin</p>
                  </div>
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuresContent.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow text-center"
              >
                <div className="text-black mb-4 flex justify-center">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-black mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-8">
              {missionTitle}
            </h2>
            <div className="prose prose-lg max-w-none text-gray-600 space-y-6">
              <p className="text-lg">
                {missionParagraph1}
              </p>
              <p className="text-lg">
                {missionParagraph2}
              </p>
              <p className="text-lg">
                {missionParagraph3}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              {statsTitle}
            </h2>
            <p className="text-lg text-gray-300 mb-12 max-w-2xl mx-auto">
              {statsSubtitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-gray-300">Takım</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">15-20</div>
                <div className="text-gray-300">Gün Teslimat</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-gray-300">Müşteri Memnuniyeti</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;