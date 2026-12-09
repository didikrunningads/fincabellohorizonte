(function (root) {
  'use strict';

  /* ==========================================================================
   * 1. KONFIGURASI UTAMA (Edit tautan, email, WhatsApp, dan video hero di sini)
   * ========================================================================== */
  var SITE_CONFIG = {
    propertyName: 'Finca Bello Horizonte',
    heroVimeoUrl: 'https://vimeo.com/1253984579?share=copy',
    heroVimeoId: '1253984579',
    heroPosterSrc: './assets/images/fbh-front-01.jpg',
    airbnbUrl: 'https://www.airbnb.com/rooms/1664588626550933076',
    instagramUrl: 'https://www.instagram.com/bellohorizonte.sanpedro',
    facebookUrl: 'https://www.facebook.com/profile.php?id=61589067925289',
    agentEmail: 'tatanvelez87@hotmail.com',
    whatsappNumber: '@tatanvelez',
    whatsappDisplay: '@tatanvelez',
    coordinates: '6.4694° N, 75.5572° W',
  };

  /* ==========================================================================
   * 2. GALERI 30 FOTO (Foto 01–06 aktif; Foto 07–30 siap Anda isi sendiri)
   *    Cara menambah foto sendiri:
   *    1) Simpan foto Anda di folder `assets/images/` (misal `foto-07.jpg`)
   *    2) Ubah `src: ''` di bawah menjadi `src: './assets/images/foto-07.jpg'`
   * ========================================================================== */
  var FEATURED_PHOTOS = [
    {
      id: 'estate-golden-hour',
      src: './assets/images/fbh-front-03.jpg',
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
      src: './assets/images/fbh-front-04.jpg',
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
      src: './assets/images/fbh-front-05.jpg',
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
      src: './assets/images/fbh-front-06.jpg',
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
      src: './assets/images/fbh-front-07.jpg',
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
      src: './assets/images/fbh-front-08.jpg',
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

  var ADDITIONAL_PHOTO_SLOTS = [
    { id: 'photo-07', src: './assets/images/fbh-architecture-01.jpg', categoryEn: 'Architecture', categoryEs: 'Arquitectura', titleEn: 'Estate Facade & Morning Mist', titleEs: 'Fachada y Neblina Matinal' },
    { id: 'photo-08', src: './assets/images/fbh-architecture-02.jpg', categoryEn: 'Architecture', categoryEs: 'Arquitectura', titleEn: 'Cantilevered Deck Perspective', titleEs: 'Perspectiva de la Terraza Volada' },
    { id: 'photo-09', src: './assets/images/fbh-living-01.jpg', categoryEn: 'Living Pavilion', categoryEs: 'Salón Principal', titleEn: 'Main Lounge Seating & Valley Light', titleEs: 'Sala Principal y Luz del Valle' },
    { id: 'photo-10', src: './assets/images/fbh-living-02.jpg', categoryEn: 'Living Pavilion', categoryEs: 'Salón Principal', titleEn: 'Stone Fireplace & Timber Beams', titleEs: 'Chimenea de Piedra y Vigas de Madera' },
    { id: 'photo-11', src: './assets/images/fbh-living-03.jpg', categoryEn: 'Living Pavilion', categoryEs: 'Salón Principal', titleEn: 'Sliding Glass Threshold to Deck', titleEs: 'Ventanal Corredizo hacia la Terraza' },
    { id: 'photo-12', src: './assets/images/fbh-kitchen-01.jpg', categoryEn: 'Kitchen & Dining', categoryEs: 'Cocina y Comedor', titleEn: 'Basalt Island & Culinary Details', titleEs: 'Isla en Basalto y Detalles de Cocina' },
    { id: 'photo-13', src: './assets/images/fbh-kitchen-02.jpg', categoryEn: 'Kitchen & Dining', categoryEs: 'Cocina y Comedor', titleEn: 'Indoor Dining Table with Horizon View', titleEs: 'Comedor Interior con Vista al Horizonte' },
    { id: 'photo-14', src: './assets/images/fbh-outdoor-01.jpg', categoryEn: 'Outdoor Living', categoryEs: 'Vida Exterior', titleEn: 'BBQ Pavilion & Stone Prep Counter', titleEs: 'Zona BBQ y Barra de Preparación' },
    { id: 'photo-15', src: './assets/images/fbh-outdoor-02.jpg', categoryEn: 'Outdoor Living', categoryEs: 'Vida Exterior', titleEn: 'Al Fresco Dining Beneath Pergola', titleEs: 'Comedor Exterior bajo la Pérgola' },
    { id: 'photo-16', src: './assets/images/fbh-outdoor-03.jpg', categoryEn: 'Outdoor Living', categoryEs: 'Vida Exterior', titleEn: 'Sunset Lounge & Open Terrace', titleEs: 'Terraza Abierta al Atardecer' },
    { id: 'photo-17', src: './assets/images/fbh-suites-01.jpg', categoryEn: 'Suites', categoryEs: 'Habitaciones', titleEn: 'Principal Suite Panoramic Angle', titleEs: 'Ángulo Panorámico Suite Principal' },
    { id: 'photo-18', src: './assets/images/fbh-suites-02.jpg', categoryEn: 'Suites', categoryEs: 'Habitaciones', titleEn: 'Principal Suite Private Bath', titleEs: 'Baño Privado Suite Principal' },
    { id: 'photo-19', src: './assets/images/fbh-suites-03.jpg', categoryEn: 'Suites', categoryEs: 'Habitaciones', titleEn: 'Guest Suite One — Highland View', titleEs: 'Habitación de Huéspedes 1 — Vista Montaña' },
    { id: 'photo-20', src: './assets/images/fbh-suites-04.jpg', categoryEn: 'Suites', categoryEs: 'Habitaciones', titleEn: 'Guest Suite Two — Garden Light', titleEs: 'Habitación de Huéspedes 2 — Luz de Jardín' },
    { id: 'photo-21', src: './assets/images/fbh-suites-05.jpg', categoryEn: 'Suites', categoryEs: 'Habitaciones', titleEn: 'Guest Suite Three — Quiet Retreat', titleEs: 'Habitación de Huéspedes 3 — Refugio Tranquilo' },
    { id: 'photo-22', src: './assets/images/fbh-suites-06.jpg', categoryEn: 'Suites', categoryEs: 'Habitaciones', titleEn: 'Curated Bath & Rain Shower', titleEs: 'Baño y Ducha Lluvia' },
    { id: 'photo-23', src: './assets/images/fbh-quiet-01.jpg', categoryEn: 'Quiet Spaces', categoryEs: 'Espacios de Calma', titleEn: 'Morning Coffee Reading Corner', titleEs: 'Rincón de Lectura y Café Matutino' },
    { id: 'photo-24', src: './assets/images/fbh-quiet-02.jpg', categoryEn: 'Quiet Spaces', categoryEs: 'Espacios de Calma', titleEn: 'Dedicated Remote Work Desk', titleEs: 'Espacio para Trabajo Remoto' },
    { id: 'photo-25', src: './assets/images/fbh-estate-01.jpg', categoryEn: 'Estate Grounds', categoryEs: 'El Terreno', titleEn: 'Private Entrance Drive & Gates', titleEs: 'Entrada Privada y Portón' },
    { id: 'photo-26', src: './assets/images/fbh-estate-02.jpg', categoryEn: 'Estate Grounds', categoryEs: 'El Terreno', titleEn: 'Native Gardens & Stone Walkways', titleEs: 'Jardines Nativos y Senderos en Piedra' },
    { id: 'photo-27', src: './assets/images/fbh-estate-03.jpg', categoryEn: 'Estate Grounds', categoryEs: 'El Terreno', titleEn: 'Emerald Pastures of Pantanillo', titleEs: 'Praderas Verdes de Pantanillo' },
    { id: 'photo-28', src: './assets/images/fbh-views-01.jpg', categoryEn: 'Views', categoryEs: 'Vistas', titleEn: 'Andean Valley Sunrise Overlook', titleEs: 'Amanecer sobre el Valle Andino' },
    { id: 'photo-29', src: './assets/images/fbh-views-02.jpg', categoryEn: 'Views', categoryEs: 'Vistas', titleEn: 'Twilight Horizon & Evening Glow', titleEs: 'Horizonte al Anochecer' },
    { id: 'photo-30', src: './assets/images/fbh-views-03.jpg', categoryEn: 'Views', categoryEs: 'Vistas', titleEn: 'Aerial Panorama of Finca Bello Horizonte', titleEs: 'Panorámica Aérea de Finca Bello Horizonte' },
  ];

  var GALLERY_PHOTOS = FEATURED_PHOTOS.concat(
    ADDITIONAL_PHOTO_SLOTS.map(function (slot, i) {
      var num = String(i + 7);
      if (num.length < 2) num = '0' + num;
      return {
        id: slot.id,
        src: slot.src,
        aspect: (i + 6) % 3 === 0 ? '16:9' : '4:3',
        category: { en: slot.categoryEn, es: slot.categoryEs },
        title: { en: slot.titleEn, es: slot.titleEs },
        caption: {
          en: 'Finca Bello Horizonte — Photo ' + num + ' (' + slot.categoryEn + '). Ready for your custom estate photograph.',
          es: 'Finca Bello Horizonte — Foto ' + num + ' (' + slot.categoryEs + '). Espacio listo para tu fotografía de la propiedad.',
        },
        alt: {
          en: 'Finca Bello Horizonte — ' + slot.titleEn,
          es: 'Finca Bello Horizonte — ' + slot.titleEs,
        },
      };
    })
  );

  /* ==========================================================================
   * 3. VIDEO EMBED VIMEO (Tambahkan item baru di sini jika ada video tambahan)
   * ========================================================================== */
  var GALLERY_VIDEOS = [
    {
    id: 'vimeo-main',
    vimeoId: '1253984579',
    vimeoUrl: 'https://vimeo.com/1253984579?share=copy',
    thumbnailUrl:
      'https://i.vimeocdn.com/video/2234880710-b1278266545c287f9f792e7ef239c3d60f880831345395a021838768fda918d3-d_1280?region=us',
    durationSeconds: 31,
    title: {
      en: 'Luxury Glass Mountain Home Near Medellín, Colombia',
      es: 'Casa Moderna de Cristal Cerca de Medellín',
    },
    caption: {
      en: 'Tour this private glass mountain home with stone fireplace and countryside views near Medellín. Book on Airbnb or buy.',
      es: 'Recorre esta casa privada de cristal con chimenea y vistas campestres cerca de Medellín. Disponible en Airbnb o venta.',
    },
  },
  {
    id: 'vimeo-02',
    vimeoId: '1253996371',
    vimeoUrl: 'https://vimeo.com/1253996371?share=copy',
    thumbnailUrl: 'https://vumbnail.com/1253996371.jpg',
    durationSeconds: 44,
    title: {
      en: 'Open-Concept Glass Mountain Home Near Medellín, Colombia',
      es: 'Casa de Cristal con Terraza Cerca de Medellín',
    },
    caption: {
      en: 'Glass mountain home near Medellín with a panoramic BBQ terrace, modern kitchen, and countryside views. Book on Airbnb or buy.',
      es: 'Casa de cristal cerca de Medellín con terraza BBQ, cocina moderna y vistas campestres. Disponible en Airbnb o venta.',
    },
  },
  {
    id: 'vimeo-03',
    vimeoId: '1254001594',
    vimeoUrl: 'https://vimeo.com/1254001594?share=copy',
    thumbnailUrl: 'https://vumbnail.com/1254001594.jpg',
    durationSeconds: 25,
    title: {
      en: 'Glass Mountain Home Kitchen & Open Living',
      es: 'Cocina Moderna y Sala de Cristal Medellín',
    },
    caption: {
      en: 'Tour this private glass mountain home near Medellín featuring a modern kitchen island, wood ceilings, and serene countryside views.',
      es: 'Recorre esta casa de montaña en cristal cerca de Medellín con isla de cocina, techos de madera y vistas campestres.',
    },
  },
  {
    id: 'vimeo-04',
    vimeoId: '1254017939',
    vimeoUrl: 'https://vimeo.com/1254017939?share=copy',
    thumbnailUrl: 'https://vumbnail.com/1254017939.jpg',
    durationSeconds: 31,
    title: {
      en: 'Panoramic Glass Living Room & Stone Fireplace',
      es: 'Sala de Cristal y Chimenea Cerca de Medellín',
    },
    caption: {
      en: 'Relax in this private glass mountain retreat near Medellín with a stone fireplace, dining area, and sweeping green countryside views.',
      es: 'Relájate en este retiro de montaña cerca de Medellín con chimenea de piedra, comedor elegante y vistas panorámicas campestres.',
    },
  },
  {
    id: 'vimeo-05',
    vimeoId: '1254017941',
    vimeoUrl: 'https://vimeo.com/1254017941?share=copy',
    thumbnailUrl: 'https://vumbnail.com/1254017941.jpg',
    durationSeconds: 24,
    title: {
      en: 'Mountain Home Dining Room & Wine Bar',
      es: 'Comedor de Madera y Bar Privado Medellín',
    },
    caption: {
      en: 'Explore this glass mountain home near Medellín featuring a live-edge dining table, custom wine bar, kitchen island, and fireplace.',
      es: 'Explora esta casa de montaña cerca de Medellín con comedor de madera, bar de vinos, isla moderna y chimenea.',
    },
  },
  {
    id: 'vimeo-06',
    vimeoId: '1254017937',
    vimeoUrl: 'https://vimeo.com/1254017937?share=copy',
    thumbnailUrl: 'https://vumbnail.com/1254017937.jpg',
    durationSeconds: 32,
    title: {
      en: 'Indoor-Outdoor Glass Home & Panoramic Terrace',
      es: 'Terraza Panorámica y Sala de Cristal Medellín',
    },
    caption: {
      en: 'Step from the fireplace lounge onto a covered panoramic terrace with BBQ and lush countryside views near Medellín, Colombia.',
      es: 'Pasa de la sala con chimenea a una terraza cubierta con BBQ y vistas verdes campestres cerca de Medellín.',
    },
  },
  {
    id: 'vimeo-07',
    vimeoId: '1254017938',
    vimeoUrl: 'https://vimeo.com/1254017938?share=copy',
    thumbnailUrl: 'https://vumbnail.com/1254017938.jpg',
    durationSeconds: 27,
    title: {
      en: 'Cozy Window Seat & Modern Mountain Interior',
      es: 'Rincón de Lectura e Interior Moderno Medellín',
    },
    caption: {
      en: 'Discover this private glass mountain home near Medellín with a garden window seat, open living room, and modern staircase.',
      es: 'Descubre esta casa de cristal cerca de Medellín con asiento junto al jardín, sala abierta y escalera de diseño moderno.',
    },
  },
  ];

  /* ==========================================================================
   * 4. KODE TELEPON INTERNASIONAL (237 Negara)
   * ========================================================================== */
  var RAW_COUNTRY_DIAL_CODES = [
    ['+93', 'Afghanistan'], ['+355', 'Albania'], ['+213', 'Algeria'], ['+1-684', 'American Samoa'],
    ['+376', 'Andorra'], ['+244', 'Angola'], ['+1-264', 'Anguilla'], ['+1-268', 'Antigua and Barbuda'],
    ['+54', 'Argentina'], ['+374', 'Armenia'], ['+297', 'Aruba'], ['+61', 'Australia'],
    ['+43', 'Austria'], ['+994', 'Azerbaijan'], ['+1-242', 'Bahamas'], ['+973', 'Bahrain'],
    ['+880', 'Bangladesh'], ['+1-246', 'Barbados'], ['+375', 'Belarus'], ['+32', 'Belgium'],
    ['+501', 'Belize'], ['+229', 'Benin'], ['+1-441', 'Bermuda'], ['+975', 'Bhutan'],
    ['+591', 'Bolivia'], ['+387', 'Bosnia and Herzegovina'], ['+267', 'Botswana'], ['+55', 'Brazil'],
    ['+246', 'British Indian Ocean Territory'], ['+1-284', 'British Virgin Islands'], ['+673', 'Brunei'], ['+359', 'Bulgaria'],
    ['+226', 'Burkina Faso'], ['+257', 'Burundi'], ['+855', 'Cambodia'], ['+237', 'Cameroon'],
    ['+1', 'United States/Canada'], ['+238', 'Cape Verde'], ['+1-345', 'Cayman Islands'], ['+236', 'Central African Republic'],
    ['+235', 'Chad'], ['+56', 'Chile'], ['+86', 'China'], ['+61', 'Christmas Island'],
    ['+61', 'Cocos Islands'], ['+57', 'Colombia'], ['+269', 'Comoros'], ['+682', 'Cook Islands'],
    ['+506', 'Costa Rica'], ['+385', 'Croatia'], ['+53', 'Cuba'], ['+599', 'Curaçao'],
    ['+357', 'Cyprus'], ['+420', 'Czech Republic'], ['+243', 'Democratic Republic of the Congo'], ['+45', 'Denmark'],
    ['+253', 'Djibouti'], ['+1-767', 'Dominica'], ['+1-809', 'Dominican Republic'], ['+670', 'East Timor / Timor-Leste'],
    ['+593', 'Ecuador'], ['+20', 'Egypt'], ['+503', 'El Salvador'], ['+240', 'Equatorial Guinea'],
    ['+291', 'Eritrea'], ['+372', 'Estonia'], ['+268', 'Eswatini'], ['+251', 'Ethiopia'],
    ['+500', 'Falkland Islands'], ['+298', 'Faroe Islands'], ['+679', 'Fiji'], ['+358', 'Finland'],
    ['+33', 'France'], ['+594', 'French Guiana'], ['+689', 'French Polynesia'], ['+241', 'Gabon'],
    ['+220', 'Gambia'], ['+995', 'Georgia'], ['+49', 'Germany'], ['+233', 'Ghana'],
    ['+350', 'Gibraltar'], ['+30', 'Greece'], ['+299', 'Greenland'], ['+1-473', 'Grenada'],
    ['+590', 'Guadeloupe'], ['+1-671', 'Guam'], ['+502', 'Guatemala'], ['+44-1481', 'Guernsey'],
    ['+224', 'Guinea'], ['+245', 'Guinea-Bissau'], ['+592', 'Guyana'], ['+509', 'Haiti'],
    ['+504', 'Honduras'], ['+852', 'Hong Kong'], ['+36', 'Hungary'], ['+354', 'Iceland'],
    ['+91', 'India'], ['+62', 'Indonesia'], ['+98', 'Iran'], ['+964', 'Iraq'],
    ['+353', 'Ireland'], ['+44-1624', 'Isle of Man'], ['+972', 'Israel'], ['+39', 'Italy'],
    ['+225', 'Ivory Coast'], ['+1-876', 'Jamaica'], ['+81', 'Japan'], ['+44-1534', 'Jersey'],
    ['+962', 'Jordan'], ['+7', 'Kazakhstan'], ['+254', 'Kenya'], ['+686', 'Kiribati'],
    ['+383', 'Kosovo'], ['+965', 'Kuwait'], ['+996', 'Kyrgyzstan'], ['+856', 'Laos'],
    ['+371', 'Latvia'], ['+961', 'Lebanon'], ['+266', 'Lesotho'], ['+231', 'Liberia'],
    ['+218', 'Libya'], ['+423', 'Liechtenstein'], ['+370', 'Lithuania'], ['+352', 'Luxembourg'],
    ['+853', 'Macau'], ['+261', 'Madagascar'], ['+265', 'Malawi'], ['+60', 'Malaysia'],
    ['+960', 'Maldives'], ['+223', 'Mali'], ['+356', 'Malta'], ['+692', 'Marshall Islands'],
    ['+596', 'Martinique'], ['+222', 'Mauritania'], ['+230', 'Mauritius'], ['+262', 'Mayotte'],
    ['+52', 'Mexico'], ['+691', 'Micronesia'], ['+373', 'Moldova'], ['+377', 'Monaco'],
    ['+976', 'Mongolia'], ['+382', 'Montenegro'], ['+1-664', 'Montserrat'], ['+212', 'Morocco'],
    ['+258', 'Mozambique'], ['+95', 'Myanmar'], ['+264', 'Namibia'], ['+674', 'Nauru'],
    ['+977', 'Nepal'], ['+31', 'Netherlands'], ['+687', 'New Caledonia'], ['+64', 'New Zealand'],
    ['+505', 'Nicaragua'], ['+227', 'Niger'], ['+234', 'Nigeria'], ['+683', 'Niue'],
    ['+850', 'North Korea'], ['+389', 'North Macedonia'], ['+1-670', 'Northern Mariana Islands'], ['+47', 'Norway'],
    ['+968', 'Oman'], ['+92', 'Pakistan'], ['+680', 'Palau'], ['+970', 'Palestine'],
    ['+507', 'Panama'], ['+675', 'Papua New Guinea'], ['+595', 'Paraguay'], ['+51', 'Peru'],
    ['+63', 'Philippines'], ['+48', 'Poland'], ['+351', 'Portugal'], ['+1-787', 'Puerto Rico'],
    ['+974', 'Qatar'], ['+242', 'Republic of the Congo'], ['+262', 'Réunion'], ['+40', 'Romania'],
    ['+7', 'Russia'], ['+250', 'Rwanda'], ['+590', 'Saint Barthélemy'], ['+290', 'Saint Helena'],
    ['+1-869', 'Saint Kitts and Nevis'], ['+1-758', 'Saint Lucia'], ['+590', 'Saint Martin'], ['+508', 'Saint Pierre and Miquelon'],
    ['+1-784', 'Saint Vincent and the Grenadines'], ['+685', 'Samoa'], ['+378', 'San Marino'], ['+239', 'São Tomé and Príncipe'],
    ['+966', 'Saudi Arabia'], ['+221', 'Senegal'], ['+381', 'Serbia'], ['+248', 'Seychelles'],
    ['+232', 'Sierra Leone'], ['+65', 'Singapore'], ['+1-721', 'Sint Maarten'], ['+421', 'Slovakia'],
    ['+386', 'Slovenia'], ['+677', 'Solomon Islands'], ['+252', 'Somalia'], ['+27', 'South Africa'],
    ['+82', 'South Korea'], ['+211', 'South Sudan'], ['+34', 'Spain'], ['+94', 'Sri Lanka'],
    ['+249', 'Sudan'], ['+597', 'Suriname'], ['+46', 'Sweden'], ['+41', 'Switzerland'],
    ['+963', 'Syria'], ['+886', 'Taiwan'], ['+992', 'Tajikistan'], ['+255', 'Tanzania'],
    ['+66', 'Thailand'], ['+228', 'Togo'], ['+690', 'Tokelau'], ['+676', 'Tonga'],
    ['+1-868', 'Trinidad and Tobago'], ['+216', 'Tunisia'], ['+90', 'Turkey'], ['+993', 'Turkmenistan'],
    ['+1-649', 'Turks and Caicos Islands'], ['+688', 'Tuvalu'], ['+1-340', 'U.S. Virgin Islands'], ['+256', 'Uganda'],
    ['+380', 'Ukraine'], ['+971', 'United Arab Emirates'], ['+44', 'United Kingdom'], ['+598', 'Uruguay'],
    ['+998', 'Uzbekistan'], ['+678', 'Vanuatu'], ['+379', 'Vatican City'], ['+58', 'Venezuela'],
    ['+84', 'Vietnam'], ['+681', 'Wallis and Futuna'], ['+967', 'Yemen'], ['+260', 'Zambia'],
    ['+263', 'Zimbabwe'],
  ];

  var COUNTRY_DIAL_CODES = RAW_COUNTRY_DIAL_CODES.map(function (pair) {
    return {
      code: pair[0],
      country: pair[1],
      label: pair[0] + ' (' + pair[1] + ')',
    };
  });

  /* ==========================================================================
   * 5. KONTEN DUA BAHASA (English & Español)
   * ========================================================================== */
  var CONTENT = {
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
        headline: 'Where contemporary design meets the quiet of the Andes',
        subheadline:
          'A private glass-walled mountain estate surrounded by pastoral scenery and birdsong, just 1 hour and 15 minutes from Medellín. Available for private stays and acquisition.',
        primaryCta: 'Want to Rent',
        secondaryCta: 'Want to Buy',
        scrollHint: 'Explore the estate',
        posterAlt: 'Finca Bello Horizonte contemporary mountain estate in Antioquia at golden hour',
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
        closeShort: 'Close',
        prevPhoto: 'Previous item',
        nextPhoto: 'Next item',
        photoOf: 'of',
        allTab: 'All',
        photosTab: 'Photos',
        videosTab: 'Videos',
        backToGrid: 'All photos & videos',
        videosSectionHeading: 'Estate Videos',
        videosSectionSubheading: 'Cinematic walkthrough videos — play inline or expand to full screen.',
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
        submitButton: 'Send Inquiry',
        sendingButton: 'Sending...',
        cancelButton: 'Cancel',
        closeButton: 'Close',
        closeLabel: 'Close inquiry form',
        recipientNote: 'Your inquiry will be sent directly to',
        successTitle: 'Inquiry Sent Successfully',
        successBody: 'Thank you. Your inquiry for Finca Bello Horizonte has been delivered directly to our property agent. We will respond shortly.',
        fallbackTitle: 'Direct Send Unavailable Locally',
        fallbackBody: 'FormSubmit requires the page to be opened on a web server (http/https). You can still send your inquiry right now using your email app or copy the details below.',
        openEmailButton: 'Open in Email App',
        copySummaryButton: 'Copy Inquiry Details',
        copiedLabel: 'Copied to clipboard',
        sendAnotherButton: 'Send Another Inquiry',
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
        headline: 'Donde el diseño contemporáneo se encuentra con la calma de los Andes',
        subheadline:
          'Una finca privada de muros de vidrio rodeada de hermosos paisajes campestres y el canto de las aves, a solo 1 hora y 15 minutos de Medellín. Disponible para alquiler y venta privada.',
        primaryCta: 'Quiero Alquilar',
        secondaryCta: 'Quiero Comprar',
        scrollHint: 'Explorar la propiedad',
        posterAlt: 'Finca Bello Horizonte casa campestre contemporánea en las montañas de Antioquia al atardecer',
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
        heading: 'Diseñada para desconectar y descansar, disfrutando de luz natural y paisajes cautivadores',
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
        closeShort: 'Cerrar',
        prevPhoto: 'Elemento anterior',
        nextPhoto: 'Siguiente elemento',
        photoOf: 'de',
        allTab: 'Todo',
        photosTab: 'Fotos',
        videosTab: 'Videos',
        backToGrid: 'Todas las fotos y videos',
        videosSectionHeading: 'Videos de la Finca',
        videosSectionSubheading: 'Recorridos en video — reprodúcelos aquí o ábrelos en pantalla completa.',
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
        submitButton: 'Enviar Consulta',
        sendingButton: 'Enviando...',
        cancelButton: 'Cancelar',
        closeButton: 'Cerrar',
        closeLabel: 'Cerrar formulario',
        recipientNote: 'Tu consulta se enviará directamente a',
        successTitle: 'Consulta Enviada',
        successBody: 'Gracias. Tu consulta sobre Finca Bello Horizonte fue enviada directamente a nuestro agente inmobiliario. Responderemos pronto.',
        fallbackTitle: 'Envío Directo No Disponible en Archivo Local',
        fallbackBody: 'FormSubmit requiere que la página esté publicada en un servidor web (http/https). Puedes enviar tu consulta ahora con tu aplicación de correo o copiar el resumen abajo.',
        openEmailButton: 'Abrir en Aplicación de Correo',
        copySummaryButton: 'Copiar Resumen',
        copiedLabel: 'Copiado al portapapeles',
        sendAnotherButton: 'Enviar Otra Consulta',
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

  var data = {
    SITE_CONFIG: SITE_CONFIG,
    GALLERY_PHOTOS: GALLERY_PHOTOS,
    GALLERY_VIDEOS: GALLERY_VIDEOS,
    COUNTRY_DIAL_CODES: COUNTRY_DIAL_CODES,
    CONTENT: CONTENT,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = data;
  }
  root.FINCA_DATA = data;
})(typeof globalThis !== 'undefined' ? globalThis : window);
