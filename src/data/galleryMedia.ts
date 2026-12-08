export interface GalleryPhoto {
  id: string;
  src: string;
  aspect: '16:9' | '4:3';
  category: {
    en: string;
    es: string;
  };
  title: {
    en: string;
    es: string;
  };
  caption: {
    en: string;
    es: string;
  };
  alt: {
    en: string;
    es: string;
  };
}

export interface GalleryVideo {
  id: string;
  vimeoId: string;
  vimeoUrl: string;
  thumbnailUrl: string;
  durationSeconds: number;
  title: {
    en: string;
    es: string;
  };
  caption: {
    en: string;
    es: string;
  };
}

const FEATURED_PHOTOS: GalleryPhoto[] = [
  {
    id: 'estate-golden-hour',
    src: '/src/assets/images/fve_hero_estate_1796668214626.jpg',
    aspect: '16:9',
    category: { en: 'Architecture', es: 'Arquitectura' },
    title: {
      en: 'Evening Silhouette Above Pantanillo',
      es: 'Silueta al Atardecer sobre Pantanillo',
    },
    caption: {
      en: 'Floor-to-ceiling glazing and cantilevered stone terraces suspended over the emerald slopes of San Pedro de los Milagros.',
      es: 'Muros de vidrio de piso a techo y terrazas en piedra suspendidas sobre las colinas verdes de San Pedro de los Milagros.',
    },
    alt: {
      en: 'Finca Bello Horizonte glass and concrete mountain villa overlooking misty Andean valleys at golden hour in Antioquia, Colombia',
      es: 'Finca Bello Horizonte casa campestre contemporánea de vidrio y concreto con vista a los valles andinos al atardecer en Antioquia, Colombia',
    },
  },
  {
    id: 'living-pavilion',
    src: '/src/assets/images/fve_living_glass_1796668222524.jpg',
    aspect: '4:3',
    category: { en: 'Living Pavilion', es: 'Salón Principal' },
    title: {
      en: 'Panoramic Glass Salon & Stone Hearth',
      es: 'Salón Panorámico de Vidrio y Chimenea',
    },
    caption: {
      en: 'Warm cedar ceilings, a wood-burning hearth, and sliding walls of glass that dissolve the boundary between salon and valley.',
      es: 'Techos en cedro cálido, chimenea de piedra y ventanales corredizos que integran el salón con el paisaje andino.',
    },
    alt: {
      en: 'Contemporary living room with floor-to-ceiling black glass walls, cedar ceiling, linen sofas, and stone fireplace facing Andean hills',
      es: 'Sala contemporánea con muros de vidrio de piso a techo, techo en madera de cedro, sofás en lino y chimenea frente a las montañas andinas',
    },
  },
  {
    id: 'terrace-bbq',
    src: '/src/assets/images/fve_terrace_bbq_1796668218800.jpg',
    aspect: '4:3',
    category: { en: 'Outdoor Living', es: 'Vida Exterior' },
    title: {
      en: 'Timber Pergola Terrace & BBQ Kitchen',
      es: 'Terraza con Pérgola y Zona BBQ',
    },
    caption: {
      en: 'Al fresco dining under heavy highland beams with a bespoke built-in grill and uninterrupted sunset views across the pastures.',
      es: 'Comedor al aire libre bajo vigas de madera con asador empotrado y vistas despejadas hacia los pastizales al atardecer.',
    },
    alt: {
      en: 'Open stone terrace with timber pergola, built-in stainless steel BBQ kitchen, and solid wood dining table facing Antioquia hills',
      es: 'Terraza abierta en piedra con pérgola de madera, cocina BBQ empotrada y mesa de comedor exterior frente a las colinas de Antioquia',
    },
  },
  {
    id: 'master-suite',
    src: '/src/assets/images/fve_master_suite_1796668228269.jpg',
    aspect: '4:3',
    category: { en: 'Suites', es: 'Habitaciones' },
    title: {
      en: 'Corner Glass Principal Suite',
      es: 'Suite Principal con Ventanal Esquinero',
    },
    caption: {
      en: 'Wake to morning mist drifting through the valley and birdsong across two full walls of unobstructed glass.',
      es: 'Despierta con la neblina matinal recorriendo el valle y el canto de las aves a través de dos muros completos de vidrio.',
    },
    alt: {
      en: 'Minimalist mountain estate master bedroom with corner floor-to-ceiling windows overlooking misty green Andean valleys',
      es: 'Habitación principal minimalista con ventanales esquineros de piso a techo y vista a la neblina matinal en los Andes',
    },
  },
  {
    id: 'kitchen-dining',
    src: '/src/assets/images/fve_kitchen_dining_1796668218561.jpg',
    aspect: '4:3',
    category: { en: 'Kitchen & Dining', es: 'Cocina y Comedor' },
    title: {
      en: 'Honed Stone Kitchen & Open Dining',
      es: 'Cocina en Piedra Mate y Comedor Abierto',
    },
    caption: {
      en: 'A dark basalt island and natural timber millwork opening directly onto the outdoor lounge deck for effortless entertaining.',
      es: 'Isla en basalto oscuro y carpintería en madera natural conectadas directamente con la terraza para compartir sin esfuerzo.',
    },
    alt: {
      en: 'Open-concept kitchen with dark honed stone island, natural oak cabinetry, and wooden dining table beside sliding glass doors to a mountain terrace',
      es: 'Cocina de concepto abierto con isla de piedra oscura, gabinetes de roble natural y mesa de comedor junto a puertas corredizas hacia la terraza',
    },
  },
  {
    id: 'valley-grounds',
    src: '/src/assets/images/fve_valley_grounds_1796668229329.jpg',
    aspect: '16:9',
    category: { en: 'Estate Grounds', es: 'El Terreno' },
    title: {
      en: 'Private Pastoral Acreage in Pantanillo',
      es: 'Privacidad Absoluta en Vereda Pantanillo',
    },
    caption: {
      en: 'Approached by a private gravel drive winding through native gardens and rolling meadows, completely shielded from neighbors.',
      es: 'Acceso por camino privado entre jardines nativos y praderas onduladas, en un entorno de absoluta tranquilidad.',
    },
    alt: {
      en: 'Aerial architectural view of Finca Bello Horizonte surrounded by private emerald meadows and Andean mountain ridges in San Pedro de los Milagros',
      es: 'Vista panorámica aérea de Finca Bello Horizonte rodeada de praderas privadas y montañas andinas en San Pedro de los Milagros',
    },
  },
];

/**
 * Editable Photo Slots 07–30.
 * To add your own photos later, replace `src: ''` with an image path (e.g. '/photos/photo-07.jpg')
 * or an external URL, and optionally customize the title/caption.
 */
const ADDITIONAL_PHOTO_SLOTS: Array<{
  id: string;
  src: string;
  categoryEn: string;
  categoryEs: string;
  titleEn: string;
  titleEs: string;
}> = [
  { id: 'photo-07', src: '', categoryEn: 'Architecture', categoryEs: 'Arquitectura', titleEn: 'Estate Facade & Morning Mist', titleEs: 'Fachada y Neblina Matinal' },
  { id: 'photo-08', src: '', categoryEn: 'Architecture', categoryEs: 'Arquitectura', titleEn: 'Cantilevered Deck Perspective', titleEs: 'Perspectiva de la Terraza Volada' },
  { id: 'photo-09', src: '', categoryEn: 'Living Pavilion', categoryEs: 'Salón Principal', titleEn: 'Main Lounge Seating & Valley Light', titleEs: 'Sala Principal y Luz del Valle' },
  { id: 'photo-10', src: '', categoryEn: 'Living Pavilion', categoryEs: 'Salón Principal', titleEn: 'Stone Fireplace & Timber Beams', titleEs: 'Chimenea de Piedra y Vigas de Madera' },
  { id: 'photo-11', src: '', categoryEn: 'Living Pavilion', categoryEs: 'Salón Principal', titleEn: 'Sliding Glass Threshold to Deck', titleEs: 'Ventanal Corredizo hacia la Terraza' },
  { id: 'photo-12', src: '', categoryEn: 'Kitchen & Dining', categoryEs: 'Cocina y Comedor', titleEn: 'Basalt Island & Culinary Details', titleEs: 'Isla en Basalto y Detalles de Cocina' },
  { id: 'photo-13', src: '', categoryEn: 'Kitchen & Dining', categoryEs: 'Cocina y Comedor', titleEn: 'Indoor Dining Table with Horizon View', titleEs: 'Comedor Interior con Vista al Horizonte' },
  { id: 'photo-14', src: '', categoryEn: 'Outdoor Living', categoryEs: 'Vida Exterior', titleEn: 'BBQ Pavilion & Stone Prep Counter', titleEs: 'Zona BBQ y Barra de Preparación' },
  { id: 'photo-15', src: '', categoryEn: 'Outdoor Living', categoryEs: 'Vida Exterior', titleEn: 'Al Fresco Dining Beneath Pergola', titleEs: 'Comedor Exterior bajo la Pérgola' },
  { id: 'photo-16', src: '', categoryEn: 'Outdoor Living', categoryEs: 'Vida Exterior', titleEn: 'Sunset Lounge & Open Terrace', titleEs: 'Terraza Abierta al Atardecer' },
  { id: 'photo-17', src: '', categoryEn: 'Suites', categoryEs: 'Habitaciones', titleEn: 'Principal Suite Panoramic Angle', titleEs: 'Ángulo Panorámico Suite Principal' },
  { id: 'photo-18', src: '', categoryEn: 'Suites', categoryEs: 'Habitaciones', titleEn: 'Principal Suite Private Bath', titleEs: 'Baño Privado Suite Principal' },
  { id: 'photo-19', src: '', categoryEn: 'Suites', categoryEs: 'Habitaciones', titleEn: 'Guest Suite One — Highland View', titleEs: 'Habitación de Huéspedes 1 — Vista Montaña' },
  { id: 'photo-20', src: '', categoryEn: 'Suites', categoryEs: 'Habitaciones', titleEn: 'Guest Suite Two — Garden Light', titleEs: 'Habitación de Huéspedes 2 — Luz de Jardín' },
  { id: 'photo-21', src: '', categoryEn: 'Suites', categoryEs: 'Habitaciones', titleEn: 'Guest Suite Three — Quiet Retreat', titleEs: 'Habitación de Huéspedes 3 — Refugio Tranquilo' },
  { id: 'photo-22', src: '', categoryEn: 'Suites', categoryEs: 'Habitaciones', titleEn: 'Curated Bath & Rain Shower', titleEs: 'Baño y Ducha Lluvia' },
  { id: 'photo-23', src: '', categoryEn: 'Quiet Spaces', categoryEs: 'Espacios de Calma', titleEn: 'Morning Coffee Reading Corner', titleEs: 'Rincón de Lectura y Café Matutino' },
  { id: 'photo-24', src: '', categoryEn: 'Quiet Spaces', categoryEs: 'Espacios de Calma', titleEn: 'Dedicated Remote Work Desk', titleEs: 'Espacio para Trabajo Remoto' },
  { id: 'photo-25', src: '', categoryEn: 'Estate Grounds', categoryEs: 'El Terreno', titleEn: 'Private Entrance Drive & Gates', titleEs: 'Entrada Privada y Portón' },
  { id: 'photo-26', src: '', categoryEn: 'Estate Grounds', categoryEs: 'El Terreno', titleEn: 'Native Gardens & Stone Walkways', titleEs: 'Jardines Nativos y Senderos en Piedra' },
  { id: 'photo-27', src: '', categoryEn: 'Estate Grounds', categoryEs: 'El Terreno', titleEn: 'Emerald Pastures of Pantanillo', titleEs: 'Praderas Verdes de Pantanillo' },
  { id: 'photo-28', src: '', categoryEn: 'Views', categoryEs: 'Vistas', titleEn: 'Andean Valley Sunrise Overlook', titleEs: 'Amanecer sobre el Valle Andino' },
  { id: 'photo-29', src: '', categoryEn: 'Views', categoryEs: 'Vistas', titleEn: 'Twilight Horizon & Evening Glow', titleEs: 'Horizonte al Anochecer' },
  { id: 'photo-30', src: '', categoryEn: 'Views', categoryEs: 'Vistas', titleEn: 'Aerial Panorama of Finca Bello Horizonte', titleEs: 'Panorámica Aérea de Finca Bello Horizonte' },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  ...FEATURED_PHOTOS,
  ...ADDITIONAL_PHOTO_SLOTS.map((slot, i): GalleryPhoto => {
    const num = String(i + 7).padStart(2, '0');
    return {
      id: slot.id,
      src: slot.src,
      aspect: (i + 6) % 3 === 0 ? '16:9' : '4:3',
      category: { en: slot.categoryEn, es: slot.categoryEs },
      title: { en: slot.titleEn, es: slot.titleEs },
      caption: {
        en: `Finca Bello Horizonte — Photo ${num} (${slot.categoryEn}). Ready for your custom estate photograph.`,
        es: `Finca Bello Horizonte — Foto ${num} (${slot.categoryEs}). Espacio listo para tu fotografía de la propiedad.`,
      },
      alt: {
        en: `Finca Bello Horizonte — ${slot.titleEn}`,
        es: `Finca Bello Horizonte — ${slot.titleEs}`,
      },
    };
  }),
];

export const GALLERY_VIDEOS: GalleryVideo[] = [
  {
    id: 'vimeo-main',
    vimeoId: '1253434967',
    vimeoUrl: 'https://vimeo.com/user266700442/fincabellohorizonte-main?share=copy',
    thumbnailUrl:
      'https://i.vimeocdn.com/video/2234880710-b1278266545c287f9f792e7ef239c3d60f880831345395a021838768fda918d3-d_1280?region=us',
    durationSeconds: 31,
    title: {
      en: 'Finca Bello Horizonte — Main Film',
      es: 'Finca Bello Horizonte — Video Principal',
    },
    caption: {
      en: 'Full architectural overview of Finca Bello Horizonte set above the emerald valleys of Pantanillo.',
      es: 'Recorrido arquitectónico principal por Finca Bello Horizonte sobre los valles verdes de Pantanillo.',
    },
  },
  {
    id: 'vimeo-02',
    vimeoId: '1253437767',
    vimeoUrl: 'https://vimeo.com/1253437767?share=copy',
    thumbnailUrl:
      'https://i.vimeocdn.com/video/2234884724-dab25aeb485f7f1423d61b7bd540bf16b175977b51ab6395dd33ad360366555a-d_1280?region=us',
    durationSeconds: 44,
    title: {
      en: 'Finca Bello Horizonte — 02',
      es: 'Finca Bello Horizonte — 02',
    },
    caption: {
      en: 'Video tour clip 02 showcasing the estate atmosphere and surrounding Andean landscape.',
      es: 'Recorrido en video 02 mostrando la atmósfera de la finca y el paisaje andino.',
    },
  },
  {
    id: 'vimeo-03',
    vimeoId: '1253437936',
    vimeoUrl: 'https://vimeo.com/1253437936?share=copy',
    thumbnailUrl:
      'https://i.vimeocdn.com/video/2234884925-6be72e504139c5eceb106cc1f77df0148794af00a69a9aeef4edc3323479845f-d_1280?region=us',
    durationSeconds: 25,
    title: {
      en: 'Finca Bello Horizonte — 03',
      es: 'Finca Bello Horizonte — 03',
    },
    caption: {
      en: 'Video tour clip 03 highlighting the glass living spaces and natural highland light.',
      es: 'Recorrido en video 03 destacando los espacios de vidrio y la luz natural de montaña.',
    },
  },
  {
    id: 'vimeo-04',
    vimeoId: '1253438696',
    vimeoUrl: 'https://vimeo.com/1253438696?share=copy',
    thumbnailUrl:
      'https://i.vimeocdn.com/video/2234886238-e617a3e9c42b74e71c43fc5a92173e871ee4f3e9f6653388a12e9c4dd0fc97f3-d_1280?region=us',
    durationSeconds: 31,
    title: {
      en: 'Finca Bello Horizonte — 04',
      es: 'Finca Bello Horizonte — 04',
    },
    caption: {
      en: 'Video tour clip 04 capturing indoor-outdoor transitions and open viewing terraces.',
      es: 'Recorrido en video 04 capturando la integración interior-exterior y las terrazas abiertas.',
    },
  },
  {
    id: 'vimeo-05',
    vimeoId: '1253438972',
    vimeoUrl: 'https://vimeo.com/1253438972?share=copy',
    thumbnailUrl:
      'https://i.vimeocdn.com/video/2234886622-6ae5bf65c6914ff985a86e82e51d8ce189fb0772882b26b5b9156c6d34d77c0f-d_1280?region=us',
    durationSeconds: 24,
    title: {
      en: 'Finca Bello Horizonte — 05',
      es: 'Finca Bello Horizonte — 05',
    },
    caption: {
      en: 'Video tour clip 05 exploring quiet mountain corners and pastoral surroundings.',
      es: 'Recorrido en video 05 explorando los rincones tranquilos y el entorno campestre.',
    },
  },
  {
    id: 'vimeo-06',
    vimeoId: '1253439080',
    vimeoUrl: 'https://vimeo.com/1253439080?share=copy',
    thumbnailUrl:
      'https://i.vimeocdn.com/video/2234886846-3d92ba708d0c23e27fb69047215352550ab8f1ef8f7e50366f9d57dedee7773e-d_1280?region=us',
    durationSeconds: 32,
    title: {
      en: 'Finca Bello Horizonte — 06',
      es: 'Finca Bello Horizonte — 06',
    },
    caption: {
      en: 'Video tour clip 06 gliding over the private grounds in San Pedro de los Milagros.',
      es: 'Recorrido en video 06 sobre el terreno privado en San Pedro de los Milagros.',
    },
  },
  {
    id: 'vimeo-07',
    vimeoId: '1253439180',
    vimeoUrl: 'https://vimeo.com/1253439180?share=copy',
    thumbnailUrl:
      'https://i.vimeocdn.com/video/2234887046-cbf0d774c9b1e5805351d536563a22abc69f59c5a9aa02bfa585406f2e12337c-d_1280?region=us',
    durationSeconds: 27,
    title: {
      en: 'Finca Bello Horizonte — 07',
      es: 'Finca Bello Horizonte — 07',
    },
    caption: {
      en: 'Video tour clip 07 showing twilight views across the Antioquia highlands.',
      es: 'Recorrido en video 07 mostrando vistas al atardecer sobre las montañas de Antioquia.',
    },
  },
];
