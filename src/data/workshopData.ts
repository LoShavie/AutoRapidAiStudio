import { ServiceItem, Testimonial } from '../types';

export const WORKSHOP_SERVICES: ServiceItem[] = [
  {
    id: 'mecanica-rapida',
    category: 'rapida',
    title: 'Mecánica Rápida',
    shortDesc: 'Mantenimiento en el día. Cambio de aceite, filtros, frenos, batería y revisión de puntos de seguridad.',
    fullDesc: 'Operaciones de mantenimiento preventivo y sustitución rápida realizadas por mecánicos con recambios de primeras marcas.',
    iconName: 'Zap',
    popular: true,
    includes: [
      'Cambio de aceite y filtro homologado',
      'Sustitución de filtros (aire, habitáculo, combustible)',
      'Inspección y sustitución de pastillas y discos de freno',
      'Comprobación de niveles y batería',
      'Revisión visual de puntos de seguridad'
    ]
  },
  {
    id: 'mecanica-general',
    category: 'general',
    title: 'Mecánica General',
    shortDesc: 'Reparaciones integrales. Correas de distribución, embragues, suspensión, escape y motor.',
    fullDesc: 'Intervenciones mecánicas para cualquier marca y modelo con herramientas profesionales y garantía oficial.',
    iconName: 'Wrench',
    popular: true,
    includes: [
      'Kit completo de distribución y bomba de agua',
      'Sustitución de embrague y volante bimasa',
      'Amortiguadores, brazos de suspensión y rótulas',
      'Reparación y puesta a punto de motor',
      'Sistemas de escape y catalizadores'
    ]
  },
  {
    id: 'diagnosis-electronica',
    category: 'diagnosis',
    title: 'Diagnosis Electrónica',
    shortDesc: 'Detección y resolución de testigos de avería en cuadro, fallos eléctricos y lectura de centralitas.',
    fullDesc: 'Equipos de diagnosis multimarca avanzados para identificar fallos electrónicos, sensores y borrado de errores.',
    iconName: 'Cpu',
    includes: [
      'Lectura y borrado de fallos de centralita (ECU, ABS, Airbag)',
      'Identificación de anomalías de motor y sensores',
      'Regeneración y control de filtro de partículas (FAP)',
      'Comprobación del sistema de inyección y encendido'
    ]
  },
  {
    id: 'revision-preitv',
    category: 'itv',
    title: 'Revisión Pre-ITV',
    shortDesc: 'Revisión completa de los puntos clave de inspección para asegurar el resultado favorable.',
    fullDesc: 'Revisamos luces, emisiones, frenos, neumáticos, holguras y dirección antes de pasar la ITV.',
    iconName: 'CheckCircle2',
    popular: true,
    includes: [
      'Comprobación de alumbrado y señalización',
      'Control de emisiones y gases de escape',
      'Eficacia y equilibrio de frenada',
      'Estado de neumáticos y holguras de dirección'
    ]
  },
  {
    id: 'neumaticos-alineacion',
    category: 'neumaticos',
    title: 'Neumáticos y Alineación',
    shortDesc: 'Sustitución, equilibrado y alineación de dirección para garantizar agarre y seguridad.',
    fullDesc: 'Montaje de neumáticos de primeras marcas y alineación de precisión para un desgaste uniforme.',
    iconName: 'Disc',
    includes: [
      'Montaje y equilibrado de neumáticos',
      'Alineación y paralelo de dirección',
      'Comprobación de presiones y válvulas',
      'Revisión del estado de desgaste de la banda'
    ]
  },
  {
    id: 'climatizacion-ac',
    category: 'rapida',
    title: 'Aire Acondicionado y Clima',
    shortDesc: 'Carga de gas refrigerante, comprobación de fugas y desinfección del circuito.',
    fullDesc: 'Servicio de climatización para mantener el habitáculo a la temperatura óptima en cualquier época del año.',
    iconName: 'Wind',
    includes: [
      'Recarga de gas refrigerante',
      'Comprobación de estanqueidad y fugas',
      'Revisión del compresor y filtro de polen',
      'Tratamiento de limpieza de conductos'
    ]
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    author: 'Carlos M.',
    rating: 5,
    date: 'Cliente habitual',
    comment: 'Rápidos, honestos y muy profesionales. Me explicaron el problema del coche con claridad y la atención fue de 10.',
    service: 'Mecánica Rápida & Frenos',
    vehicle: 'Seat León',
    verified: true
  },
  {
    id: 'rev-2',
    author: 'Laura G.',
    rating: 5,
    date: 'Hace 2 semanas',
    comment: 'Llevé el coche por un ruido extraño. Me atendieron enseguida y lo solucionaron muy rápido. Taller de confianza en Manresa.',
    service: 'Mecánica General',
    vehicle: 'Volkswagen Golf',
    verified: true
  },
  {
    id: 'rev-3',
    author: 'Miquel P.',
    rating: 5,
    date: 'Hace 1 mes',
    comment: 'Muy buena atención tanto por teléfono como en persona. Revisaron el coche para la ITV y todo perfecto a la primera.',
    service: 'Revisión Pre-ITV',
    vehicle: 'Renault Captur',
    verified: true
  },
  {
    id: 'rev-4',
    author: 'Núria C.',
    rating: 5,
    date: 'Hace 1 mes',
    comment: 'Trato muy cercano y eficaz. Cambio de neumáticos y revisión rápida sin complicaciones. Totalmente recomendable.',
    service: 'Neumáticos',
    vehicle: 'Nissan Qashqai',
    verified: true
  }
];

export const WORKSHOP_CONTACT = {
  name: 'Auto Ràpid Manresa',
  legalName: 'Auto Ràpid Manresa S.L.',
  addressLine1: 'Ctra. del Pont de Vilomara, 120',
  city: '08242 Manresa, Barcelona',
  phone: '+34 624 37 90 05',
  phoneRaw: '+34624379005',
  whatsappNumber: '34624379005',
  whatsappDisplay: '+34 624 37 90 05',
  email: 'info@autorapidmanresa.es',
  hoursWeekday: 'Lunes a Viernes: 08:30 - 20:00 h',
  hoursSaturday: 'Sábados: 09:00 - 13:00 h',
  hoursSunday: 'Domingos: Cerrado',
  googleRating: 4.8,
  totalReviews: 218,
  googleMapsUrl: 'https://maps.google.com/?q=Auto+Rapid+Manresa+Ctra+del+Pont+de+Vilomara+120+Manresa'
};
