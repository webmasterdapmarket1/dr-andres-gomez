export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  year?: string;
  diplomaUrl?: string;
}

export interface PhilosophyPillar {
  title: string;
  description: string;
}

export interface CongressEvent {
  year: number;
  title: string;
  location: string;
  organization?: string;
  certificateUrl?: string;
}

export interface VerifiedCredentialDoc {
  id: string;
  title: string;
  issuer: string;
  detail: string;
  pdfUrl?: string;
  status: 'available' | 'pending';
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageSrc: string;
}

export interface DoctorProfile {
  fullName: string;
  title: string;
  portraitImage: string;
  scrubsImage: string;
  shortBio: string;
  fullBio: string[];
  education: EducationItem[];
  memberships: string[];
  verifiedDocuments: VerifiedCredentialDoc[];
  philosophy: {
    coreConcept: string;
    pillars: PhilosophyPillar[];
  };
  congressTimeline: CongressEvent[];
  teamMembers: TeamMember[];
}

export const doctorProfile: DoctorProfile = {
  fullName: "Dr. Andrés Gómez",
  title: "Especialista en Cirugía Plástica",
  portraitImage: "/images/dr-gomez-hero-scrubs.png",
  scrubsImage: "/images/dr-gomez-hero-scrubs.png",
  shortBio:
    "Más de 16 años de trayectoria como especialista en cirugía plástica dedicados a la excelencia, la naturalidad y la seguridad del paciente. Médico de la Escuela de Medicina Juan N. Corpas y Especialista SACPER en Buenos Aires, Argentina.",
  fullBio: [
    "El Dr. Andrés Gómez ejerce su práctica quirúrgica en Bogotá con más de 16 años de experiencia como Especialista en Cirugía Plástica y Reparadora, consolidando una atención basada en el rigor médico, el criterio estético personalizado y el trato humano cercano.",
    "Su práctica quirúrgica, en cabeza propia y con el respaldo institucional de la Clínica Colombiana de Obesidad y Metabolismo (CCOM) —institución con 29 años de trayectoria—, integra plataformas láser seleccionadas según la necesidad de cada paciente, ultrasonido Vaser, J-Plasma (Renuvion) y radiofrecuencia Tensamax.",
    "Todas sus intervenciones se realizan exclusivamente en quirófanos de alta tecnología plenamente habilitados y acreditados por las autoridades de salud, velando por los más altos estándares de bioseguridad y bienestar para cada paciente.",
  ],
  education: [
    {
      degree: "Médico y Cirujano General",
      institution: "Escuela de Medicina Juan N. Corpas",
      location: "Bogotá, Colombia",
      year: "1999",
      diplomaUrl: "/certificates/diploma-medico-cirujano-corpas-1999.pdf",
    },
    {
      degree: "Especialista en Cirugía Plástica y Reparadora",
      institution: "SACPER (Sociedad Argentina de Cirugía Plástica, Estética y Reparadora) — Asociación Médica Argentina",
      location: "Buenos Aires, Argentina",
      year: "2011",
      diplomaUrl: "/certificates/diploma-especialista-sacper.pdf",
    },
  ],
  memberships: [
    "Sociedad Colombiana de Cirugía Plástica, Estética y Reconstructiva (SCCP) — Miembro de Número",
    "Sociedad Argentina de Cirugía Plástica, Estética y Reparadora (SACPER)",
    "Federación Ibero Latinoamericana de Cirugía Plástica (FILACP)",
    "Habilitación Seccional de Salud de Bogotá D.C.",
  ],
  verifiedDocuments: [
    {
      id: "corpas",
      title: "Diploma de Médico y Cirujano General",
      issuer: "Escuela de Medicina Juan N. Corpas (Bogotá D.C., 1999)",
      detail: "Diploma N° 3391 expedido el 11 de diciembre de 1999 tras culminación del programa médico-quirúrgico.",
      pdfUrl: "/certificates/diploma-medico-cirujano-corpas-1999.pdf",
      status: "available",
    },
    {
      id: "sacper",
      title: "Diploma de Especialista en Cirugía Plástica y Reparadora",
      issuer: "SACPER — Asociación Médica Argentina (Buenos Aires, 2011)",
      detail: "Matrícula Nacional Argentina N° 126.201. Título de posgrado expedido tras aprobación de evaluación final.",
      pdfUrl: "/certificates/diploma-especialista-sacper.pdf",
      status: "available",
    },
    {
      id: "sccp-2026",
      title: "Certificado Miembro Asistente — XL Congreso Nacional SCCP 2026",
      issuer: "Sociedad Colombiana de Cirugía Plástica, Estética y Reconstructiva (SCCP)",
      detail: "Participación académica oficial en el XL Congreso Nacional de Cirugía Plástica (37 horas, septiembre 2026).",
      pdfUrl: "/certificates/certificado-congreso-sccp-2026.pdf",
      status: "available",
    },
    {
      id: "filacp-2024",
      title: "Certificado XXV Congreso Ibero Latinoamericano FILACP 2024",
      issuer: "Federación Ibero Latinoamericana de Cirugía Plástica (FILACP) & SACPER",
      detail: "Asistencia oficial al XXV Congreso Ibero Latinoamericano celebrado en Buenos Aires, Argentina (abril 2024).",
      pdfUrl: "/certificates/certificado-filacp-argentina-2024.pdf",
      status: "available",
    },
    {
      id: "rethus",
      title: "Registro Único Nacional del Talento Humano en Salud (ReTHUS)",
      issuer: "Ministerio de Salud y Protección Social de Colombia",
      detail: "Constancia visual protegida (sin exposición pública de número de documento de identidad).",
      status: "pending",
    },
  ],
  philosophy: {
    coreConcept: "Mínimo trauma tisular para una recuperación ágil y armonía personalizada",
    pillars: [
      {
        title: "Tecnología Láser Personalizada",
        description:
          "Selección de la plataforma láser y tecnologías complementarias como J-Plasma (Renuvion) de acuerdo con lo que requiera cada paciente y su anatomía.",
      },
      {
        title: "Armonía y Proporción a tu Medida",
        description:
          "Cada procedimiento se planifica respetando las expectativas y características anatómicas individuales para resultados estéticos equilibrados.",
      },
      {
        title: "Acompañamiento Continuo 1 a 1",
        description:
          "Seguimiento permanente en cada etapa con nuestro equipo de profesionales y auxiliares de enfermería, junto a protocolos de drenaje asistido.",
      },
      {
        title: "Seguridad y Quirófano Acreditado",
        description:
          "Todas las cirugías se llevan a cabo exclusivamente en quirófanos acreditados con monitoreo anestésico permanente.",
      },
    ],
  },
  congressTimeline: [
    {
      year: 2026,
      title: "XL Congreso Nacional de Cirugía Plástica Estética y Reconstructiva — Ciencia e Innovación",
      location: "Colombia (37 horas académicas)",
      organization: "SCCP",
      certificateUrl: "/certificates/certificado-congreso-sccp-2026.pdf",
    },
    {
      year: 2025,
      title: "XXIII Curso Internacional de Cirugía Plástica Estética",
      location: "Barranquilla, Colombia (27 horas académicas)",
      organization: "SCCP",
      certificateUrl: "/certificates/certificado-curso-internacional-sccp-2025.pdf",
    },
    {
      year: 2025,
      title: "Training Internacional en Trasplante Capilar — Técnica FUE, DHI & Long FUE",
      location: "Lima, Perú (40 horas académicas)",
      organization: "Dravi Academy",
      certificateUrl: "/certificates/training-trasplante-capilar-2025.pdf",
    },
    {
      year: 2025,
      title: "Curso Básico de Soporte Vital Avanzado (ACLS)",
      location: "Bogotá, Colombia (60 horas académicas · AJUDISP)",
      organization: "Asociación AJUDISP",
      certificateUrl: "/certificates/certificado-soporte-vital-avanzado-acls-2025.pdf",
    },
    {
      year: 2025,
      title: "Curso Básico de Atención Integral a Víctimas de Violencia Sexual",
      location: "Bogotá, Colombia (40 horas académicas · AJUDISP)",
      organization: "Asociación AJUDISP",
      certificateUrl: "/certificates/certificado-atencion-victimas-violencia-sexual-2025.pdf",
    },
    {
      year: 2024,
      title: "XXXIX Congreso de la Sociedad Colombiana de Cirugía Plástica — Ciencia y Evidencia",
      location: "Medellín, Colombia (100 pts recertificación)",
      organization: "SCCP",
      certificateUrl: "/certificates/certificado-congreso-sccp-2024.pdf",
    },
    {
      year: 2024,
      title: "Training Internacional Teórico-Práctico en Estética Íntima Masculina",
      location: "Lima, Perú (30 horas académicas)",
      organization: "ALAMECE",
      certificateUrl: "/certificates/training-estetica-intima-masculina-2024.pdf",
    },
    {
      year: 2024,
      title: "XXV Congreso Ibero Latinoamericano de Cirugía Plástica (FILACP)",
      location: "Buenos Aires, Argentina",
      organization: "FILACP / SACPER",
      certificateUrl: "/certificates/certificado-filacp-argentina-2024.pdf",
    },
    {
      year: 2023,
      title: "Curso Virtual de Bioseguridad",
      location: "Bogotá, Colombia (30 horas académicas · Secretaría Distrital de Salud)",
      organization: "Secretaría Distrital de Salud de Bogotá (CDEIS)",
      certificateUrl: "/certificates/certificado-bioseguridad-sds-2023.pdf",
    },
    {
      year: 2023,
      title: "Curso AIVVS — Abordaje Integral a Víctimas de Violencia (Medicina y Enfermería)",
      location: "Bogotá, Colombia (70 horas académicas · Secretaría Distrital de Salud)",
      organization: "Secretaría Distrital de Salud de Bogotá (CDEIS)",
      certificateUrl: "/certificates/certificado-aivvs-violencia-sds-2023.pdf",
    },
    { year: 2023, title: "Congreso Nacional SCCP: Innovaciones en Cirugía Mamaria y Contorno Corporal", location: "Cartagena, Colombia" },
    { year: 2022, title: "Congreso Latinoamericano de Cirugía Plástica (FILACP)", location: "Lima, Perú" },
    { year: 2021, title: "Congreso Colombiano de Cirugía Plástica SCCP — Innovaciones en Retracción Tisular", location: "Cartagena, Colombia" },
    { year: 2019, title: "World Congress of Aesthetic Plastic Surgery (ISAPS)", location: "Río de Janeiro, Brasil" },
    { year: 2018, title: "Masterclass en Contorno Corporal de Alta Definición y Lipotransferencia", location: "Medellín, Colombia" },
    { year: 2016, title: "Simposio Internacional de Cirugía Facial y Rinoplastia Estructural", location: "Bogotá, Colombia" },
    { year: 2014, title: "Jornadas Internacionales de Cirugía del Contorno Corporal", location: "Buenos Aires, Argentina" },
    { year: 2012, title: "International Symposium on Laser and Energy-Based Devices in Plastic Surgery", location: "Miami, EE.UU." },
    { year: 2011, title: "Evaluación Final de Especialista en Cirugía Plástica y Reparadora (SACPER)", location: "Buenos Aires, Argentina" },
    { year: 2010, title: "Curso Universitario de Cirugía de Mamas, Pontificia Universidad Católica Argentina", location: "Buenos Aires, Argentina" },
    { year: 2010, title: "XL Congreso Argentino de Cirugía Plástica (SACPER)", location: "Buenos Aires, Argentina" },
    { year: 2009, title: "XXXIX Congreso Argentino de Cirugía Plástica", location: "Mar del Plata, Argentina" },
  ],
  teamMembers: [],
};

export default doctorProfile;
