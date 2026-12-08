export type Language = 'en' | 'es';

export type { GalleryPhoto, GalleryVideo } from './galleryMedia';
export { GALLERY_PHOTOS, GALLERY_VIDEOS } from './galleryMedia';

export interface FeatureItem {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface FacilityCategory {
  title: string;
  items: string[];
}

export type { CountryDialOption } from './countryDialCodes';
export { COUNTRY_DIAL_CODES } from './countryDialCodes';

export const SITE_CONFIG = {
  propertyName: 'Finca Bello Horizonte',
  heroVideoSrc: '/Finca-Valle-Escondido-Hero-Background-Video.mp4',
  heroVimeoUrl: 'https://vimeo.com/user266700442/fincabellohorizonte-main',
  heroVimeoId: '1253434967',
  heroPosterSrc: '/src/assets/images/fve_hero_estate_1796668214626.jpg',
  airbnbUrl: 'https://www.airbnb.com/rooms/1664588626550933076',
  instagramUrl: 'https://www.instagram.com/bellohorizonte.sanpedro',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61589067925289',
  agentEmail: 'tatanvelez87@hotmail.com',
  whatsappNumber: '@tatanvelez',
  whatsappDisplay: '@tatanvelez',
  coordinates: '6.4694° N, 75.5572° W',
};

export interface CopyContent {
  metaTitle: string;
  nav: {
    about: string;
    features: string;
    facilities: string;
    gallery: string;
    inquire: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    locationLine: string;
    languagePrompt: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
  };
  about: {
    kicker: string;
    heading: string;
    lead: string;
    body: string;
    facts: Array<{ value: string; label: string }>;
  };
  features: {
    kicker: string;
    heading: string;
    intro: string;
    items: FeatureItem[];
  };
  facilities: {
    kicker: string;
    heading: string;
    intro: string;
    categories: FacilityCategory[];
  };
  gallery: {
    kicker: string;
    heading: string;
    intro: string;
    showAllButton: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
    photoOf: string;
    allTab: string;
    photosTab: string;
    videosTab: string;
    backToGrid: string;
    videosSectionHeading: string;
    videosSectionSubheading: string;
    photosSectionHeading: string;
    photosSectionSubheading: string;
    playVideo: string;
    expandMedia: string;
    photoSlotReady: string;
  };
  cta: {
    kicker: string;
    heading: string;
    description: string;
    rentCard: {
      eyebrow: string;
      title: string;
      copy: string;
      details: string;
      button: string;
    };
    buyCard: {
      eyebrow: string;
      title: string;
      copy: string;
      details: string;
      button: string;
    };
  };
  modal: {
    title: string;
    subtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    countryCodeLabel: string;
    countryLabel: string;
    countryPlaceholder: string;
    submitButton: string;
    cancelButton: string;
    closeLabel: string;
    recipientNote: string;
    successTitle: string;
    successBody: string;
    openEmailButton: string;
    copySummaryButton: string;
    copiedLabel: string;
    sendAnotherButton: string;
    errors: {
      fullName: string;
      email: string;
      phone: string;
      country: string;
    };
  };
  whatsapp: {
    ariaLabel: string;
    tooltip: string;
    prefillMessage: string;
  };
  footer: {
    tagline: string;
    location: string;
    rights: string;
    rentalOption: string;
    salesOption: string;
  };
}

export const CONTENT: Record<Language, CopyContent> = {
  en: {
    metaTitle: 'Finca Bello Horizonte — Contemporary Mountain Estate in Antioquia',
    nav: {
      about: 'About',
      features: 'Features',
      facilities: 'Facilities',
      gallery: 'Gallery',
      inquire: 'Inquire',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      locationLine: 'Pantanillo · San Pedro de los Milagros · Antioquia, Colombia',
      languagePrompt: 'Select language',
      headline: 'Where contemporary design meets the quiet of the Andes',
      subheadline:
        'A private glass-walled mountain estate surrounded by pastoral scenery and birdsong, just 1 hour and 15 minutes from Medellín. Available for private stays and acquisition.',
      primaryCta: 'Want to Rent',
      secondaryCta: 'Want to Buy',
      scrollHint: 'Explore the estate',
    },
    about: {
      kicker: 'Pantanillo District · 2,475 m elevation',
      heading: 'A private sanctuary carved into the green highlands of Antioquia',
      lead: 'Finca Bello Horizonte is a country house surrounded by spectacular scenery on the outskirts of San Pedro de los Milagros, where pastoral hills meet the stillness of highland birdsong.',
      body: 'Escape to a contemporary mountain estate in the Andes, where design meets nature. Surrounded by panoramic views, this private retreat features expansive glass walls, indoor and outdoor living areas, and quiet spaces for relaxing. Enjoy open terraces, a BBQ area, and complete privacy, just 1 hour and 15 minutes from Medellín — ideal for couples, families, or friends looking for a sophisticated getaway above all else.',
      facts: [
        { value: '1h 15m', label: 'Drive from Medellín' },
        { value: '360°', label: 'Andean valley & pasture views' },
        { value: '100%', label: 'Secluded private estate' },
        { value: 'Rent / Sale', label: 'Airbnb stays & private ownership' },
      ],
    },
    features: {
      kicker: 'Architectural Signatures',
      heading: 'Composed for stillness, light, and uninterrupted horizon',
      intro: 'Every sightline, material, and threshold was conceived to bring the crisp Antioquia highlands directly into daily living.',
      items: [
        {
          number: '01.',
          title: 'Expansive Glass Walls',
          summary: 'Floor-to-ceiling glazing frames every room as a living landscape.',
          detail: 'Full-height sliding panels pull back cleanly so morning mist, highland light, and birdsong move freely through the house.',
        },
        {
          number: '02.',
          title: 'Seamless Indoor–Outdoor Living',
          summary: 'Generous salons flow straight onto cantilevered stone decks.',
          detail: 'Gather around the indoor stone hearth as dusk settles, or dine beneath the timber pergola overlooking the valley.',
        },
        {
          number: '03.',
          title: 'Complete Highland Privacy',
          summary: 'Set within rural Pantanillo pastures with zero visual intrusion.',
          detail: 'Surrounded by rolling emerald farmland and native flora, offering unhurried seclusion for couples, families, or close friends.',
        },
        {
          number: '04.',
          title: 'Effortless Proximity to Medellín',
          summary: 'Remote tranquility just 1 hour and 15 minutes from the city.',
          detail: 'Accessible paved highway routes to San Pedro de los Milagros followed by a scenic rural approach to the estate gates.',
        },
      ],
    },
    facilities: {
      kicker: 'Estate Facilities',
      heading: 'Every comfort for unhurried highland stays',
      intro: 'Thoughtfully equipped for weekend escapes, extended remote retreats, or turnkey ownership.',
      categories: [
        {
          title: 'Outdoor & Grounds',
          items: [
            'Expansive open viewing terraces with valley panoramas',
            'Covered BBQ pavilion with built-in grill and stone prep counter',
            'Al fresco solid-wood dining table beneath timber pergola',
            'Private landscaped gardens, pastoral walks, and gated parking',
          ],
        },
        {
          title: 'Living & Culinary',
          items: [
            'Floor-to-ceiling glass living salon with panoramic sightlines',
            'Wood-burning stone fireplace for crisp Andean evenings',
            'Fully equipped contemporary kitchen with honed basalt island',
            'Indoor dining pavilion opening directly to the deck',
          ],
        },
        {
          title: 'Rest & Quiet Spaces',
          items: [
            'Panoramic suites with organic linen bedding and valley views',
            'Quiet reading corners designed for morning coffee and birdsong',
            'High-speed Wi-Fi and dedicated workspaces for remote stays',
            'Hot water rain showers and curated bath essentials',
          ],
        },
      ],
    },
    gallery: {
      kicker: 'Photo Gallery',
      heading: 'Inside and around Finca Bello Horizonte',
      intro: 'Select any photograph to open the full-screen architectural lightbox.',
      showAllButton: 'Show all photos and videos',
      closeLightbox: 'Close photo and video gallery',
      prevPhoto: 'Previous item',
      nextPhoto: 'Next item',
      photoOf: 'of',
      allTab: 'All',
      photosTab: 'Photos',
      videosTab: 'Videos',
      backToGrid: 'All photos & videos',
      videosSectionHeading: 'Estate Videos',
      videosSectionSubheading: 'Cinematic walkthroughs hosted on Vimeo — play inline or expand to full screen.',
      photosSectionHeading: 'Photo Tour',
      photosSectionSubheading: '30 curated architectural frames and ready-to-fill estate photography slots.',
      playVideo: 'Play video',
      expandMedia: 'Open in full-screen viewer',
      photoSlotReady: 'Photo slot ready to add',
    },
    cta: {
      kicker: 'Stay or Acquire',
      heading: 'Experience the estate for a weekend — or make it yours',
      description: 'Finca Bello Horizonte is currently hosted on Airbnb for private retreats while selectively open to purchase inquiries through our dedicated property agent.',
      rentCard: {
        eyebrow: 'Private Getaways',
        title: 'Reserve on Airbnb',
        copy: 'Ideal for couples, families, or close friends seeking restorative quiet, mountain views, and contemporary comfort 1h15 from Medellín.',
        details: 'Check seasonal availability, nightly rates, and instant booking directly on our official listing.',
        button: 'Want to Rent',
      },
      buyCard: {
        eyebrow: 'Private Sale Inquiry',
        title: 'Acquire Finca Bello Horizonte',
        copy: 'The owner is considering a private sale of the estate. Speak directly with our property agent for the architectural dossier, land specs, and private viewing schedule.',
        details: 'Direct email dispatch to the estate representative · Discreet private viewings by appointment.',
        button: 'Want to Buy',
      },
    },
    modal: {
      title: 'Connect with a Property Agent',
      subtitle: 'Leave your details below to receive the private sale dossier, pricing guidance, and viewing availability for Finca Bello Horizonte via email.',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g. Camila Restrepo',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '300 555 0194',
      countryCodeLabel: 'Country Code',
      countryLabel: 'Country of Residence',
      countryPlaceholder: 'e.g. Colombia, United States, Spain',
      submitButton: 'Send Inquiry via Email',
      cancelButton: 'Cancel',
      closeLabel: 'Close inquiry form',
      recipientNote: 'Your inquiry will be formatted and prepared for direct email delivery to',
      successTitle: 'Inquiry Ready to Send',
      successBody: 'Your email client has been triggered with your formatted inquiry for Finca Bello Horizonte. You can also relaunch your email app or copy the details below.',
      openEmailButton: 'Open in Email App',
      copySummaryButton: 'Copy Inquiry Details',
      copiedLabel: 'Copied to clipboard',
      sendAnotherButton: 'Edit Inquiry',
      errors: {
        fullName: 'Please enter your full name (at least 2 characters).',
        email: 'Please enter a valid email address.',
        phone: 'Please enter a valid phone number (7 to 15 digits).',
        country: 'Please enter your country.',
      },
    },
    whatsapp: {
      ariaLabel: 'Chat with Finca Bello Horizonte on WhatsApp',
      tooltip: 'Chat on WhatsApp',
      prefillMessage: 'Hello, I would like more information about Finca Bello Horizonte in San Pedro de los Milagros (rental or private sale).',
    },
    footer: {
      tagline: 'Contemporary mountain estate in Pantanillo, San Pedro de los Milagros, Antioquia.',
      location: '1h 15m from Medellín · Colombia',
      rights: 'Finca Bello Horizonte. All rights reserved.',
      rentalOption: 'Want to Rent',
      salesOption: 'Want to Buy',
    },
  },
  es: {
    metaTitle: 'Finca Bello Horizonte — Casa Campestre Contemporánea en Antioquia',
    nav: {
      about: 'La Finca',
      features: 'Características',
      facilities: 'Instalaciones',
      gallery: 'Galería',
      inquire: 'Consultar',
      menuOpen: 'Abrir menú de navegación',
      menuClose: 'Cerrar menú de navegación',
    },
    hero: {
      locationLine: 'Pantanillo · San Pedro de los Milagros · Antioquia, Colombia',
      languagePrompt: 'Elegir idioma',
      headline: 'Donde el diseño contemporáneo se encuentra con la calma de los Andes',
      subheadline:
        'Una finca privada de muros de vidrio rodeada de paisajes pastorales y el canto de las aves, a solo 1 hora y 15 minutos de Medellín. Disponible para alquiler y venta privada.',
      primaryCta: 'Quiero Alquilar',
      secondaryCta: 'Quiero Comprar',
      scrollHint: 'Explorar la propiedad',
    },
    about: {
      kicker: 'Vereda Pantanillo · 2.475 m s. n. m.',
      heading: 'Un refugio privado esculpido en las montañas verdes de Antioquia',
      lead: 'Finca Bello Horizonte es una casa de campo rodeada de paisajes espectaculares en las afueras de San Pedro de los Milagros, envuelta por praderas y el sonido sereno de las aves.',
      body: 'Escapa a una finca contemporánea de montaña en los Andes, donde el diseño se une con la naturaleza. Rodeado de vistas panorámicas, este refugio privado cuenta con amplios muros de vidrio, zonas sociales interiores y exteriores, y espacios tranquilos para descansar. Disfruta de terrazas abiertas, zona BBQ y privacidad total, a solo 1 hora y 15 minutos de Medellín: ideal para parejas, familias o amigos que buscan una escapada sofisticada por encima de todo.',
      facts: [
        { value: '1h 15m', label: 'Desde Medellín' },
        { value: '360°', label: 'Vistas al valle y praderas andinas' },
        { value: '100%', label: 'Privacidad en terreno rural' },
        { value: 'Renta / Venta', label: 'Estadías en Airbnb y venta privada' },
      ],
    },
    features: {
      kicker: 'Sellos Arquitectónicos',
      heading: 'Diseñada para la quietud, la luz natural y el horizonte abierto',
      intro: 'Cada visual, material y transición fue concebido para integrar el clima fresco de las montañas antioqueñas en la vida cotidiana.',
      items: [
        {
          number: '01.',
          title: 'Amplios Muros de Vidrio',
          summary: 'Ventanales de piso a techo que enmarcan cada estancia como un lienzo vivo.',
          detail: 'Puertas corredizas de gran formato permiten que la neblina matinal, la luz de montaña y el canto de las aves recorran la casa.',
        },
        {
          number: '02.',
          title: 'Vida Interior y Exterior Integrada',
          summary: 'Salones amplios que se extienden sin barreras hacia terrazas abiertas.',
          detail: 'Reúnete frente a la chimenea de piedra al caer la tarde o comparte una cena al aire libre bajo la pérgola de madera.',
        },
        {
          number: '03.',
          title: 'Privacidad Absoluta en la Montaña',
          summary: 'Ubicada entre pastizales en Pantanillo, completamente aislada del ruido.',
          detail: 'Rodeada de colinas verdes y vegetación nativa, ideal para parejas, familias o amigos que valoran la discreción y el descanso.',
        },
        {
          number: '04.',
          title: 'A 1 Hora y 15 Minutos de Medellín',
          summary: 'Tranquilidad rural con conexión rápida y cómoda hacia la ciudad.',
          detail: 'Acceso principal pavimentado hacia San Pedro de los Milagros seguido de un recorrido campestre escénico hasta la propiedad.',
        },
      ],
    },
    facilities: {
      kicker: 'Instalaciones de la Finca',
      heading: 'Cada detalle pensado para estadías sin afán',
      intro: 'Equipada para escapadas de fin de semana, temporadas de descanso remoto o adquisición llave en mano.',
      categories: [
        {
          title: 'Exteriores y Terreno',
          items: [
            'Terrazas abiertas panorámicas con vista despejada al valle',
            'Zona BBQ techada con asador empotrado y barra de preparación',
            'Comedor exterior en madera maciza bajo pérgola arquitectónica',
            'Jardines privados, senderos campestres y parqueadero seguro',
          ],
        },
        {
          title: 'Zonas Sociales y Cocina',
          items: [
            'Salón principal de muros de vidrio con vista panorámica',
            'Chimenea de piedra a leña para las noches frescas andinas',
            'Cocina contemporánea totalmente equipada con isla en piedra oscura',
            'Comedor interior conectado directamente con la terraza',
          ],
        },
        {
          title: 'Descanso y Quietud',
          items: [
            'Habitaciones panorámicas con lencería natural y vista a las colinas',
            'Rincones tranquilos para lectura, café matutino y contemplación',
            'Wi-Fi de alta velocidad y espacios cómodos para trabajo remoto',
            'Duchas con agua caliente y amenidades cuidadosamente seleccionadas',
          ],
        },
      ],
    },
    gallery: {
      kicker: 'Galería Fotográfica',
      heading: 'Espacios y paisajes de Finca Bello Horizonte',
      intro: 'Haz clic en cualquier fotografía para abrir la galería en pantalla completa.',
      showAllButton: 'Ver todas las fotos y videos',
      closeLightbox: 'Cerrar galería de fotos y videos',
      prevPhoto: 'Elemento anterior',
      nextPhoto: 'Siguiente elemento',
      photoOf: 'de',
      allTab: 'Todo',
      photosTab: 'Fotos',
      videosTab: 'Videos',
      backToGrid: 'Todas las fotos y videos',
      videosSectionHeading: 'Videos de la Finca',
      videosSectionSubheading: 'Recorridos en video desde Vimeo — reprodúcelos aquí o ábrelos en pantalla completa.',
      photosSectionHeading: 'Recorrido Fotográfico',
      photosSectionSubheading: '30 espacios de fotografía arquitectónica de la propiedad.',
      playVideo: 'Reproducir video',
      expandMedia: 'Ver en pantalla completa',
      photoSlotReady: 'Espacio de foto listo para agregar',
    },
    cta: {
      kicker: 'Alquiler o Adquisición',
      heading: 'Vive la finca por un fin de semana — o hazla tuya',
      description: 'Finca Bello Horizonte está disponible en Airbnb para estadías privadas y también abierta de manera selectiva a interesados en su compra a través de nuestro agente inmobiliario.',
      rentCard: {
        eyebrow: 'Estadías Privadas',
        title: 'Reservar en Airbnb',
        copy: 'Ideal para parejas, familias o amigos que buscan descanso, vistas panorámicas y arquitectura contemporánea a 1h15 de Medellín.',
        details: 'Consulta disponibilidad por fechas, tarifas y reserva directa en nuestra publicación oficial.',
        button: 'Quiero Alquilar',
      },
      buyCard: {
        eyebrow: 'Venta Privada',
        title: 'Adquirir Finca Bello Horizonte',
        copy: 'El propietario considera la venta privada de la propiedad. Conecta con nuestro agente inmobiliario para recibir el dossier arquitectónico, especificaciones y agendar una visita privada.',
        details: 'Envío directo por correo electrónico al representante · Visitas privadas con cita previa.',
        button: 'Quiero Comprar',
      },
    },
    modal: {
      title: 'Conectar con un Agente Inmobiliario',
      subtitle: 'Completa tus datos para recibir por correo electrónico el dossier de venta privada, información de valor y disponibilidad de visitas en Finca Bello Horizonte.',
      fullNameLabel: 'Nombre Completo',
      fullNamePlaceholder: 'Ej. Camila Restrepo',
      emailLabel: 'Correo Electrónico',
      emailPlaceholder: 'nombre@ejemplo.com',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '300 555 0194',
      countryCodeLabel: 'Indicativo',
      countryLabel: 'País de Residencia',
      countryPlaceholder: 'Ej. Colombia, Estados Unidos, España',
      submitButton: 'Enviar Consulta por Correo',
      cancelButton: 'Cancelar',
      closeLabel: 'Cerrar formulario',
      recipientNote: 'Tu consulta se preparará para envío directo por correo electrónico a',
      successTitle: 'Consulta Lista para Enviar',
      successBody: 'Se ha abierto tu aplicación de correo con los datos formateados para Finca Bello Horizonte. También puedes volver a abrir el correo o copiar el resumen abajo.',
      openEmailButton: 'Abrir en Aplicación de Correo',
      copySummaryButton: 'Copiar Resumen',
      copiedLabel: 'Copiado al portapapeles',
      sendAnotherButton: 'Editar Datos',
      errors: {
        fullName: 'Por favor ingresa tu nombre completo (mínimo 2 caracteres).',
        email: 'Por favor ingresa un correo electrónico válido.',
        phone: 'Por favor ingresa un número de teléfono válido (7 a 15 dígitos).',
        country: 'Por favor ingresa tu país.',
      },
    },
    whatsapp: {
      ariaLabel: 'Chatear con Finca Bello Horizonte por WhatsApp',
      tooltip: 'Escribir por WhatsApp',
      prefillMessage: 'Hola, me gustaría recibir más información sobre Finca Bello Horizonte en San Pedro de los Milagros (alquiler o venta).',
    },
    footer: {
      tagline: 'Casa campestre contemporánea en Pantanillo, San Pedro de los Milagros, Antioquia.',
      location: 'A 1h 15m de Medellín · Colombia',
      rights: 'Finca Bello Horizonte. Todos los derechos reservados.',
      rentalOption: 'Quiero Alquilar',
      salesOption: 'Quiero Comprar',
    },
  },
};
