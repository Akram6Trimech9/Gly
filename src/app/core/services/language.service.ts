import { Injectable, signal } from '@angular/core';

export type Language = 'fr' | 'ar';

export interface Translations {
  // Navbar
  home: string;
  products: string;
  contact: string;
  
  // Hero Section
  heroTag: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  madeInGermany: string;
  original: string;
  fastDelivery: string;
  price: string;
  inStock: string;
  deliveryTime: string;
  orderNow: string;
  viewDetails: string;
  securePayment: string;
  returnPolicy: string;
  reviews: string;
  hydration24h: string;
  pureGlycerin: string;
  
  // Products Section
  ourProducts: string;
  productsSectionTitle: string;
  productsSectionDesc: string;
  addToCart: string;
  order: string;
  
  // Product Names
  glycerinCreamTin: string;
  glycerinCreamTube: string;
  skinBalm: string;
  
  // Product Descriptions
  glycerinCreamTinDesc: string;
  glycerinCreamTubeDesc: string;
  skinBalmDesc: string;
  
  // Features
  naturalIngredients: string;
  deepHydration: string;
  hypoallergenic: string;
  naturalIngredientsDesc: string;
  deepHydrationDesc: string;
  hypoallergenicDesc: string;
  
  // About Section
  ourStory: string;
  aboutTitle: string;
  aboutDesc1: string;
  aboutDesc2: string;
  discoverRange: string;
  yearsOfTrust: string;
  
  // Benefits Section
  whyGlysolid: string;
  benefitsTitle: string;
  benefitsDesc: string;
  
  // How To Use
  simpleRoutine: string;
  howToUseTitle: string;
  howToUseDesc: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  
  // Order Modal
  orderModal: string;
  finalizeOrder: string;
  fillInfo: string;
  deliveryInfo: string;
  firstName: string;
  lastName: string;
  phone: string;
  fullAddress: string;
  region: string;
  selectRegion: string;
  addressPlaceholder: string;
  shipping: string;
  freeShipping: string;
  total: string;
  confirmOrder: string;
  cashOnDelivery: string;
  dataProtected: string;
  orderConfirmed: string;
  thankYou: string;
  contactMessage: string;
  deliveryTime48h: string;
  cashPayment: string;
  
  // Regions
  tunis: string;
  ariana: string;
  benArous: string;
  manouba: string;
  nabeul: string;
  zaghouan: string;
  bizerte: string;
  beja: string;
  jendouba: string;
  kef: string;
  siliana: string;
  sousse: string;
  monastir: string;
  mahdia: string;
  sfax: string;
  kairouan: string;
  kasserine: string;
  sidiBouzid: string;
  gabes: string;
  medenine: string;
  tataouine: string;
  gafsa: string;
  tozeur: string;
  kebili: string;
  
  // Footer
  footerDesc: string;
  getInTouch: string;
  ourProductsFooter: string;
  quickLinks: string;
  aboutUs: string;
  contactUs: string;
  privacyPolicy: string;
  termsConditions: string;
  allRightsReserved: string;
  
  // General
  currency: string;
  close: string;
}

const FR_TRANSLATIONS: Translations = {
  // Navbar
  home: 'Accueil',
  products: 'Produits',
  contact: 'Contact',
  
  // Hero Section
  heroTag: 'Produit Original Certifie',
  heroTitle: 'Glysolid',
  heroSubtitle: 'Glycerin Cream',
  heroDescription: 'Creme hydratante authentique Glysolid, enrichie en glycerine pure de haute qualite. Protege et nourrit intensement la peau seche - mains, pieds, coudes et corps.',
  madeInGermany: 'Fabrique en Allemagne',
  original: '100% Original',
  fastDelivery: 'Livraison rapide',
  price: 'Prix',
  inStock: 'En stock',
  deliveryTime: 'livraison sous 24h',
  orderNow: 'Commander maintenant',
  viewDetails: 'Voir les details',
  securePayment: 'Paiement securise',
  returnPolicy: 'Retour 7 jours',
  reviews: 'avis',
  hydration24h: 'Hydratation 24h',
  pureGlycerin: 'Glycerine pure',
  
  // Products Section
  ourProducts: 'Nos Produits',
  productsSectionTitle: 'Produits Glysolid Naturels',
  productsSectionDesc: 'Decouvrez notre gamme complete de produits de soins a base de glycerine pour tous les besoins et types de peau.',
  addToCart: 'Ajouter au panier',
  order: 'Commander',
  
  // Product Names
  glycerinCreamTin: 'Creme Glycerine Glysolid (Boite)',
  glycerinCreamTube: 'Creme Glycerine Glysolid (Tube)',
  skinBalm: 'Baume Intensif Glysolid',
  
  // Product Descriptions
  glycerinCreamTinDesc: 'Creme hydratante classique en boite metallique, formule originale depuis 1952.',
  glycerinCreamTubeDesc: 'Format pratique en tube pour une application facile au quotidien.',
  skinBalmDesc: 'Soin intensif concentre pour peaux rugueuses, crevassees et seches.',
  
  // Features
  naturalIngredients: '100% Naturel',
  deepHydration: 'Hydratation Profonde',
  hypoallergenic: 'Hypoallergenique',
  naturalIngredientsDesc: 'Formule a base de glycerine pure',
  deepHydrationDesc: 'Hydratation de la peau 24 heures',
  hypoallergenicDesc: 'Convient a tous les types de peau',
  
  // About Section
  ourStory: 'Notre Histoire',
  aboutTitle: 'Une Peau Saine est un Symbole de Beaute',
  aboutDesc1: 'Depuis plus de cinq decennies, Glysolid est la confiance des familles du monde entier. Notre formule de glycerine pure retient l\'hydratation, repare la peau seche et laisse une finition soyeuse qui dure toute la journee.',
  aboutDesc2: 'Teste dermatologiquement et sans produits chimiques agressifs - Glysolid est assez doux pour toute la famille, des nouveaux-nes aux grands-parents.',
  discoverRange: 'Decouvrir Notre Gamme',
  yearsOfTrust: 'Annees de confiance',
  
  // Benefits Section
  whyGlysolid: 'Pourquoi Glysolid',
  benefitsTitle: 'Les Meilleurs Avantages de Nos Soins a la Glycerine',
  benefitsDesc: 'Formule soigneusement elaboree pour donner a votre peau tout ce dont elle a besoin - hydratation, protection et un eclat naturel et sain.',
  
  // How To Use
  simpleRoutine: 'Routine Simple',
  howToUseTitle: 'Comment Utiliser Glysolid',
  howToUseDesc: 'Suivez ces etapes simples pour des resultats optimaux et une peau magnifiquement hydratee tout au long de la journee.',
  step1Title: 'Nettoyez Votre Peau',
  step1Desc: 'Commencez avec une peau propre et legerement humide. Lavez doucement et sechez en tapotant, en laissant un peu d\'humidite pour aider l\'absorption.',
  step2Title: 'Appliquez la Creme Glysolid',
  step2Desc: 'Prenez une petite quantite de creme Glysolid et massez-la uniformement sur votre peau en mouvements circulaires doux.',
  step3Title: 'Profitez d\'une Peau Douce',
  step3Desc: 'Laissez quelques instants pour une absorption complete. Profitez d\'une hydratation de 24 heures et d\'une peau visiblement plus douce et plus saine.',
  
  // Order Modal
  orderModal: 'Commander',
  finalizeOrder: 'Finaliser votre commande',
  fillInfo: 'Remplissez vos informations, nous vous contacterons pour confirmer.',
  deliveryInfo: 'Informations de livraison',
  firstName: 'Prenom',
  lastName: 'Nom',
  phone: 'Telephone',
  fullAddress: 'Adresse complete',
  region: 'Region',
  selectRegion: 'Selectionnez votre region',
  addressPlaceholder: 'Rue, ville...',
  shipping: 'Livraison',
  freeShipping: 'Gratuite',
  total: 'Total',
  confirmOrder: 'Confirmer la commande',
  cashOnDelivery: 'Paiement a la livraison',
  dataProtected: 'Donnees protegees',
  orderConfirmed: 'Commande confirmee !',
  thankYou: 'Merci',
  contactMessage: 'Nous vous contacterons au',
  deliveryTime48h: 'Livraison 24-48h',
  cashPayment: 'Paiement a la livraison',
  
  // Regions
  tunis: 'Tunis',
  ariana: 'Ariana',
  benArous: 'Ben Arous',
  manouba: 'Manouba',
  nabeul: 'Nabeul',
  zaghouan: 'Zaghouan',
  bizerte: 'Bizerte',
  beja: 'Beja',
  jendouba: 'Jendouba',
  kef: 'Le Kef',
  siliana: 'Siliana',
  sousse: 'Sousse',
  monastir: 'Monastir',
  mahdia: 'Mahdia',
  sfax: 'Sfax',
  kairouan: 'Kairouan',
  kasserine: 'Kasserine',
  sidiBouzid: 'Sidi Bouzid',
  gabes: 'Gabes',
  medenine: 'Medenine',
  tataouine: 'Tataouine',
  gafsa: 'Gafsa',
  tozeur: 'Tozeur',
  kebili: 'Kebili',
  
  // Footer
  footerDesc: 'La confiance des familles du monde entier depuis plus de 50 ans. Soins de la peau a la glycerine pure qui nourrit, protege et rajeunit tous les types de peau.',
  getInTouch: 'Contactez-nous',
  ourProductsFooter: 'Nos Produits',
  quickLinks: 'Liens Rapides',
  aboutUs: 'A Propos',
  contactUs: 'Contact',
  privacyPolicy: 'Politique de Confidentialite',
  termsConditions: 'Conditions Generales',
  allRightsReserved: 'Tous Droits Reserves.',
  
  // General
  currency: 'TND',
  close: 'Fermer',
};

const AR_TRANSLATIONS: Translations = {
  // Navbar
  home: 'الرئيسية',
  products: 'المنتجات',
  contact: 'اتصل بنا',
  
  // Hero Section
  heroTag: 'منتج أصلي معتمد',
  heroTitle: 'جليسوليد',
  heroSubtitle: 'كريم الجليسرين',
  heroDescription: 'كريم جليسوليد المرطب الأصلي، غني بالجليسرين النقي عالي الجودة. يحمي ويغذي البشرة الجافة بشكل مكثف - اليدين والقدمين والمرفقين والجسم.',
  madeInGermany: 'صنع في ألمانيا',
  original: '100% أصلي',
  fastDelivery: 'توصيل سريع',
  price: 'السعر',
  inStock: 'متوفر',
  deliveryTime: 'التوصيل خلال 24 ساعة',
  orderNow: 'اطلب الآن',
  viewDetails: 'عرض التفاصيل',
  securePayment: 'دفع آمن',
  returnPolicy: 'إرجاع 7 أيام',
  reviews: 'تقييم',
  hydration24h: 'ترطيب 24 ساعة',
  pureGlycerin: 'جليسرين نقي',
  
  // Products Section
  ourProducts: 'منتجاتنا',
  productsSectionTitle: 'منتجات جليسوليد الطبيعية',
  productsSectionDesc: 'اكتشف مجموعتنا الكاملة من منتجات العناية بالبشرة القائمة على الجليسرين لجميع الاحتياجات وأنواع البشرة.',
  addToCart: 'أضف إلى السلة',
  order: 'اطلب',
  
  // Product Names
  glycerinCreamTin: 'كريم جليسوليد الجليسرين (علبة)',
  glycerinCreamTube: 'كريم جليسوليد الجليسرين (أنبوب)',
  skinBalm: 'بلسم جليسوليد المكثف',
  
  // Product Descriptions
  glycerinCreamTinDesc: 'كريم مرطب كلاسيكي في علبة معدنية، التركيبة الأصلية منذ 1952.',
  glycerinCreamTubeDesc: 'شكل عملي في أنبوب للاستخدام اليومي السهل.',
  skinBalmDesc: 'عناية مكثفة مركزة للبشرة الخشنة والمتشققة والجافة.',
  
  // Features
  naturalIngredients: '100% طبيعي',
  deepHydration: 'ترطيب عميق',
  hypoallergenic: 'هيبوالرجينيك',
  naturalIngredientsDesc: 'تركيبة من الجليسرين النقي',
  deepHydrationDesc: 'ترطيب البشرة لمدة 24 ساعة',
  hypoallergenicDesc: 'مناسب لجميع أنواع البشرة',
  
  // About Section
  ourStory: 'قصتنا',
  aboutTitle: 'البشرة الصحية رمز الجمال',
  aboutDesc1: 'منذ أكثر من خمسة عقود، حظي جليسوليد بثقة العائلات في جميع أنحاء العالم. تركيبتنا من الجليسرين النقي تحبس الرطوبة، وتصلح البشرة الجافة، وتترك ملمسًا حريريًا يدوم طوال اليوم.',
  aboutDesc2: 'تم اختباره من قبل أطباء الجلدية وخالٍ من المواد الكيميائية القاسية - جليسوليد لطيف بما يكفي لجميع أفراد العائلة، من حديثي الولادة إلى الأجداد.',
  discoverRange: 'اكتشف مجموعتنا',
  yearsOfTrust: 'سنوات من الثقة',
  
  // Benefits Section
  whyGlysolid: 'لماذا جليسوليد',
  benefitsTitle: 'أفضل فوائد العناية بالجليسرين',
  benefitsDesc: 'تركيبة مصممة بعناية لإعطاء بشرتك كل ما تحتاجه - الترطيب والحماية والتوهج الصحي الطبيعي.',
  
  // How To Use
  simpleRoutine: 'روتين بسيط',
  howToUseTitle: 'كيفية استخدام جليسوليد',
  howToUseDesc: 'اتبع هذه الخطوات البسيطة للحصول على أفضل النتائج وبشرة مرطبة بشكل جميل طوال اليوم.',
  step1Title: 'نظف بشرتك',
  step1Desc: 'ابدأ ببشرة نظيفة ورطبة قليلاً. اغسل برفق وجفف بالتربيت، مع ترك القليل من الرطوبة للمساعدة في الامتصاص.',
  step2Title: 'ضع كريم جليسوليد',
  step2Desc: 'خذ كمية صغيرة من كريم جليسوليد ودلكها بالتساوي على بشرتك بحركات دائرية لطيفة.',
  step3Title: 'استمتع ببشرة ناعمة',
  step3Desc: 'اترك بضع لحظات للامتصاص الكامل. استمتع بترطيب 24 ساعة وبشرة أكثر نعومة وصحة بشكل ملحوظ.',
  
  // Order Modal
  orderModal: 'اطلب',
  finalizeOrder: 'إتمام طلبك',
  fillInfo: 'املأ معلوماتك، سنتصل بك للتأكيد.',
  deliveryInfo: 'معلومات التوصيل',
  firstName: 'الاسم الأول',
  lastName: 'اسم العائلة',
  phone: 'الهاتف',
  fullAddress: 'العنوان الكامل',
  region: 'المنطقة',
  selectRegion: 'اختر منطقتك',
  addressPlaceholder: 'الشارع، المدينة...',
  shipping: 'التوصيل',
  freeShipping: 'مجاني',
  total: 'المجموع',
  confirmOrder: 'تأكيد الطلب',
  cashOnDelivery: 'الدفع عند الاستلام',
  dataProtected: 'بيانات محمية',
  orderConfirmed: 'تم تأكيد الطلب!',
  thankYou: 'شكراً',
  contactMessage: 'سنتصل بك على',
  deliveryTime48h: 'التوصيل 24-48 ساعة',
  cashPayment: 'الدفع عند الاستلام',
  
  // Regions
  tunis: 'تونس',
  ariana: 'أريانة',
  benArous: 'بن عروس',
  manouba: 'منوبة',
  nabeul: 'نابل',
  zaghouan: 'زغوان',
  bizerte: 'بنزرت',
  beja: 'باجة',
  jendouba: 'جندوبة',
  kef: 'الكاف',
  siliana: 'سليانة',
  sousse: 'سوسة',
  monastir: 'المنستير',
  mahdia: 'المهدية',
  sfax: 'صفاقس',
  kairouan: 'القيروان',
  kasserine: 'القصرين',
  sidiBouzid: 'سيدي بوزيد',
  gabes: 'قابس',
  medenine: 'مدنين',
  tataouine: 'تطاوين',
  gafsa: 'قفصة',
  tozeur: 'توزر',
  kebili: 'قبلي',
  
  // Footer
  footerDesc: 'موثوق من قبل العائلات في جميع أنحاء العالم لأكثر من 50 عامًا. العناية بالبشرة بالجليسرين النقي التي تغذي وتحمي وتجدد كل أنواع البشرة.',
  getInTouch: 'تواصل معنا',
  ourProductsFooter: 'منتجاتنا',
  quickLinks: 'روابط سريعة',
  aboutUs: 'من نحن',
  contactUs: 'اتصل بنا',
  privacyPolicy: 'سياسة الخصوصية',
  termsConditions: 'الشروط والأحكام',
  allRightsReserved: 'جميع الحقوق محفوظة.',
  
  // General
  currency: 'د.ت',
  close: 'إغلاق',
};

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLang = signal<Language>('fr');
  
  readonly language = this.currentLang.asReadonly();
  
  get translations(): Translations {
    return this.currentLang() === 'fr' ? FR_TRANSLATIONS : AR_TRANSLATIONS;
  }
  
  get isRTL(): boolean {
    return this.currentLang() === 'ar';
  }
  
  get dir(): 'ltr' | 'rtl' {
    return this.currentLang() === 'ar' ? 'rtl' : 'ltr';
  }
  
  setLanguage(lang: Language): void {
    this.currentLang.set(lang);
    document.documentElement.dir = this.dir;
    document.documentElement.lang = lang;
  }
  
  toggleLanguage(): void {
    this.setLanguage(this.currentLang() === 'fr' ? 'ar' : 'fr');
  }
  
  getRegions(): { key: string; name: string }[] {
    const t = this.translations;
    return [
      { key: 'tunis', name: t.tunis },
      { key: 'ariana', name: t.ariana },
      { key: 'benArous', name: t.benArous },
      { key: 'manouba', name: t.manouba },
      { key: 'nabeul', name: t.nabeul },
      { key: 'zaghouan', name: t.zaghouan },
      { key: 'bizerte', name: t.bizerte },
      { key: 'beja', name: t.beja },
      { key: 'jendouba', name: t.jendouba },
      { key: 'kef', name: t.kef },
      { key: 'siliana', name: t.siliana },
      { key: 'sousse', name: t.sousse },
      { key: 'monastir', name: t.monastir },
      { key: 'mahdia', name: t.mahdia },
      { key: 'sfax', name: t.sfax },
      { key: 'kairouan', name: t.kairouan },
      { key: 'kasserine', name: t.kasserine },
      { key: 'sidiBouzid', name: t.sidiBouzid },
      { key: 'gabes', name: t.gabes },
      { key: 'medenine', name: t.medenine },
      { key: 'tataouine', name: t.tataouine },
      { key: 'gafsa', name: t.gafsa },
      { key: 'tozeur', name: t.tozeur },
      { key: 'kebili', name: t.kebili },
    ];
  }
}
