export interface SiteContentDefault {
  key: string;
  label: string;
  defaultValue: string;
}

export const SITE_CONTENT_DEFAULTS: SiteContentDefault[] = [
  // Home Page - Hero
  {
    key: 'home.hero.title.line1',
    label: 'Ana Sayfa | Hero Başlık Satır 1',
    defaultValue: 'Her Adımda'
  },
  {
    key: 'home.hero.title.line2',
    label: 'Ana Sayfa | Hero Başlık Satır 2',
    defaultValue: 'Konfor'
  },
  {
    key: 'home.hero.subtitle',
    label: 'Ana Sayfa | Hero Alt Metin',
    defaultValue: 'Kaliteli malzemeler ve özenli işçilikle üretilen çoraplarımızla günlük hayatınızda maksimum konforu yaşayın.'
  },

  // Home Page - Features Section
  {
    key: 'home.features.title',
    label: 'Ana Sayfa | Neden Bizi Seçmelisiniz Başlık',
    defaultValue: 'Neden Bizi Seçmelisiniz?'
  },
  {
    key: 'home.features.subtitle',
    label: 'Ana Sayfa | Neden Bizi Seçmelisiniz Alt Metin',
    defaultValue: 'Yılların deneyimi ve kalite anlayışımızla size en iyisini sunuyoruz.'
  },
  {
    key: 'home.features.item1.title',
    label: 'Ana Sayfa | Özellik 1 Başlık',
    defaultValue: 'Premium Kalite'
  },
  {
    key: 'home.features.item1.description',
    label: 'Ana Sayfa | Özellik 1 Açıklama',
    defaultValue: 'En kaliteli malzemelerden üretilen, uzun ömürlü çoraplar.'
  },
  {
    key: 'home.features.item2.title',
    label: 'Ana Sayfa | Özellik 2 Başlık',
    defaultValue: 'Konfor Garantisi'
  },
  {
    key: 'home.features.item2.description',
    label: 'Ana Sayfa | Özellik 2 Açıklama',
    defaultValue: 'Tüm gün konforlu kullanım için özel tasarlanmış yapı.'
  },
  {
    key: 'home.features.item3.title',
    label: 'Ana Sayfa | Özellik 3 Başlık',
    defaultValue: 'Hızlı Teslimat'
  },
  {
    key: 'home.features.item3.description',
    label: 'Ana Sayfa | Özellik 3 Açıklama',
    defaultValue: 'Türkiye genelinde hızlı ve güvenli teslimat hizmeti.'
  },

  // Home Page - CTA
  {
    key: 'home.cta.title',
    label: 'Ana Sayfa | CTA Başlık',
    defaultValue: 'Çorap Koleksiyonumuzu Keşfedin'
  },
  {
    key: 'home.cta.description',
    label: 'Ana Sayfa | CTA Açıklama',
    defaultValue: 'Farklı stil ve renklerdeki çorap modellerimizi inceleyin. Her zevke uygun seçenekler sizi bekliyor.'
  },
  {
    key: 'home.cta.buttonText',
    label: 'Ana Sayfa | CTA Buton Metni',
    defaultValue: 'Ürünleri İncele'
  },

  // About Page - Hero
  {
    key: 'about.hero.title',
    label: 'Hakkımızda | Hero Başlık',
    defaultValue: 'Hakkımızda'
  },
  {
    key: 'about.hero.paragraph1',
    label: 'Hakkımızda | Hero Paragraf 1',
    defaultValue: '🎯 NefSports, sporcuların sahadaki performansını ve takım ruhunu en üst seviyeye taşımak için kuruldu. Amacımız sadece bir çorap üretmek değil; her takımın kendi kimliğini, renklerini ve ruhunu sahaya yansıtmasını sağlamak.'
  },
  {
    key: 'about.hero.paragraph2',
    label: 'Hakkımızda | Hero Paragraf 2',
    defaultValue: '⚽🏀🏐 Futbol, basketbol ve voleybol başta olmak üzere, tüm branşlardaki amatör ve profesyonel takımlar için özel logolu spor çoraplar üretiyoruz.'
  },

  // About Page - Features
  {
    key: 'about.features.title',
    label: 'Hakkımızda | Ürün Özellikleri Başlık',
    defaultValue: 'Ürün Özelliklerimiz'
  },
  {
    key: 'about.features.subtitle',
    label: 'Hakkımızda | Ürün Özellikleri Alt Metin',
    defaultValue: 'Her bir ürünümüzde sunduğumuz kalite standartları'
  },
  {
    key: 'about.features.item1.title',
    label: 'Hakkımızda | Özellik 1 Başlık',
    defaultValue: 'Takımınıza Özel Tasarım'
  },
  {
    key: 'about.features.item1.description',
    label: 'Hakkımızda | Özellik 1 Açıklama',
    defaultValue: 'Her takımın kendi kimliğini, renklerini ve ruhunu sahaya yansıtmasını sağlıyoruz.'
  },
  {
    key: 'about.features.item2.title',
    label: 'Hakkımızda | Özellik 2 Başlık',
    defaultValue: 'Nefes Alabilir Kumaş'
  },
  {
    key: 'about.features.item2.description',
    label: 'Hakkımızda | Özellik 2 Açıklama',
    defaultValue: 'Terletmeyen, nefes alabilir kumaş kullanarak konfor sağlıyoruz.'
  },
  {
    key: 'about.features.item3.title',
    label: 'Hakkımızda | Özellik 3 Başlık',
    defaultValue: 'Dayanıklı İplikler'
  },
  {
    key: 'about.features.item3.description',
    label: 'Hakkımızda | Özellik 3 Açıklama',
    defaultValue: 'Uzun ömürlü, dayanıklı ipliklerle kaliteli ürünler üretiyoruz.'
  },
  {
    key: 'about.features.item4.title',
    label: 'Hakkımızda | Özellik 4 Başlık',
    defaultValue: 'Sınırsız Renk Seçeneği'
  },
  {
    key: 'about.features.item4.description',
    label: 'Hakkımızda | Özellik 4 Açıklama',
    defaultValue: 'İstediğiniz renk ve tasarımda özel çoraplar üretiyoruz.'
  },

  // About Page - Mission
  {
    key: 'about.mission.title',
    label: 'Hakkımızda | Misyon Başlık',
    defaultValue: 'Misyonumuz'
  },
  {
    key: 'about.mission.paragraph1',
    label: 'Hakkımızda | Misyon Paragraf 1',
    defaultValue: '💡 Bizim için en önemli şey: sahada fark yaratmanız. Çorap, sadece bir aksesuar değil; takımın birlik ruhunu güçlendiren, kimliğini yansıtan bir detaydır.'
  },
  {
    key: 'about.mission.paragraph2',
    label: 'Hakkımızda | Misyon Paragraf 2',
    defaultValue: '📦 15–20 gün içerisinde teslim edilen ürünlerimiz, hem konfor hem performans odaklıdır. Türkiye\'nin dört bir yanındaki takımlara, yüksek kaliteyi en uygun fiyatla ulaştırıyoruz.'
  },
  {
    key: 'about.mission.paragraph3',
    label: 'Hakkımızda | Misyon Paragraf 3',
    defaultValue: '🚀 NefSports olarak vizyonumuz; bugün Türkiye\'de amatör ve profesyonel takımların yanında olmak, yarın ise dünya sahalarında logolu çoraplarımızla yer almaktır.'
  },

  // About Page - Stats
  {
    key: 'about.stats.title',
    label: 'Hakkımızda | İstatistikler Başlık',
    defaultValue: 'NefSports İstatistikleri'
  },
  {
    key: 'about.stats.subtitle',
    label: 'Hakkımızda | İstatistikler Alt Metin',
    defaultValue: 'Spor dünyasında fark yaratan çözümlerimizle büyüyen ailemiz'
  },

  // Production Page - Hero
  {
    key: 'production.hero.title',
    label: 'Üretim | Hero Başlık',
    defaultValue: 'Üretim'
  },
  {
    key: 'production.hero.lead1',
    label: 'Üretim | Hero Vurgu Satırı',
    defaultValue: '⚙️ Kalite, detayda başlar.'
  },
  {
    key: 'production.hero.lead2',
    label: 'Üretim | Hero Açıklama',
    defaultValue: 'NefSports olarak ürettiğimiz her çorap, sporcuların sahadaki performansını artıracak şekilde özenle tasarlanır ve üretilir. Modern üretim tesislerimizde, en yeni teknolojilerle donatılmış makineler ve deneyimli ekibimiz sayesinde her aşamada yüksek standartlara bağlı kalıyoruz.'
  },

  // Production Page - Process Section
  {
    key: 'production.process.title',
    label: 'Üretim | Süreç Başlık',
    defaultValue: '🧵 Üretim Sürecimiz'
  },
  {
    key: 'production.process.subtitle',
    label: 'Üretim | Süreç Alt Metin',
    defaultValue: 'Her aşamada titizlikle çalışarak en kaliteli ürünleri üretiyoruz'
  },
  {
    key: 'production.process.step1.title',
    label: 'Üretim | Adım 1 Başlık',
    defaultValue: 'Tasarım & Planlama'
  },
  {
    key: 'production.process.step1.description',
    label: 'Üretim | Adım 1 Açıklama',
    defaultValue: 'Takımınızın logosu ve renkleri doğrultusunda özel tasarım hazırlanır.'
  },
  {
    key: 'production.process.step2.title',
    label: 'Üretim | Adım 2 Başlık',
    defaultValue: 'İplik Seçimi'
  },
  {
    key: 'production.process.step2.description',
    label: 'Üretim | Adım 2 Açıklama',
    defaultValue: 'Nefes alabilir, terletmeyen ve dayanıklı iplikler tercih edilir.'
  },
  {
    key: 'production.process.step3.title',
    label: 'Üretim | Adım 3 Başlık',
    defaultValue: 'Üretim'
  },
  {
    key: 'production.process.step3.description',
    label: 'Üretim | Adım 3 Açıklama',
    defaultValue: 'Gelişmiş makinelerle, milimetrik hassasiyetle örülür.'
  },
  {
    key: 'production.process.step4.title',
    label: 'Üretim | Adım 4 Başlık',
    defaultValue: 'Kontrol & Paketleme'
  },
  {
    key: 'production.process.step4.description',
    label: 'Üretim | Adım 4 Açıklama',
    defaultValue: 'Her ürün kalite kontrol sürecinden geçer ve özenle paketlenir.'
  },
  {
    key: 'production.process.step5.title',
    label: 'Üretim | Adım 5 Başlık',
    defaultValue: 'Teslimat'
  },
  {
    key: 'production.process.step5.description',
    label: 'Üretim | Adım 5 Açıklama',
    defaultValue: 'Siparişleriniz 15–20 gün içinde hazır hale getirilerek güvenle tarafınıza ulaştırılır.'
  },

  // Production Page - Quality Section
  {
    key: 'production.quality.title',
    label: 'Üretim | Kalite Başlık',
    defaultValue: 'Kalite Taahhüdümüz'
  },
  {
    key: 'production.quality.description',
    label: 'Üretim | Kalite Açıklama',
    defaultValue: 'Bizim için üretim sadece bir süreç değil; takım ruhunu ayaklara taşımak için titizlikle yürüttüğümüz bir yolculuktur.'
  },

  // Production Page - Technology Section
  {
    key: 'production.technology.title',
    label: 'Üretim | Teknoloji Başlık',
    defaultValue: 'Modern Teknoloji'
  },
  {
    key: 'production.technology.description',
    label: 'Üretim | Teknoloji Açıklama',
    defaultValue: 'En yeni teknolojilerle donatılmış makinelerimiz ve deneyimli ekibimiz sayesinde, her ürünümüzde milimetrik hassasiyet ve yüksek kalite standartlarını garanti ediyoruz.'
  },
  {
    key: 'production.technology.metric1.value',
    label: 'Üretim | Teknoloji Metrik 1 Değer',
    defaultValue: '100%'
  },
  {
    key: 'production.technology.metric1.label',
    label: 'Üretim | Teknoloji Metrik 1 Başlık',
    defaultValue: 'Kalite Kontrol'
  },
  {
    key: 'production.technology.metric2.value',
    label: 'Üretim | Teknoloji Metrik 2 Değer',
    defaultValue: '24/7'
  },
  {
    key: 'production.technology.metric2.label',
    label: 'Üretim | Teknoloji Metrik 2 Başlık',
    defaultValue: 'Üretim Kapasitesi'
  }
];

const defaultMap = new Map<string, string>();
SITE_CONTENT_DEFAULTS.forEach((item) => {
  defaultMap.set(item.key, item.defaultValue);
});

export const getSiteContentDefault = (key: string): string => {
  return defaultMap.get(key) ?? '';
};

