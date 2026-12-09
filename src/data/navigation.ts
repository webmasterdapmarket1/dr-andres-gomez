export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface ProcedureNavItem {
  name: string;
  slug: string;
  href: string;
  description: string;
  badge?: string;
  subcategory?: 'contorno-corporal' | 'cirugia-mamaria';
}

export interface ProcedureCategoryNav {
  id: 'cirugia-corporal' | 'cirugia-facial' | 'cirugia-intima';
  name: string;
  slug: string;
  href: string;
  description: string;
  count: number;
  badge?: string;
  procedures: ProcedureNavItem[];
}

export const PROCEDURE_CATEGORIES: ProcedureCategoryNav[] = [
  {
    id: 'cirugia-corporal',
    name: 'Cirugía Corporal',
    slug: 'cirugia-corporal',
    href: '/procedimientos/cirugia-corporal',
    description: 'Moldeamiento corporal, retracción dérmica y cirugía mamaria con tecnología de última generación.',
    count: 17,
    badge: 'Alta Definición',
    procedures: [
      {
        name: 'Lipólisis Láser',
        slug: 'lipoescultura-laser',
        href: '/procedimientos/cirugia-corporal/lipoescultura-laser',
        description: 'Técnica láser de mínima invasión con retracción tisular.',
        badge: 'Láser',
        subcategory: 'contorno-corporal',
      },
      {
        name: 'Abdominoplastia o Lipectomía',
        slug: 'abdominoplastia',
        href: '/procedimientos/cirugia-corporal/abdominoplastia',
        description: 'Reparación de la pared abdominal y corrección de flacidez.',
        subcategory: 'contorno-corporal',
      },
      {
        name: 'Marcación Abdominal',
        slug: 'marcacion-abdominal-hd',
        href: '/procedimientos/cirugia-corporal/marcacion-abdominal-hd',
        description: 'Esculpido anatómico de los relieves musculares abdominales.',
        subcategory: 'contorno-corporal',
      },
      {
        name: 'Lipoinyección Glútea',
        slug: 'transferencia-glutea-bbl',
        href: '/procedimientos/cirugia-corporal/transferencia-glutea-bbl',
        description: 'Transferencia grasa autóloga con proyección anatómica.',
        subcategory: 'contorno-corporal',
      },
      {
        name: 'Gluteoplastia',
        slug: 'gluteoplastia',
        href: '/procedimientos/cirugia-corporal/gluteoplastia',
        description: 'Aumento y remodelación glútea con implantes certificados.',
        subcategory: 'contorno-corporal',
      },
      {
        name: 'Levantamiento de Glúteos',
        slug: 'levantamiento-de-gluteos',
        href: '/procedimientos/cirugia-corporal/levantamiento-de-gluteos',
        description: 'Elevación y tonificación del tejido glúteo.',
        subcategory: 'contorno-corporal',
      },
      {
        name: 'Braquioplastia',
        slug: 'braquioplastia-lifting-brazos',
        href: '/procedimientos/cirugia-corporal/braquioplastia-lifting-brazos',
        description: 'Estilización y retiro de flacidez cutánea en brazos.',
        subcategory: 'contorno-corporal',
      },
      {
        name: 'Cruroplastia',
        slug: 'cruroplastia-lifting-muslos',
        href: '/procedimientos/cirugia-corporal/cruroplastia-lifting-muslos',
        description: 'Tensado y remodelación del contorno de los muslos.',
        subcategory: 'contorno-corporal',
      },
      {
        name: 'Retiro de Biopolímeros',
        slug: 'extraccion-de-biopolimeros',
        href: '/procedimientos/cirugia-corporal/extraccion-de-biopolimeros',
        description: 'Técnica reconstructiva especializada con preservación estética.',
        badge: 'Reconstructiva',
        subcategory: 'contorno-corporal',
      },
      {
        name: 'J-Plasma (Renuvion)',
        slug: 'renuvion-j-plasma',
        href: '/procedimientos/cirugia-corporal/renuvion-j-plasma',
        description: 'Helio plasma subdérmico para máxima retracción tisular.',
        badge: 'Tecnología',
        subcategory: 'contorno-corporal',
      },
      {
        name: 'Lipo Vaser',
        slug: 'lipo-vaser',
        href: '/procedimientos/cirugia-corporal/lipo-vaser',
        description: 'Ultrasonido selectivo para definición corporal.',
        subcategory: 'contorno-corporal',
      },
      {
        name: 'Microaire',
        slug: 'microaire',
        href: '/procedimientos/cirugia-corporal/microaire',
        description: 'Liposucción asistida por vibración de alta precisión.',
        badge: 'Tecnología',
        subcategory: 'contorno-corporal',
      },
      {
        name: 'Retraction',
        slug: 'retraction',
        href: '/procedimientos/cirugia-corporal/retraction',
        description: 'Sistema subdérmico para firmeza y adhesión cutánea.',
        badge: 'Tecnología',
        subcategory: 'contorno-corporal',
      },
      {
        name: 'Reducción y/o Levantamiento de Senos',
        slug: 'reduccion-y-levantamiento-de-senos',
        href: '/procedimientos/cirugia-corporal/reduccion-y-levantamiento-de-senos',
        description: 'Elevación y/o reducción mamaria con armonía anatómica.',
        subcategory: 'cirugia-mamaria',
      },
      {
        name: 'Mamoplastia de Aumento',
        slug: 'aumento-de-senos',
        href: '/procedimientos/cirugia-corporal/aumento-de-senos',
        description: 'Implantes mamarios de última generación con volumen a medida.',
        subcategory: 'cirugia-mamaria',
      },
      {
        name: 'Explantación Mamaria',
        slug: 'explantacion-mamaria',
        href: '/procedimientos/cirugia-corporal/explantacion-mamaria',
        description: 'Retiro en bloque de implantes y capsulectomía rigurosa.',
        subcategory: 'cirugia-mamaria',
      },
      {
        name: 'Ginecomastia',
        slug: 'ginecomastia',
        href: '/procedimientos/cirugia-corporal/ginecomastia',
        description: 'Corrección del desarrollo glandular mamario en hombres.',
        subcategory: 'cirugia-mamaria',
      },
    ],
  },
  {
    id: 'cirugia-facial',
    name: 'Cirugía Facial',
    slug: 'cirugia-facial',
    href: '/procedimientos/cirugia-facial',
    description: 'Armonización estética, rejuvenecimiento y proporciones naturales.',
    count: 7,
    badge: 'Estructural',
    procedures: [
      {
        name: 'Blefaroplastia',
        slug: 'blefaroplastia',
        href: '/procedimientos/cirugia-facial/blefaroplastia',
        description: 'Rejuvenecimiento de párpados superiores e inferiores.',
      },
      {
        name: 'Rinoplastia',
        slug: 'rinoplastia-ultrasonica',
        href: '/procedimientos/cirugia-facial/rinoplastia-ultrasonica',
        description: 'Corrección estética y funcional estructural con preservación.',
        badge: 'Estructural',
      },
      {
        name: 'Alectoplastia',
        slug: 'alectoplastia',
        href: '/procedimientos/cirugia-facial/alectoplastia',
        description: 'Armonización y refinamiento de la base y alas nasales.',
      },
      {
        name: 'Otoplastia',
        slug: 'otoplastia',
        href: '/procedimientos/cirugia-facial/otoplastia',
        description: 'Corrección de orejas prominentes y armonía auricular.',
      },
      {
        name: 'Lipopapada',
        slug: 'lipopapada',
        href: '/procedimientos/cirugia-facial/lipopapada',
        description: 'Perfilamiento del ángulo mandibular y región submentoniana.',
      },
      {
        name: 'Bichectomía',
        slug: 'bichectomia',
        href: '/procedimientos/cirugia-facial/bichectomia',
        description: 'Extracción de bolsas de Bichat para afinar contornos faciales.',
      },
      {
        name: 'Lifting Facial',
        slug: 'lifting-facial',
        href: '/procedimientos/cirugia-facial/lifting-facial',
        description: 'Reposicionamiento muscular profundo y estiramiento natural.',
      },
    ],
  },
  {
    id: 'cirugia-intima',
    name: 'Cirugía Íntima',
    slug: 'cirugia-intima',
    href: '/procedimientos/cirugia-intima',
    description: 'Procedimientos especializados con máxima confidencialidad y ética médica.',
    count: 5,
    badge: '100% Confidencial',
    procedures: [
      {
        name: 'Rejuvenecimiento Vaginal',
        slug: 'rejuvenecimiento-vaginal-laser',
        href: '/procedimientos/cirugia-intima/rejuvenecimiento-vaginal-laser',
        description: 'Vaginoplastia funcional y rejuvenecimiento estético íntimo.',
      },
      {
        name: 'Faloplastia',
        slug: 'faloplastia',
        href: '/procedimientos/cirugia-intima/faloplastia',
        description: 'Elongación mediante liberación del ligamento suspensorio.',
      },
      {
        name: 'Frenuloplastia',
        slug: 'frenuloplastia',
        href: '/procedimientos/cirugia-intima/frenuloplastia',
        description: 'Corrección quirúrgica del frenillo peneano con láser.',
      },
      {
        name: 'Escrotoplastia',
        slug: 'escrotoplastia',
        href: '/procedimientos/cirugia-intima/escrotoplastia',
        description: 'Resección y elevación del tejido escrotal redundante.',
      },
      {
        name: 'Lipoplastia Púbica',
        slug: 'monsplastia-reduccion-monte-de-venus',
        href: '/procedimientos/cirugia-intima/monsplastia-reduccion-monte-de-venus',
        description: 'Remodelación y reducción del monte de Venus.',
      },
    ],
  },
];

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Sobre el Dr. Gómez', href: '/sobre-el-dr-gomez' },
  { label: 'Resultados', href: '/resultados' },
  { label: 'Blog', href: '/recursos/blog' },
  { label: 'Historias de Vida', href: '/recursos/historias-de-vida' },
  { label: 'Prensa', href: '/recursos/prensa' },
  { label: 'Contacto', href: '/contacto' },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Sobre el Dr. Gómez', href: '/sobre-el-dr-gomez' },
  { label: 'Catálogo de Procedimientos', href: '/procedimientos' },
  { label: 'Casos Clínicos & Resultados (+18)', href: '/resultados' },
  { label: 'Blog Médico', href: '/recursos/blog' },
  { label: 'Historias de Pacientes', href: '/recursos/historias-de-vida' },
  { label: 'Apariciones en Prensa', href: '/recursos/prensa' },
  { label: 'Ubicación y Contacto', href: '/contacto' },
  { label: 'Reserva tu Cita', href: '/agendar' },
  { label: 'Política de Tratamiento de Datos', href: '/politica-de-datos' },
];
