import { Language, ProductItem, PillarValue, WhatsAppServiceOption } from '../types';

export const ASSETS = {
  logo: 'https://i.ibb.co/hFMFVdTP/logvs.png',
  juPhoto: 'https://i.ibb.co/TxnvWShc/ju.png',
  juChefPhoto: 'https://i.ibb.co/Bh2t90N/jucilea.jpg',
  ebcLogo: 'https://i.ibb.co/XN3qK0f/logo-ebc-pdf.png',
  cakeBanner: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
  paoDeQueijo: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80',
  brigadeiro: 'https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=800&q=80',
  partyKit: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
};

export const CONTACT_LINKS = {
  menuUrl: 'https://leavalacio.vercel.app/',
  facebookUrl: 'https://www.facebook.com/valaciossweets/',
  instagramUrl: 'https://www.instagram.com/valacio_sweet/',
  whatsappNumber: '17327684298',
  whatsappDisplay: '+1 (732) 768-4298',
  ebcUrl: 'https://www.easybyzcreator.com',
  location: 'Joliet, Illinois, USA & Tradição Mineira 🇧🇷',
};

export const TRANSLATIONS = {
  pt: {
    langLabel: 'PT',
    langName: 'Português',
    subtitle: 'Doces Finos • Bolos Personalizados • Salgados Artesanais',
    chefBadge: 'Confeiteira & Fundadora',
    locationBadge: '📍 Joliet, Illinois, USA',
    bioIntro: 'De Lavras a Carmo do Paranaíba, meu amor pela confeitaria nasceu no coração de Minas Gerais.',
    readMore: 'Conheça a história de Lea',
    closeBio: 'Fechar história',
    quickActionsTitle: 'COMO POSSO TE ADOÇAR HOJE?',
    
    // Main Hero CTA
    mainCta: {
      tag: '⭐ CARDÁPIO DIGITAL OFICIAL',
      title: 'Acesse Nosso Cardápio & Faça Seu Pedido',
      description: 'Explore nossos bolos, docinhos finos, pães de queijo e kits festa com entrega facilitada!',
      buttonText: 'Abrir Cardápio Digital',
      url: CONTACT_LINKS.menuUrl,
    },

    // Social links bar
    socialLabels: {
      instagram: 'Instagram',
      instagramHandle: '@valacio_sweet',
      facebook: 'Facebook',
      facebookHandle: 'Valacio\'s Sweets',
      whatsapp: 'WhatsApp',
      whatsappHandle: '+1 (732) 768-4298',
      menu: 'Cardápio Online',
      menuHandle: 'leavalacio.vercel.app',
    },

    // Section Titles
    productsTitle: 'NOSSAS ESPECIALIDADES',
    productsSubtitle: 'Feito à mão com ingredientes nobres e a tradição de Minas',
    viewDetails: 'Ver detalhes',
    orderOnWa: 'Pedir pelo WhatsApp',
    orderOnMenu: 'Pedir no Cardápio',

    // Products
    products: [
      {
        id: 'bolos-decorados',
        title: 'Bolos Decorados & Festas',
        category: 'Personalizados',
        description: 'Bolos artísticos e molhadinhos com recheios nobres para aniversários, casamentos e celebrações.',
        badge: 'Mais Pedido',
        image: 'https://i.ibb.co/CKG9vh4G/bolo.jpg',
        tagline: 'Design exclusivo & massa fofinha',
        actionUrl: CONTACT_LINKS.menuUrl,
        whatsappMessage: 'Olá Lea, estava navegando no seu link do insta e gostaria de tirar uma duvida com você.',
      },
      {
        id: 'pao-de-queijo',
        title: 'Pão de Queijo Mineiro',
        category: 'Tradição de Minas',
        description: 'A autêntica receita de Minas Gerais, crocante por fora e macio por dentro, com queijo de verdade.',
        badge: 'Tradição Pura',
        image: 'https://i.ibb.co/yB70ZfMz/patitour-2026-06-05-T114824-940.png',
        tagline: 'Receita de família mineira',
        actionUrl: CONTACT_LINKS.menuUrl,
        whatsappMessage: 'Olá Lea, estava navegando no seu link do insta e gostaria de tirar uma duvida com você.',
      },
      {
        id: 'doces-gourmet',
        title: 'Doces Gourmet & Brigadeiros',
        category: 'Doceria Fina',
        description: 'Brigadeiros tradicionais e gourmet, beijinho, ninho com Nutella, churros, pistache e caixinhas presenteáveis irresistíveis.',
        badge: 'Artesanal',
        image: 'https://i.ibb.co/4Zg1LfrZ/patitour-2026-03-21-T114642-027.png',
        tagline: 'Chocolate nobre e ponto perfeito',
        actionUrl: CONTACT_LINKS.menuUrl,
        whatsappMessage: 'Olá Lea, estava navegando no seu link do insta e gostaria de tirar uma duvida com você.',
      },
      {
        id: 'kit-festa',
        title: 'Kits Festa & Coffee Break',
        category: 'Eventos & Celebrações',
        description: 'Combinações completas com bolo, doces finos e salgadinhos quentinhos para comemorações sem estresse.',
        badge: 'Completo',
        image: 'https://i.ibb.co/mrKq0pw6/catering.png',
        tagline: 'Tudo pronto para sua festa',
        actionUrl: CONTACT_LINKS.menuUrl,
        whatsappMessage: 'Olá Lea, estava navegando no seu link do insta e gostaria de tirar uma duvida com você.',
      },
    ] as ProductItem[],

    // WhatsApp sections
    whatsappSectionTitle: 'FALE COM A CHEF NO WHATSAPP',
    whatsappSectionSubtitle: 'Tire dúvidas e consulte disponibilidade de datas',
    whatsappOrderNotice: 'Pedidos são realizados exclusivamente pelo Cardápio Digital',
    whatsappOptions: [
      {
        id: 'duvidas',
        title: 'Dúvidas & Disponibilidade',
        subtitle: 'Tire dúvidas sobre ingredientes, sabores, datas e atendimento para a sua semana.',
        badge: 'Atendimento Rápido',
        message: 'Olá Lea, estava navegando no seu link do insta e gostaria de tirar uma duvida com você.',
        icon: 'message',
        highlightColor: 'from-emerald-700/80 to-emerald-900/90',
      },
    ] as WhatsAppServiceOption[],

    // Story Highlights
    storyQuote: {
      headline: 'Tudo começou em Minas Gerais...',
      text: 'Valacio’s Sweets Party & Bites é a realização do sonho de Lea Valacio, confeiteira dedicada que há anos encanta paladares e celebra momentos especiais com suas criações artesanais.',
      minasText: 'De Lavras a Carmo do Paranaíba, meu amor pela confeitaria nasceu no coração do Brasil e hoje viaja até a sua mesa nos Estados Unidos.',
    },

    // 4 Pillars of Valacio's Sweets
    pillars: [
      {
        title: 'Sabor',
        description: 'Ingredientes nobres e frescos cuidadosamente selecionados para garantir um sabor inigualável.',
        icon: 'Sparkles',
      },
      {
        title: 'Criatividade',
        description: 'Bolos e doces personalizados para cada cliente, com designs exclusivos e inovadores.',
        icon: 'Palette',
      },
      {
        title: 'Dedicação',
        description: 'Apaixonada por confeitaria, dedicada a cada detalhe para oferecer a melhor experiência.',
        icon: 'Heart',
      },
      {
        title: 'Excelência',
        description: 'Compromisso com a qualidade e satisfação do cliente em cada criação.',
        icon: 'Award',
      },
    ] as PillarValue[],

    // Social follow section
    followInstagramTitle: 'SIGA NO INSTAGRAM',
    followInstagramSubtitle: 'Acompanhe os bastidores e as delícias do dia a dia',
    followButton: 'Seguir @valacio_sweet',

    // Modal full bio
    bioModal: {
      title: 'A História de Lea Valacio',
      subtitle: 'Tradição Doce, Sabor Inesquecível',
      p1: 'Mais do que uma confeitaria, a Valacio\'s Sweets é uma história de amor, persistência e paixão pelo açúcar.',
      p2: 'Valacio’s Sweets Party & Bites é o sonho que se tornou realidade para Lea Valacio, confeiteira talentosa que transforma os ingredientes mais simples em verdadeiras obras de arte culinárias, utilizando técnicas tradicionais mineiras combinadas com inovação na confeitaria moderna.',
      p3: 'De Lavras a Carmo do Paranaíba, até o aconchego de sua cozinha nos Estados Unidos, Lea prepara bolos decorados, doces finos, pães de queijo e salgadinhos que conquistam os olhos e o paladar de quem experimenta.',
      p4: 'Mais do que doces, oferecemos uma experiência completa para nossos clientes — desde a criação personalizada de bolos até a atenção minuciosa aos detalhes para tornar cada celebração inesquecível.',
      quoteHighlight: '"Seja para uma festa inesquecível ou um momento doce em família, é uma honra fazer parte da sua história."',
    },

    share: 'Compartilhar',
    copiedToast: 'Link copiado para a área de transferência!',
    qrCodeTitle: 'QR Code de Valacio\'s Sweets',
    qrCodeSubtitle: 'Aponte a câmera do celular para abrir o perfil',
    devBy: 'DESENVOLVIDO POR',
  },

  en: {
    langLabel: 'EN',
    langName: 'English',
    subtitle: 'Fine Sweets • Custom Decorated Cakes • Artisan Brazilian Bites',
    chefBadge: 'Pastry Chef & Founder',
    locationBadge: '📍 New Jersey, USA',
    bioIntro: 'From Lavras to Carmo do Paranaíba, my love for pastry was born in the heart of Minas Gerais, Brazil.',
    readMore: 'Meet Lea & Her Story',
    closeBio: 'Close Story',
    quickActionsTitle: 'HOW CAN I SWEETEN YOUR DAY?',

    // Main Hero CTA
    mainCta: {
      tag: '⭐ OFFICIAL DIGITAL MENU',
      title: 'Access Our Digital Menu & Order Online',
      description: 'Explore custom cakes, gourmet brigadeiros, authentic cheese bread, and party packs with easy ordering!',
      buttonText: 'Open Digital Menu',
      url: CONTACT_LINKS.menuUrl,
    },

    // Social links bar
    socialLabels: {
      instagram: 'Instagram',
      instagramHandle: '@valacio_sweet',
      facebook: 'Facebook',
      facebookHandle: 'Valacio\'s Sweets',
      whatsapp: 'WhatsApp',
      whatsappHandle: '+1 (732) 768-4298',
      menu: 'Online Menu',
      menuHandle: 'leavalacio.vercel.app',
    },

    // Section Titles
    productsTitle: 'OUR SIGNATURE SPECIALTIES',
    productsSubtitle: 'Handcrafted with premium ingredients and rich Brazilian heritage',
    viewDetails: 'View details',
    orderOnWa: 'Order on WhatsApp',
    orderOnMenu: 'Order on Menu',

    // Products
    products: [
      {
        id: 'bolos-decorados',
        title: 'Custom Decorated Party Cakes',
        category: 'Custom Cakes',
        description: 'Artistic, moist custom cakes with rich fillings for birthdays, weddings, and milestones.',
        badge: 'Best Seller',
        image: 'https://i.ibb.co/CKG9vh4G/bolo.jpg',
        tagline: 'Custom design & fluffy texture',
        actionUrl: CONTACT_LINKS.menuUrl,
        whatsappMessage: 'Hello Lea, I was browsing your Instagram link and would like to ask you a question.',
      },
      {
        id: 'pao-de-queijo',
        title: 'Authentic Brazilian Cheese Bread',
        category: 'Minas Heritage',
        description: 'Traditional recipe from Minas Gerais, crispy golden on the outside and warm cheesy soft inside.',
        badge: 'Pure Tradition',
        image: 'https://i.ibb.co/yB70ZfMz/patitour-2026-06-05-T114824-940.png',
        tagline: 'Authentic family recipe',
        actionUrl: CONTACT_LINKS.menuUrl,
        whatsappMessage: 'Hello Lea, I was browsing your Instagram link and would like to ask you a question.',
      },
      {
        id: 'doces-gourmet',
        title: 'Gourmet Brigadeiros & Fine Sweets',
        category: 'Artisan Pastry',
        description: 'Traditional and gourmet brigadeiros, coconut kisses, Nido with Nutella, churros, pistachio, and irresistible gift boxes.',
        badge: 'Handcrafted',
        image: 'https://i.ibb.co/4Zg1LfrZ/patitour-2026-03-21-T114642-027.png',
        tagline: 'Premium cocoa & velvety texture',
        actionUrl: CONTACT_LINKS.menuUrl,
        whatsappMessage: 'Hello Lea, I was browsing your Instagram link and would like to ask you a question.',
      },
      {
        id: 'kit-festa',
        title: 'Party Packs & Event Catering',
        category: 'Events & Celebrations',
        description: 'All-in-one catering boxes featuring cake, fine sweets, and warm savory bites for stress-free hosting.',
        badge: 'All-in-One',
        image: 'https://i.ibb.co/mrKq0pw6/catering.png',
        tagline: 'Everything ready for your celebration',
        actionUrl: CONTACT_LINKS.menuUrl,
        whatsappMessage: 'Hello Lea, I was browsing your Instagram link and would like to ask you a question.',
      },
    ] as ProductItem[],

    // WhatsApp sections
    whatsappSectionTitle: 'CHAT ON WHATSAPP',
    whatsappSectionSubtitle: 'Direct questions & date availability inquiry',
    whatsappOrderNotice: 'All orders are placed exclusively via our Digital Menu',
    whatsappOptions: [
      {
        id: 'duvidas',
        title: 'Inquiries & Availability',
        subtitle: 'Questions regarding delivery dates, flavor menus, ingredients and weekly schedule.',
        badge: 'Fast Response',
        message: 'Hello Lea, I was browsing your Instagram link and would like to ask you a question.',
        icon: 'message',
        highlightColor: 'from-emerald-700/80 to-emerald-900/90',
      },
    ] as WhatsAppServiceOption[],

    // Story Highlights
    storyQuote: {
      headline: 'It all started in Minas Gerais...',
      text: 'Valacio’s Sweets Party & Bites is the dream come true for Lea Valacio, a dedicated pastry chef who has been delighting palates and celebrating special moments with her delicious creations for years.',
      minasText: 'From Lavras to Carmo do Paranaíba, my passion for confectionery was born in the heart of Brazil and now travels right to your table in the USA.',
    },

    // 4 Pillars of Valacio's Sweets
    pillars: [
      {
        title: 'Taste',
        description: 'Fresh, high-quality ingredients, carefully selected to guarantee an unmatched flavor.',
        icon: 'Sparkles',
      },
      {
        title: 'Creativity',
        description: 'Personalized cakes and sweets for each customer, with unique and innovative designs.',
        icon: 'Palette',
      },
      {
        title: 'Dedication',
        description: 'Passionate about confectionery, dedicated to every detail to offer the best possible experience.',
        icon: 'Heart',
      },
      {
        title: 'Excellence',
        description: 'A commitment to quality and customer satisfaction, reflected in every creation.',
        icon: 'Award',
      },
    ] as PillarValue[],

    // Social follow section
    followInstagramTitle: 'FOLLOW ON INSTAGRAM',
    followInstagramSubtitle: 'Catch kitchen behind-the-scenes and daily fresh bakes',
    followButton: 'Follow @valacio_sweet',

    // Modal full bio
    bioModal: {
      title: 'The Story of Lea Valacio',
      subtitle: 'Sweet Tradition, Unforgettable Flavor',
      p1: 'More than a confectionery, Valacio\'s Sweets is a story of love, dedication, and passion for sweetness.',
      p2: 'Valacio’s Sweets Party & Bites is the dream come true for Lea Valacio, a dedicated pastry chef who transforms the simplest ingredients into culinary works of art, using traditional and innovative techniques.',
      p3: 'From Lavras to Carmo do Paranaíba to the cozy warmth of her US kitchen, Valacio ensures decorated cakes, savory bites, and sweet treats that delight the eyes and conquer the palate.',
      p4: 'From custom creation of cakes and sweets for parties and events, to impeccable attention to detail, each occasion is made unique and unforgettable.',
      quoteHighlight: '"Whether for an unforgettable celebration or a sweet family moment, it is my joy to be part of your memories."',
    },

    share: 'Share',
    copiedToast: 'Link copied to clipboard!',
    qrCodeTitle: 'Valacio\'s Sweets QR Code',
    qrCodeSubtitle: 'Scan with your smartphone camera to open profile',
    devBy: 'DEVELOPED BY',
  },
};
