import React, { useState, useEffect } from 'react';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { getLogoUrl, getDynamicLogoUrl } from '../lib/logoUtils';

const Footer: React.FC = () => {
  const [logoUrl, setLogoUrl] = useState(getLogoUrl());

  useEffect(() => {
    const loadDynamicLogo = async () => {
      try {
        const dynamicUrl = await getDynamicLogoUrl();
        setLogoUrl(dynamicUrl);
      } catch (error) {
        console.error('Error loading dynamic logo:', error);
        // Keep the static logo as fallback
      }
    };

    loadDynamicLogo();
  }, []);

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src={logoUrl}
                alt="NefSports Logo"
                className="w-8 h-8 object-contain bg-white rounded-full p-1"
                onError={(e) => {
                  // Fallback to text logo if image fails to load
                  e.currentTarget.style.display = 'none';
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center" style={{ display: 'none' }}>
                <span className="text-black font-bold text-sm">NF</span>
              </div>
              <span className="font-bold text-xl">NefSports</span>
            </div>
            <p className="text-gray-300 mb-4">
              Sporcuların sahadaki performansını artıran özel logolu spor çorapları.
              Her takımın kimliğini sahaya yansıtan premium kalite ürünlerimiz.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Hızlı Bağlantılar</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-300 hover:text-white transition-colors">
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a href="/hakkimizda" className="text-gray-300 hover:text-white transition-colors">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="/urunlerimiz" className="text-gray-300 hover:text-white transition-colors">
                  Ürünlerimiz
                </a>
              </li>
              <li>
                <a href="/iletisim" className="text-gray-300 hover:text-white transition-colors">
                  İletişim
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">İletişim</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-gray-300" />
                <span className="text-gray-300">info@nefsports.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-gray-300" />
                <span className="text-gray-300">+90 555 123 4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-gray-300" />
                <span className="text-gray-300">İstanbul, Türkiye</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 NefSports. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;