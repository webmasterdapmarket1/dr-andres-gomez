/**
 * proposed_procedures_data.ts
 * 
 * Proposed source for src/data/procedures.ts
 * Milestone M3: 28 Procedures Clinical Extraction & Catalog System
 * 
 * Contains:
 * - 28 genuine clinical surgical procedure dossiers
 *   * 15 Cirugía Corporal (10 Contorno Corporal, 5 Cirugía Mamaria)
 *   * 7 Cirugía Facial
 *   * 6 Cirugía Íntima (Strict medical bioethics & confidentiality)
 * - Technical modules (Tensamax, Retraction, Microaire) on lipoescultura-laser and lipo-vaser
 * - Helper functions: getAllProcedures, getProceduresByCategory, getProceduresBySubcategory, getProcedureBySlug, getRelatedProcedures, getProceduresGroupedByCategory
 */

import type { Procedure, ProcedureCategory, BodySubcategory } from '../types/procedure';

export const procedures: Procedure[] = [
  // ==========================================================================
  // CATEGORÍA 1: CIRUGÍA CORPORAL (15 PROCEDIMIENTOS)
  // ==========================================================================

  // --- Subcategoría: Contorno Corporal (10 Procedimientos) ---
  {
    id: 'lipoescultura-laser',
    slug: 'lipoescultura-laser',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/10/lipolisis-laser.webp',
    aliases: ['lipolisis-laser', 'lipo-laser'],
    name: 'Lipoescultura Láser / Lipólisis 3D',
    subtitle: 'Definición corporal tridimensional de alta precisión y máxima retracción cutánea',
    category: 'cirugia-corporal',
    bodySubcategory: 'contorno-corporal',
    shortDescription: 'Procedimiento quirúrgico de contorno corporal que licúa tejido adiposo con fibra láser y estimula colágeno dérmico.',
    overview: 'La Lipoescultura Láser de alta precisión utiliza calor fototérmico controlado para disolver selectivamente los adipocitos, coagular microvasos y generar una retracción superior de la piel evitando la flacidez residual.',
    candidateProfile: [
      'Pacientes con depósitos grasos localizados resistentes a dieta y ejercicio',
      'Buena elasticidad cutánea general sin flacidez muscular severa',
      'Índice de masa corporal (IMC) inferior a 28 con peso relativamente estable'
    ],
    keyBenefits: [
      'Menor sangrado, menor inflamación y mínimo dolor postoperatorio',
      'Retracción dérmica activa superior con marcado efecto tensor',
      'Recuperación acelerada frente a la liposucción mecánica tradicional',
      'Resultados homogéneos y suaves sin irregularidades superficiales'
    ],
    technicalModules: [
      {
        id: 'tensamax',
        name: 'Tensamax',
        badge: 'Radiofrecuencia Monopolar',
        description: 'Radiofrecuencia monopolar profunda para tensado tisular, aceleración de drenaje linfático y prevención activa de fibrosis.',
        clinicalImpact: 'Estimula colágeno dérmico profundo a 40-42°C y contrae las fibras elásticas subdérmicas.',
        features: ['Estimulación profunda de fibroblastos', 'Prevención de fibrosis posquirúrgica', 'Drenaje acelerado del edema linfático']
      },
      {
        id: 'retraction',
        name: 'Retraction',
        badge: 'Retracción Tisular Activa',
        description: 'Sistema de micro-coagulación subdérmica del sistema fíbroséptico que produce una adhesión cutánea inmediata.',
        clinicalImpact: 'Genera hasta un 40-60% de retracción de la superficie dérmica en zonas con laxitud tisular.',
        features: ['Coagulación selectiva de septos fibrosos', 'Adherencia firme de la piel al plano muscular', 'Minimiza la necesidad de cortes adicionales']
      },
      {
        id: 'microaire',
        name: 'Microaire',
        badge: 'Power-Assisted Liposuction',
        description: 'Cánula oscilatoria de alta frecuencia (4.000 cpm) que fragmenta y emulsiona el tejido adiposo sin trauma vascular.',
        clinicalImpact: 'Disminuye el trauma tisular, acelera la recuperación y preserva adipocitos viables para lipotransferencia glútea.',
        features: ['Micro-oscilaciones recíprocas a 4.000 ciclos/min', 'Alta viabilidad de células grasas vivas para BBL', 'Reducción drástica de hematomas y equimosis']
      }
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia general o peridural con sedación',
      duration: '2 a 3 horas',
      recovery: '5 a 7 días',
      hospitalStay: 'Ambulatorio o 1 noche'
    },
    preparation: [
      'Ayuno de 8 horas previas al procedimiento quirúrgico',
      'Exámenes prequirúrgicos completos (hemograma, PT, PTT, glicemia, electrocardiograma)',
      'Suspender anticoagulantes, aspirina y suplementos herbales 10 días antes'
    ],
    postCare: [
      'Uso de faja de compresión grado médico 24/7 durante 6 semanas',
      'Sesiones obligatorias de drenaje linfático y ultrasonido terapéutico desde las 48 horas',
      'Evitar ejercicio de impacto o inmersión en piscinas durante 30 días'
    ],
    faqs: [
      {
        question: '¿Cuánto tiempo dura el dolor postoperatorio?',
        answer: 'Las molestias son moderadas y similares al dolor muscular tras un entrenamiento físico intenso durante las primeras 48 a 72 horas, controlables con analgesia común.'
      },
      {
        question: '¿Cuándo puedo regresar a mis actividades laborales?',
        answer: 'La mayoría de pacientes retoman labores de oficina entre 5 y 7 días después de la cirugía, sintiéndose cómodos con la faja compresiva.'
      },
      {
        question: '¿La grasa extraída vuelve a aparecer?',
        answer: 'Los adipocitos destruidos y aspirados no se regeneran en el organismo adulto; manteniendo un peso estable con hábitos saludables, el resultado es definitivo.'
      },
      {
        question: '¿Quedan cicatrices visibles tras la lipoescultura láser?',
        answer: 'Las microincisiones miden apenas entre 3 y 4 mm y se colocan estratégicamente en pliegues naturales o bajo la línea del traje de baño, resultando casi imperceptibles.'
      }
    ],
    relatedSlugs: ['abdominoplastia', 'transferencia-glutea-bbl', 'lipo-vaser'],
    isSensitiveIntimate: false
  },
  {
    id: 'lipo-vaser',
    slug: 'lipo-vaser',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/vaser-1.webp',
    aliases: ['lipolisis-vaser', 'vaser-hd'],
    name: 'Lipólisis Vaser / VASER Lipo HD',
    subtitle: 'Ultrasonido selectivo para definición atlética y marcación muscular de alta fidelidad',
    category: 'cirugia-corporal',
    bodySubcategory: 'contorno-corporal',
    shortDescription: 'Tecnología de energía ultrasónica selectiva que emulsiona grasa protegiendo vasos sanguíneos, nervios y septos conectivos.',
    overview: 'VASER Lipo utiliza ondas de ultrasonido de resonancia de tercera generación para emulsificar la grasa selectivamente sin desgarrar tejidos vitales. Permite esculpir surcos musculares de alta definición con máxima seguridad.',
    candidateProfile: [
      'Hombres y mujeres con peso cercano al ideal y tono muscular basal',
      'Deseo de definición atlética de surcos anatómicos y relieves musculares',
      'Piel con buena capacidad elástica y retráctil'
    ],
    keyBenefits: [
      'Preservación neurovascular integral y mínima pérdida hemática',
      'Emulsificación selectiva del tejido graso sin tracción traumática',
      'Grasa viable de alta pureza ideal para lipotransferencia glútea (BBL)',
      'Excelente retracción de piel facilitada por la energía ultrasónica dérmica'
    ],
    technicalModules: [
      {
        id: 'tensamax',
        name: 'Tensamax',
        badge: 'Radiofrecuencia Monopolar',
        description: 'Radiofrecuencia monopolar profunda para tensado tisular, aceleración de drenaje linfático y prevención activa de fibrosis.',
        clinicalImpact: 'Estimula colágeno dérmico profundo a 40-42°C y contrae las fibras elásticas subdérmicas.',
        features: ['Estimulación profunda de fibroblastos', 'Prevención de fibrosis posquirúrgica', 'Drenaje acelerado del edema linfático']
      },
      {
        id: 'retraction',
        name: 'Retraction',
        badge: 'Retracción Tisular Activa',
        description: 'Sistema de micro-coagulación subdérmica del sistema fíbroséptico que produce una adhesión cutánea inmediata.',
        clinicalImpact: 'Genera hasta un 40-60% de retracción de la superficie dérmica en zonas con laxitud tisular.',
        features: ['Coagulación selectiva de septos fibrosos', 'Adherencia firme de la piel al plano muscular', 'Minimiza la necesidad de cortes adicionales']
      },
      {
        id: 'microaire',
        name: 'Microaire',
        badge: 'Power-Assisted Liposuction',
        description: 'Cánula oscilatoria de alta frecuencia (4.000 cpm) que fragmenta y emulsiona el tejido adiposo sin trauma vascular.',
        clinicalImpact: 'Disminuye el trauma tisular, acelera la recuperación y preserva adipocitos viables para lipotransferencia glútea.',
        features: ['Micro-oscilaciones recíprocas a 4.000 ciclos/min', 'Alta viabilidad de células grasas vivas para BBL', 'Reducción drástica de hematomas y equimosis']
      }
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia general balanceada',
      duration: '3 a 4 horas',
      recovery: '7 a 10 días',
      hospitalStay: '1 noche de observación'
    },
    preparation: [
      'Suspender aspirina, vitamina E y suplementos 15 días antes',
      'Hidratación oral óptima y protocolo de laboratorio prequirúrgico completo',
      'Cese de tabaquismo al menos 3 semanas previas'
    ],
    postCare: [
      'Faja posquirúrgica de alta definición y tablas de soporte abdominal por 6 semanas',
      'Drenajes linfáticos postoperatorios con ultrasonido terapéutico guiado',
      'Evitar el calor ambiental directo o saunas durante el primer mes'
    ],
    faqs: [
      {
        question: '¿Cuál es la diferencia entre Vaser y Láser?',
        answer: 'El Vaser emplea energía ultrasónica selectiva para licuar la grasa respetando tejidos vasculares; el láser utiliza energía térmica fototérmica. Ambas tecnologías ofrecen resultados superlativos según la anatomía.'
      },
      {
        question: '¿La grasa Vaser se puede transferir a los glúteos?',
        answer: 'Sí, la grasa emulsionada mediante ultrasonido Vaser a potencia controlada conserva una alta viabilidad celular para injertos de glúteos (BBL).'
      },
      {
        question: '¿Se requiere usar drenajes externos?',
        answer: 'Generalmente se emplean drenes cerrados de bajo débito durante 3 a 5 días para evitar acumulaciones de seromas y acelerar la desinflamación.'
      }
    ],
    relatedSlugs: ['lipoescultura-laser', 'marcacion-abdominal-hd', 'transferencia-glutea-bbl'],
    isSensitiveIntimate: false
  },
  {
    id: 'abdominoplastia',
    slug: 'abdominoplastia',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/10/abdominoplastia.webp',
    aliases: ['lipectomia-abdominal', 'dermolipectomia'],
    name: 'Abdominoplastia / Lipectomía',
    subtitle: 'Reconstrucción de la pared abdominal y resección de piel redundante posparto o pospérdida ponderal',
    category: 'cirugia-corporal',
    bodySubcategory: 'contorno-corporal',
    shortDescription: 'Cirugía mayor reconstructiva que tensa los músculos rectos del abdomen y elimina el faldón cutáneo péndulo.',
    overview: 'La abdominoplastia reposiciona la musculatura abdominal mediante plicatura de rectos (cerrando la diástasis), elimina el exceso dermograso infraumbilical y reposiciona estéticamente el ombligo para un vientre plano y firme.',
    candidateProfile: [
      'Mujeres posparto con diástasis de rectos y piel flácida residual',
      'Pacientes con exceso de piel tras pérdida ponderal masiva o cirugía bariátrica',
      'Personas con debilidad muscular en la pared abdominal que no cede al entrenamiento'
    ],
    keyBenefits: [
      'Cierre anatómico definitivo de la diástasis abdominal y hernias asociadas',
      'Vientre completamente plano y cintura estrechada',
      'Cicatriz baja y simétrica oculta bajo la línea del traje de baño o ropa interior'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia peridural o general',
      duration: '3 a 4 horas',
      recovery: '15 a 21 días',
      hospitalStay: '1 noche hospitalaria'
    },
    preparation: [
      'Índice de masa corporal menor a 30 y estabilidad ponderal',
      'Cesación absoluta de tabaco al menos 4 semanas antes de la cirugía',
      'Pruebas completas de hemostasia y valoración preanestésica'
    ],
    postCare: [
      'Caminar con postura semiflectada los primeros 7 a 10 días para proteger la tensión de la herida',
      'Uso riguroso de faja postquirúrgica con refuerzo abdominal y medias antiembólicas',
      'Cuidados antisépticos de la cicatriz y vaciamiento de drenes cerrados'
    ],
    faqs: [
      {
        question: '¿Dónde queda ubicada la cicatriz?',
        answer: 'La cicatriz se coloca en la zona suprapúbica baja de cadera a cadera, diseñada minuciosamente para quedar oculta bajo la ropa interior o bikini.'
      },
      {
        question: '¿Puedo tener hijos después de una abdominoplastia?',
        answer: 'Biológicamente sí es posible, aunque se aconseja realizar la cirugía cuando la planificación familiar esté satisfecha para no distender la reparación muscular realizada.'
      },
      {
        question: '¿Cuánto tiempo debo estar de reposo laboral?',
        answer: 'Se recomiendan entre 15 y 21 días de reposo relativo para labores de oficina, y 6 a 8 semanas para levantar pesos o ejercicio físico intenso.'
      }
    ],
    relatedSlugs: ['lipoescultura-laser', 'levantamiento-de-gluteos', 'aumento-de-senos'],
    isSensitiveIntimate: false
  },
  {
    id: 'levantamiento-de-gluteos',
    slug: 'levantamiento-de-gluteos',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/levantamiento-de-gluteos.webp',
    aliases: ['pexia-glutea-laser', 'lifting-gluteo'],
    name: 'Levantamiento de Glúteos / Pexia Glútea',
    subtitle: 'Elevación y reafirmación del tejido glúteo con soporte anatómico y tecnología láser',
    category: 'cirugia-corporal',
    bodySubcategory: 'contorno-corporal',
    shortDescription: 'Procedimiento quirúrgico que eleva y redefine el contorno glúteo corrigiendo el descolgamiento tisular.',
    overview: 'La pexia o levantamiento glúteo reposiciona los tejidos descendidos por pérdida ponderal o envejecimiento dérmico, remodelando el polo superior y definiendo el surco subglúteo con asistencia láser o resección cutánea discreta.',
    candidateProfile: [
      'Pacientes con ptosis o caída del tejido glúteo tras pérdida de peso significativa',
      'Flacidez cutánea en el polo inferior del glúteo y pérdida de definición del surco',
      'Deseo de elevar y reafirmar la forma glútea con aspecto armónico'
    ],
    keyBenefits: [
      'Elevación natural del contorno glúteo y recuperación de la firmeza',
      'Definición del pliegue subglúteo con transición armónica hacia el muslo',
      'Combinable con lipoinyección glútea o tecnologías de retracción cutánea'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia peridural o general',
      duration: '2 a 3 horas',
      recovery: '10 a 14 días',
      hospitalStay: 'Ambulatorio o 1 noche'
    },
    preparation: [
      'Exámenes sanguíneos prequirúrgicos completos',
      'Ayuno médico estricto de 8 horas',
      'Suspensión de fármacos que alteren la coagulación'
    ],
    postCare: [
      'Uso de faja compresiva anatómica durante 4 a 6 semanas',
      'Evitar presión directa prolongada las primeras 2 semanas',
      'Drenajes linfáticos postoperatorios asistidos'
    ],
    faqs: [
      {
        question: '¿Se puede combinar con lipoinyección glútea?',
        answer: 'Sí, en muchos casos se combina el levantamiento con transferencia grasa autóloga para aportar proyección al polo superior.'
      },
      {
        question: '¿Dónde quedan ubicadas las incisiones?',
        answer: 'Según el grado de flacidez, pueden ser mínimas para asistencia láser o ubicarse estratégicamente en el pliegue superior o inferior oculto bajo ropa interior.'
      },
      {
        question: '¿Cuánto tiempo tarda la recuperación inicial?',
        answer: 'La mayoría de pacientes retoman actividades cotidianas moderadas entre 10 y 14 días después de la intervención.'
      }
    ],
    relatedSlugs: ['transferencia-glutea-bbl', 'gluteoplastia', 'lipoescultura-laser'],
    isSensitiveIntimate: false
  },
  {
    id: 'marcacion-abdominal-hd',
    slug: 'marcacion-abdominal-hd',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/10/marcacion-abdominal.webp',
    aliases: ['marcacion-abdominal', 'lipo-hd-abdomen'],
    name: 'Marcación Abdominal HD',
    subtitle: 'Esculpido anatómico de los relieves musculares rectos y oblicuos',
    category: 'cirugia-corporal',
    bodySubcategory: 'contorno-corporal',
    shortDescription: 'Procedimiento de alta definición que resalta los paquetes musculares y surcos naturales del abdomen.',
    overview: 'Utiliza tecnología ultrasónica y láser para esculpir selectivamente la línea alba, los bordes semilunares de los músculos rectos y las inscripciones tendinosas, logrando un aspecto atlético y tonificado adaptado a cada biotipo.',
    candidateProfile: [
      'Pacientes deportistas con bajo porcentaje de grasa visceral',
      'Buena tonificación muscular previa y piel firme',
      'Deseo de definición de six-pack (en hombres) o líneas de esbeltez atlética (en mujeres)'
    ],
    keyBenefits: [
      'Apariencia atlética y firme sin implantes sintéticos',
      'Definición de six-pack o líneas de esbeltez que respeta la musculatura real',
      'Resultados de alta precisión y apariencia natural en reposo y movimiento'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia general balanceada',
      duration: '2.5 a 3.5 horas',
      recovery: '7 a 10 días',
      hospitalStay: 'Ambulatorio o 1 noche'
    },
    preparation: [
      'Mantener hábitos regulares de entrenamiento físico',
      'Evaluación ecográfica de la pared abdominal',
      'Dieta normoproteica e hidratación óptima'
    ],
    postCare: [
      'Uso de espumas anatómicas y almohadillas en los surcos esculpidos',
      'Drenajes postquirúrgicos especializados y faja HD por 6 semanas',
      'Retorno paulatino al ejercicio a partir de la 4ª semana'
    ],
    faqs: [
      {
        question: '¿Cualquiera puede hacerse marcación HD?',
        answer: 'Se requiere un porcentaje de grasa corporal de bajo a moderado y piel con buena capacidad elástica para que la marcación sea estética y natural.'
      },
      {
        question: '¿El resultado se ve artificial?',
        answer: 'El Dr. Gómez sigue las inserciones tendinosas reales del paciente, evitando trazos rígidos o cuadrados que luzcan artificiales.'
      },
      {
        question: '¿Qué pasa si subo de peso después?',
        answer: 'Un incremento excesivo de peso difuminará los relieves musculares; por ello se aconseja mantener un estilo de vida saludable y activo.'
      }
    ],
    relatedSlugs: ['lipo-vaser', 'lipoescultura-laser', 'transferencia-glutea-bbl'],
    isSensitiveIntimate: false
  },
  {
    id: 'transferencia-glutea-bbl',
    slug: 'transferencia-glutea-bbl',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/lipoinyeccion-glutea.webp',
    aliases: ['lipoinyeccion-glutea', 'bbl-colombia'],
    name: 'Transferencia Glútea / BBL',
    subtitle: 'Aumento y proyección glútea con tejido adiposo autólogo purificado',
    category: 'cirugia-corporal',
    bodySubcategory: 'contorno-corporal',
    shortDescription: 'Injerto graso en glúteos y caderas obtenido mediante liposucción previa del propio paciente.',
    overview: 'La transferencia glútea o Brazilian Butt Lift (BBL) combina la reducción del contorno de cintura con el injerto de células grasas vivas purificadas, proyectando el polo superior y corrigiendo depresiones laterales de cadera (hip dips).',
    candidateProfile: [
      'Pacientes que desean aumentar y moldear volumen glúteo sin prótesis sintéticas',
      'Presencia de zonas donantes de grasa adecuadas en abdomen, flancos o muslos',
      'Expectativas realistas de proyección anatómica natural'
    ],
    keyBenefits: [
      'Resultado 100% natural al tacto, textura y movimiento corporal',
      'Remodelación simultánea de cintura estrecha y caderas contorneadas',
      'Cero riesgo de rechazo inmunológico al emplear tejido autólogo purificado'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia peridural o general',
      duration: '3 a 4 horas',
      recovery: '10 a 14 días',
      hospitalStay: '1 noche de observación'
    },
    preparation: [
      'No consumir fármacos anticoagulantes ni suplementos',
      'Exámenes de perfil lipídico, coagulación y hemostasia completos',
      'Alimentación rica en antioxidantes'
    ],
    postCare: [
      'Uso de cojín BBL para no apoyar peso directamente sobre los glúteos por 2 a 3 semanas',
      'Dormir boca abajo o de lado',
      'Faja compresiva postoperatoria con soporte glúteo sin presión'
    ],
    faqs: [
      {
        question: '¿Cuánta grasa sobrevive definitivamente?',
        answer: 'Aproximadamente entre el 65% y el 80% de la grasa transferida se vasculariza y permanece para siempre; el resto se reabsorbe de forma fisiológica en las primeras semanas.'
      },
      {
        question: '¿Es seguro el BBL con el Dr. Andrés Gómez?',
        answer: 'Absolutamente; el Dr. Gómez infiltra estrictamente en el plano subcutáneo superficial, cumpliendo con las guías internacionales de bioseguridad que prohíben la inyección intramuscular profunda.'
      },
      {
        question: '¿Cuándo puedo sentarme con normalidad?',
        answer: 'Se autoriza el apoyo pleno a partir de la tercera semana de manera progresiva, utilizando previamente cojines especiales de descarga femoral.'
      }
    ],
    relatedSlugs: ['lipoescultura-laser', 'lipo-vaser', 'gluteoplastia'],
    isSensitiveIntimate: false
  },
  {
    id: 'gluteoplastia',
    slug: 'gluteoplastia',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/gluteo-plastia.webp',
    aliases: ['gluteoplastia-con-implantes', 'implantes-gluteos'],
    name: 'Gluteoplastia con Implantes',
    subtitle: 'Aumento de volumen y proyección glútea mediante prótesis de gel cohesivo de silicona',
    category: 'cirugia-corporal',
    bodySubcategory: 'contorno-corporal',
    shortDescription: 'Colocación de implantes intramusculares para pacientes delgados sin tejido graso donante suficiente.',
    overview: 'Procedimiento quirúrgico que inserta implantes de gel cohesivo de silicona de alta resistencia en un bolsillo intramuscular dentro del glúteo mayor, otorgando proyección firme, duradera y simétrica.',
    candidateProfile: [
      'Pacientes con glúteos planos o hipotróficos sin grasa corporal donante para BBL',
      'Deseo de proyección marcada y predecible a largo plazo',
      'Estructura osteomuscular apta para soporte protésico'
    ],
    keyBenefits: [
      'Aumento de volumen predecible en personas constitucionalmente delgadas',
      'Prótesis de alta cohesividad diseñadas para resistir la presión mecánica corporal',
      'Cicatriz oculta en el pliegue interglúteo, invisible con traje de baño'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia peridural con sedación o general',
      duration: '2 a 3 horas',
      recovery: '15 a 21 días',
      hospitalStay: '1 noche hospitalaria'
    },
    preparation: [
      'Evaluación antropométrica y selección milimétrica del tamaño del implante',
      'Higiene antiséptica exhaustiva de la zona perianal e interglútea',
      'Estudios prequirúrgicos completos'
    ],
    postCare: [
      'Dormir en decúbito prono (boca abajo) las dos primeras semanas',
      'Evitar inyecciones intramusculares en la zona glútea de por vida',
      'Higiene rigurosa de la herida interglútea tras cada deposición'
    ],
    faqs: [
      {
        question: '¿Dónde se coloca el implante glúteo?',
        answer: 'El Dr. Gómez coloca el implante en el plano intramuscular (dentro del músculo glúteo mayor), brindando una cobertura acolchada natural que evita que la prótesis sea visible o palpable.'
      },
      {
        question: '¿Se sienten los implantes al sentarse?',
        answer: 'Al sentarse el peso corporal recae sobre los isquiones y no directamente sobre el implante posicionado en el polo muscular superior.'
      },
      {
        question: '¿Cada cuánto deben cambiarse?',
        answer: 'Los implantes modernos de gel de silicona cohesivo no tienen fecha de vencimiento fija a los 10 años y se controlan anualmente con ecografía médica.'
      }
    ],
    relatedSlugs: ['transferencia-glutea-bbl', 'lipoescultura-laser', 'abdominoplastia'],
    isSensitiveIntimate: false
  },
  {
    id: 'cruroplastia-lifting-muslos',
    slug: 'cruroplastia-lifting-muslos',
    aliases: ['cruroplastia', 'lifting-de-muslos'],
    name: 'Cruroplastia / Lifting de Muslos',
    subtitle: 'Resección del exceso de piel y grasa en la cara interna de los muslos',
    category: 'cirugia-corporal',
    bodySubcategory: 'contorno-corporal',
    shortDescription: 'Procedimiento que retira la piel descolgada en entrepierna restaurando la comodidad y la silueta.',
    overview: 'Resección quirúrgica de la piel laxa y tejido adiposo sobrante en la cara medial interna de los muslos. Retensa los tejidos blandos inguinales y femorales, estilizando las piernas y suprimiendo el roce molesto al caminar.',
    candidateProfile: [
      'Pacientes posbariátricos o tras pérdida de peso importante con piel redundante en entrepierna',
      'Molestias crónicas por dermatitis o rozamiento constante al caminar',
      'Flacidez dérmica en muslos no atribuible únicamente a tejido adiposo'
    ],
    keyBenefits: [
      'Eliminación de la dermatitis por fricción y rozaduras en la entrepierna',
      'Muslos firmes, tonificados y estilizados',
      'Cicatriz ubicada estratégicamente en el pliegue inguinal y surco subglúteo'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia peridural o general',
      duration: '2.5 a 3.5 horas',
      recovery: '14 a 20 días',
      hospitalStay: '1 noche de observación'
    },
    preparation: [
      'Higiene estricta de la zona inguinal con jabón de clorhexidina',
      'Pruebas de circulación venosa y evaluación de várices',
      'Suspensión de anticoagulantes y tabaco'
    ],
    postCare: [
      'Reposo con piernas elevadas para facilitar el drenaje circulatorio',
      'Evitar abrir ampliamente las piernas durante las primeras 3 semanas',
      'Uso de muslera elástica médica graduada por 6 semanas'
    ],
    faqs: [
      {
        question: '¿Cómo es la cicatriz del lifting de muslos?',
        answer: 'En casos moderados se sitúa exclusivamente en el pliegue de la ingle; en casos de gran descolgamiento cutáneo tras pérdida masiva de peso, se complementa con una extensión vertical en la cara interna del muslo.'
      },
      {
        question: '¿Se puede caminar inmediatamente?',
        answer: 'Se aconseja deambular con pasos cortos desde el primer día para estimular el retorno venoso y prevenir la formación de trombos.'
      },
      {
        question: '¿Alivia las rozaduras en la entrepierna?',
        answer: 'Sí, es uno de los mayores beneficios funcionales reportados por las pacientes, devolviendo la comodidad para vestir y ejercitarse.'
      }
    ],
    relatedSlugs: ['braquioplastia-lifting-brazos', 'abdominoplastia', 'lipoescultura-laser'],
    isSensitiveIntimate: false
  },
  {
    id: 'braquioplastia-lifting-brazos',
    slug: 'braquioplastia-lifting-brazos',
    aliases: ['braquioplastia', 'lifting-de-brazos'],
    name: 'Braquioplastia / Lifting de Brazos',
    subtitle: 'Eliminación del descolgamiento cutáneo y adiposo en la cara interna de los brazos',
    category: 'cirugia-corporal',
    bodySubcategory: 'contorno-corporal',
    shortDescription: 'Cirugía que tensa y estiliza los brazos retirando el exceso de tejido péndulo ("alas de murciélago").',
    overview: 'Escisión quirúrgica del tejido graso y cutáneo redundante de la cara interna de los brazos. Devuelve esbeltez y tensión al contorno braquial desde la axila hasta el codo, permitiendo lucir prendas sin mangas con total libertad.',
    candidateProfile: [
      'Flacidez marcada en brazos tras pérdida masiva de peso o envejecimiento dérmico',
      'Incomodidad funcional o estética al vestir prendas ajustadas o sin mangas',
      'Grasa y piel péndula que no responden a programas de pesas ni ejercicio'
    ],
    keyBenefits: [
      'Brazos delgados, firmes y proporcionados con el tórax',
      'Eliminación del balanceo cutáneo al gesticular o levantar los brazos',
      'Cicatriz colocada longitudinalmente en la cara interna orientada hacia el tronco'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia general o local más sedación profunda',
      duration: '2 a 3 horas',
      recovery: '10 a 14 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Evaluación de la elasticidad de la piel de extremidades superiores',
      'Suspender antiinflamatorios y suplementos 10 días antes',
      'Pruebas de hemostasia completas'
    ],
    postCare: [
      'Uso de mangas compresivas postquirúrgicas por 4 a 6 semanas',
      'Evitar levantar peso mayor a 3 kg o elevar codos sobre los hombros por 15 días',
      'Mantener brazos elevados sobre almohadas durante el reposo'
    ],
    faqs: [
      {
        question: '¿Dónde queda la cicatriz?',
        answer: 'Se ubica en la cara interna del brazo, orientada hacia el tórax para quedar oculta con los brazos pegados al cuerpo en posición anatómica.'
      },
      {
        question: '¿Se combina con liposucción?',
        answer: 'Frecuentemente se asocia con lipólisis previa para vaciar el exceso de tejido adiposo antes de traccionar y retirar la piel sobrante.'
      },
      {
        question: '¿Cuándo puedo volver al gimnasio?',
        answer: 'A partir de la cuarta semana para tren inferior y sexta semana para ejercicios de brazo con peso moderado.'
      }
    ],
    relatedSlugs: ['cruroplastia-lifting-muslos', 'lipoescultura-laser', 'abdominoplastia'],
    isSensitiveIntimate: false
  },
  {
    id: 'extraccion-de-biopolimeros',
    slug: 'extraccion-de-biopolimeros',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/extraccion-de-biopolimeros.webp',
    aliases: ['retiro-de-biopolimeros', 'biopolimeros'],
    name: 'Retiro de Biopolímeros',
    subtitle: 'Cirugía reconstructiva especializada para remoción segura de sustancias alogénicas',
    category: 'cirugia-corporal',
    bodySubcategory: 'contorno-corporal',
    shortDescription: 'Extracción quirúrgica planificada de biopolímeros con preservación vascular y reconstrucción anatómica.',
    overview: 'Intervención reconstructiva enfocada en retirar la mayor cantidad posible de material alogénico (biopolímeros o silicona líquida) y tejido inflamatorio crónico en glúteos, caderas o rostro, respetando planos neurovasculares y reconstruyendo el contorno corporal.',
    candidateProfile: [
      'Pacientes con antecedentes de infiltración de sustancias de relleno no autorizadas',
      'Presencia de dolor, nódulos, inflamación recurrente, migración del material o cambios cutáneos',
      'Estudio previo mediante resonancia magnética nuclear con protocolo específico'
    ],
    keyBenefits: [
      'Disminución de la carga inflamatoria crónica y alivio progresivo de síntomas locales',
      'Abordaje anatómico cuidadoso que preserva la irrigación y vitalidad de la piel',
      'Reconstrucción estética inmediata o diferida del contorno corporal'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia general balanceada',
      duration: '3 a 5 horas',
      recovery: '15 a 21 días',
      hospitalStay: '1 noche hospitalaria'
    },
    preparation: [
      'Resonancia magnética de tejidos blandos para mapear ubicación y profundidad del material',
      'Panel de laboratorios inmunológicos y de coagulación completos',
      'Valoración preanestésica integral'
    ],
    postCare: [
      'Manejo cuidadoso de drenes cerrados de aspiración suave durante los primeros días',
      'Faja compresiva de soporte moderado y curaciones estériles periódicas',
      'Seguimiento médico estrecho para controlar la evolución cicatricial'
    ],
    faqs: [
      {
        question: '¿Se logra retirar el 100% de los biopolímeros?',
        answer: 'Ninguna técnica abierta o cerrada logra extraer el 100% microscópico cuando el material se ha infiltrado en tejidos sanos; el objetivo quirúrgico seguro es retirar el mayor porcentaje posible preservando la integridad vascular.'
      },
      {
        question: '¿Qué examen se requiere antes de la cirugía?',
        answer: 'Es indispensable una resonancia magnética nuclear de la zona comprometida para identificar planos, migración y cercanía a estructuras profundas.'
      },
      {
        question: '¿Se puede reconstruir la zona en la misma cirugía?',
        answer: 'En muchos casos se realiza reconstrucción tisular inmediata con colgajos propios o, según la calidad del tejido, se planifica una segunda etapa reconstructiva.'
      }
    ],
    relatedSlugs: ['gluteoplastia', 'levantamiento-de-gluteos', 'abdominoplastia'],
    isSensitiveIntimate: false
  },
  {
    id: 'renuvion-j-plasma',
    slug: 'renuvion-j-plasma',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/10/RENUVION-JPLASMA-2.webp',
    aliases: ['j-plasma', 'jplasma'],
    name: 'J-Plasma (Renuvion)',
    subtitle: 'Energía de helio plasma subdérmico para retracción cutánea avanzada sin cicatrices extensas',
    category: 'cirugia-corporal',
    bodySubcategory: 'contorno-corporal',
    shortDescription: 'Tecnología de radiofrecuencia y gas helio que contrae los septos fibrosos subdérmicos de forma inmediata.',
    overview: 'Renuvion / J-Plasma combina las propiedades únicas del plasma frío de helio con energía de radiofrecuencia controlada debajo de la piel. Actúa directamente sobre la red fibroseptal para contraer y tensar el tejido laxo en abdomen, brazos, espalda, muslos y cuello.',
    candidateProfile: [
      'Pacientes con flacidez leve a moderada que desean tensar la piel sin grandes cicatrices',
      'Complemento ideal tras lipólisis láser o lipoescultura para adherir la piel al plano muscular',
      'Flacidez residual en abdomen posparto, cara interna de brazos o muslos'
    ],
    keyBenefits: [
      'Contracción tisular subdérmica significativa con microincisiones de 3 a 4 mm',
      'Enfriamiento inmediato del tejido por flujo de helio que protege la dermis superficial',
      'Menor tiempo de recuperación frente a cirugías reseccionales extensas'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia general o peridural con sedación',
      duration: '1.5 a 3 horas',
      recovery: '5 a 7 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Exámenes prequirúrgicos completos y valoración de elasticidad cutánea',
      'Ayuno de 8 horas y suspensión de tabaco 3 semanas antes',
      'Suspender aspirina y suplementos anticoagulantes'
    ],
    postCare: [
      'Uso de faja compresiva médica durante 4 a 6 semanas para consolidar la adhesión dérmica',
      'Sesiones de drenaje linfático asistido con radiofrecuencia Tensamax',
      'Evitar exposición solar directa sobre las microincisiones'
    ],
    faqs: [
      {
        question: '¿J-Plasma reemplaza una abdominoplastia?',
        answer: 'En flacidez leve a moderada sin exceso severo de piel péndula ni diástasis amplia, J-Plasma ofrece una retracción notable; en excedentes cutáneos severos sigue siendo necesaria la resección quirúrgica.'
      },
      {
        question: '¿Se combina con lipólisis láser o Vaser?',
        answer: 'Sí, suele aplicarse inmediatamente después de extraer la grasa para lograr una piel más firme y adherida al contorno muscular.'
      },
      {
        question: '¿Cuándo se observan los resultados finales?',
        answer: 'La retracción inicial se percibe de forma temprana y continúa mejorando progresivamente entre los 3 y 6 meses por neocolagénesis.'
      }
    ],
    relatedSlugs: ['lipoescultura-laser', 'lipo-vaser', 'retraction'],
    isSensitiveIntimate: false
  },
  {
    id: 'microaire',
    slug: 'microaire',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2025/03/micro-aire.webp',
    aliases: ['liposuccion-microaire'],
    name: 'Microaire (Liposucción Asistida)',
    subtitle: 'Cánula vibratoria de alta frecuencia para extracción grasa atraumática y precisa',
    category: 'cirugia-corporal',
    bodySubcategory: 'contorno-corporal',
    shortDescription: 'Tecnología de liposucción asistida por potencia que protege los tejidos y preserva adipocitos viables.',
    overview: 'El sistema Microaire (PAL - Power Assisted Liposuction) emplea micro-oscilaciones suaves y controladas en la punta de la cánula para desprender el tejido adiposo sin fuerza mecánica brusca, reduciendo hematomas y acortando los tiempos operatorios.',
    candidateProfile: [
      'Pacientes que buscan moldeamiento corporal con menor trauma tisular y menos equimosis',
      'Casos de liposucción secundaria o zonas fibrosas difíciles (espalda, flancos)',
      'Pacientes candidatas a lipotransferencia glútea que requieren grasa de alta viabilidad'
    ],
    keyBenefits: [
      'Menor trauma vascular, menor inflamación y recuperación más confortable',
      'Preservación óptima de células grasas vivas para transferencia glútea',
      'Precisión superior en zonas fibrosas o cirugías de contorno previas'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia general o peridural con sedación',
      duration: '2 a 3 horas',
      recovery: '5 a 7 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Laboratorios prequirúrgicos completos y valoración anestésica',
      'Suspender anticoagulantes y suplementos herbales 10 días antes',
      'Ayuno de 8 horas previas'
    ],
    postCare: [
      'Faja compresiva postquirúrgica durante 6 semanas',
      'Protocolo de drenajes linfáticos desde las primeras 48 horas',
      'Deambulación temprana y retorno progresivo a actividades'
    ],
    faqs: [
      {
        question: '¿En qué se diferencia Microaire de la liposucción convencional?',
        answer: 'La vibración milimétrica realiza el trabajo de desprendimiento adiposo sin requerir movimientos bruscos del cirujano, disminuyendo drásticamente el trauma y los hematomas.'
      },
      {
        question: '¿Sirve para corregir fibrosis de cirugías anteriores?',
        answer: 'Sí, es especialmente eficaz para trabajar sobre planos cicatriciales previos con mayor suavidad y uniformidad.'
      },
      {
        question: '¿Se puede combinar con tecnología láser o J-Plasma?',
        answer: 'Con frecuencia se integra con láser o J-Plasma (Renuvion) para unir extracción atraumática y retracción dérmica.'
      }
    ],
    relatedSlugs: ['lipoescultura-laser', 'lipo-vaser', 'transferencia-glutea-bbl'],
    isSensitiveIntimate: false
  },
  {
    id: 'retraction',
    slug: 'retraction',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/retraction-lipo-1.webp',
    aliases: ['retraccion-tisular-retraction'],
    name: 'Retraction (Retracción Tisular)',
    subtitle: 'Plataforma subdérmica enfocada en firmeza cutánea y prevención de flacidez post-lipólisis',
    category: 'cirugia-corporal',
    bodySubcategory: 'contorno-corporal',
    shortDescription: 'Tecnología médica diseñada para estimular contracción de septos fibrosos y remodelación de colágeno.',
    overview: 'Retraction aplica energía térmica controlada en el plano subdérmico para provocar una contracción inmediata de las fibras de colágeno y los septos conectivos, logrando una mejor adherencia de la piel tras procedimientos de contorno corporal.',
    candidateProfile: [
      'Pacientes con laxitud cutánea localizada en abdomen, espalda, brazos o muslos',
      'Personas con pérdida moderada de elasticidad tras embarazos o cambios de peso',
      'Pacientes que desean potenciar el tensado de piel sin cicatrices largas'
    ],
    keyBenefits: [
      'Estimulación profunda de neocolagénesis y tensado progresivo de la dermis',
      'Adhesión uniforme de la piel al contorno muscular subyacente',
      'Procedimiento complementario de rápida recuperación'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia general o local con sedación',
      duration: '1.5 a 2.5 horas',
      recovery: '5 a 7 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Evaluación médica del grado de laxitud y espesor dérmico',
      'Exámenes prequirúrgicos estándar y ayuno de 8 horas',
      'Suspensión previa de tabaco y antiinflamatorios'
    ],
    postCare: [
      'Faja compresiva anatómica continua durante 4 a 6 semanas',
      'Drenajes linfáticos y radiofrecuencia Tensamax en postoperatorio',
      'Hidratación cutánea y protección solar'
    ],
    faqs: [
      {
        question: '¿Cuándo se recomienda usar Retraction?',
        answer: 'Se indica cuando la piel presenta flacidez moderada y requiere un estímulo subdérmico adicional para contraerse adecuadamente después de retirar volumen graso.'
      },
      {
        question: '¿Deja cicatrices adicionales?',
        answer: 'No, se introduce a través de las mismas microincisiones de 3 a 4 mm utilizadas en el procedimiento corporal.'
      },
      {
        question: '¿Cuánto tiempo dura la mejoría de la piel?',
        answer: 'La remodelación de colágeno continúa madurando durante los primeros meses y ofrece resultados duraderos manteniendo un peso estable.'
      }
    ],
    relatedSlugs: ['lipoescultura-laser', 'renuvion-j-plasma', 'lipo-vaser'],
    isSensitiveIntimate: false
  },

  // --- Subcategoría: Cirugía Mamaria (4 Procedimientos) ---
  {
    id: 'aumento-de-senos',
    slug: 'aumento-de-senos',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/10/mamoplastia-de-aumento.webp',
    aliases: ['mamoplastia-de-aumento', 'protesis-mamarias'],
    name: 'Mamoplastia de Aumento',
    subtitle: 'Proyección y armonización del busto mediante implantes de última generación',
    category: 'cirugia-corporal',
    bodySubcategory: 'cirugia-mamaria',
    shortDescription: 'Colocación de prótesis mamarias de gel de silicona cohesivo para recuperar o incrementar el volumen del escote.',
    overview: 'La mamoplastia de aumento busca un escote armónico y simétrico mediante implantes de gel cohesivo de silicona de alta biocompatibilidad colocados en plano retromuscular, subfascial o dual plane, preservando la sensibilidad y la glándula.',
    candidateProfile: [
      'Mujeres con hipoplasia mamaria o deseo de incrementar el volumen de su busto',
      'Pérdida de volumen glandular tras lactancias o fluctuaciones ponderales',
      'Asimetrías mamarias que requieren compensación de volumen personalizada'
    ],
    keyBenefits: [
      'Volumen y proyección adaptados a las expectativas y contextura torácica de cada paciente',
      'Prótesis de marcas líderes aprobadas por INVIMA y FDA con respaldo de fabricante',
      'Técnica de recuperación ágil sin vendajes opresivos'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia general o sedación profunda más bloqueo local',
      duration: '1 a 1.5 horas',
      recovery: '3 a 5 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Mamografía y ecografía mamaria bilateral reciente',
      'Prueba de embarazo y exámenes prequirúrgicos completos',
      'Elección consensuada del volumen protésico mediante probadores anatómicos'
    ],
    postCare: [
      'Uso de brasier postquirúrgico sin varillas metálicas 24/7 por 6 semanas',
      'Evitar levantar los codos por encima de los hombros los primeros 5 días',
      'Dormir boca arriba (decúbito supino) durante el primer mes'
    ],
    faqs: [
      {
        question: '¿Dónde se coloca el implante: detrás o delante del músculo?',
        answer: 'El Dr. Gómez evalúa el espesor de la cobertura tisular; en pacientes delgadas el plano retromuscular o dual plane ofrece una transición suave y segura.'
      },
      {
        question: '¿Puedo amamantar después de ponerme implantes?',
        answer: 'Sí, la vía inframamaria respeta íntegramente la glándula mamaria y los conductos galactóforos, permitiendo la lactancia normal en futuros embarazos.'
      },
      {
        question: '¿Cada cuánto tiempo se cambian los implantes de senos?',
        answer: 'Los implantes modernos de gel cohesivo de última generación no requieren recambio programado a los 10 años; solo se intervienen si la ecografía de control anual evidencia alguna alteración.'
      }
    ],
    relatedSlugs: ['reduccion-y-levantamiento-de-senos', 'explantacion-mamaria', 'ginecomastia'],
    isSensitiveIntimate: false
  },
  {
    id: 'reduccion-y-levantamiento-de-senos',
    slug: 'reduccion-y-levantamiento-de-senos',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/reduccion-mamaria.webp',
    aliases: ['reduccion-de-senos', 'reduccion-mamaria', 'mamoplastia-reductora', 'levantamiento-de-senos', 'pexia-mamaria', 'mastopexia'],
    name: 'Reducción y/o Levantamiento de Senos',
    subtitle: 'Reubicación, firmeza y/o reducción de volumen mamario con armonía anatómica',
    category: 'cirugia-corporal',
    bodySubcategory: 'cirugia-mamaria',
    shortDescription: 'Mastopexia y mamoplastia reductora que elevan, estilizan y alivian el peso mamario según cada caso.',
    overview: 'Procedimiento integral adaptado a la anatomía de cada paciente: permite elevar la glándula mamaria descendida (pexia o levantamiento, con o sin implantes) o reducir el exceso glandular y cutáneo en casos de hipertrofia mamaria, reposicionando el complejo areola-pezón a su altura fisiológica.',
    candidateProfile: [
      'Mujeres con mamas caídas tras embarazos, lactancia o variaciones ponderales',
      'Pacientes con dolor dorsal, cervical o de hombros por volumen mamario excesivo',
      'Deseo de recuperar firmeza, simetría y plenitud en el polo superior del escote'
    ],
    keyBenefits: [
      'Elevación anatómica del complejo areola-pezón y contorno mamario firme',
      'Alivio postural inmediato cuando se acompaña de reducción de peso glandular',
      'Técnica adaptable: con tejido propio o con implantes según las expectativas de la paciente'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia general',
      duration: '2.5 a 4 horas',
      recovery: '7 a 14 días',
      hospitalStay: 'Ambulatorio o 1 noche'
    },
    preparation: [
      'Ecografía mamaria y mamografía preoperatorias de control',
      'No fumar durante al menos un mes previo para proteger la vascularización areolar',
      'Estudios completos de coagulación y valoración preanestésica'
    ],
    postCare: [
      'Uso constante del brasier anatómico postquirúrgico sin aros por 6 semanas',
      'Curaciones periódicas estériles y cuidado cicatricial con láminas de silicona',
      'Evitar levantar objetos pesados o deportes de impacto durante el primer mes'
    ],
    faqs: [
      {
        question: '¿Es obligatorio colocar implantes en un levantamiento de senos?',
        answer: 'No es obligatorio; si la paciente cuenta con volumen glandular suficiente se realiza la pexia con tejido propio, añadiendo implantes únicamente si desea mayor proyección en el escote superior.'
      },
      {
        question: '¿Se pierde sensibilidad en los pezones?',
        answer: 'Puede presentarse una alteración sensitiva temporal que suele recuperarse progresivamente gracias a las técnicas de preservación del pedículo neurovascular.'
      },
      {
        question: '¿Cómo evolucionan las cicatrices?',
        answer: 'Con el protocolo postoperatorio indicado y protección solar, las cicatrices maduran progresivamente hacia líneas finas y claras.'
      }
    ],
    relatedSlugs: ['aumento-de-senos', 'explantacion-mamaria', 'ginecomastia'],
    isSensitiveIntimate: false
  },
  {
    id: 'explantacion-mamaria',
    slug: 'explantacion-mamaria',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/Explantacion-Mamariajpg.webp',
    aliases: ['retiro-de-implantes', 'capsulectomia-en-bloque'],
    name: 'Explantación Mamaria en Bloque',
    subtitle: 'Retiro definitivo de prótesis con capsulectomía total y reconstrucción tisular',
    category: 'cirugia-corporal',
    bodySubcategory: 'cirugia-mamaria',
    shortDescription: 'Extracción quirúrgica minuciosa de los implantes mamarios junto con la cápsula periprotésica completa.',
    overview: 'Extracción quirúrgica minuciosa del implante mamario y su cápsula fibrótica circundante en una sola pieza sellada (capsulectomía total o en bloque). Se acompaña de reconstrucción glandular autóloga, mastopexia y lipotransferencia para devolver una forma estética al seno.',
    candidateProfile: [
      'Mujeres con contractura capsular grados III o IV, dolor crónico o rotura de implante',
      'Pacientes con sospecha de Síndrome Autoinmune Inducido por Adyuvantes (ASIA / BII)',
      'Deseo voluntario y definitivo de no portar prótesis corporales sintéticas'
    ],
    keyBenefits: [
      'Capsulectomía en bloque que retira la cápsula íntegra sin contaminar tejidos',
      'Reconstrucción y remodelación armónica del tejido mamario propio de la paciente',
      'Alivio de síntomas inflamatorios y recuperación de la ligereza corporal'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia general',
      duration: '2.5 a 3.5 horas',
      recovery: '7 a 12 días',
      hospitalStay: 'Ambulatorio o 1 noche'
    },
    preparation: [
      'Resonancia magnética mamaria o ecografía de alta resolución previa',
      'Biometría hemática completa y panel inmunológico si se sospecha ASIA',
      'Valoración preanestésica'
    ],
    postCare: [
      'Uso de drenajes temporales de aspiración suave mientras el débito sea mínimo',
      'Brasier médico compresivo de soporte suave',
      'Reposo de miembros superiores durante 10 días'
    ],
    faqs: [
      {
        question: '¿Qué significa capsulectomía en bloque?',
        answer: 'Implica retirar el implante y la cápsula cicatrizal como una sola pieza cerrada y sellada, evitando el contacto de detritos o silicona con los tejidos mamarios vecinos.'
      },
      {
        question: '¿Cómo quedan los senos después de la explantación?',
        answer: 'El Dr. Gómez realiza una mastopexia reconstructiva interna y lipotransferencia de grasa propia si se requiere, logrando un pecho armonioso, suave y proporcional.'
      },
      {
        question: '¿Se envía la cápsula a patología?',
        answer: 'Sí, todas las cápsulas resecadas se envían a estudio histopatológico de rutina para máxima seguridad y tranquilidad de la paciente.'
      }
    ],
    relatedSlugs: ['reduccion-y-levantamiento-de-senos', 'aumento-de-senos', 'ginecomastia'],
    isSensitiveIntimate: false
  },
  {
    id: 'ginecomastia',
    slug: 'ginecomastia',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/ginecomastia.webp',
    aliases: ['reduccion-pectoral-masculina', 'ginecomastia-laser'],
    name: 'Ginecomastia Pectoral',
    subtitle: 'Aplanamiento y masculinización del tórax en varones con aumento del tejido mamario',
    category: 'cirugia-corporal',
    bodySubcategory: 'cirugia-mamaria',
    shortDescription: 'Cirugía que elimina el exceso de glándula mamaria y grasa en el tórax masculino.',
    overview: 'Corrección quirúrgica del desarrollo excesivo del tejido mamario en hombres. Combina liposucción ultrasónica o láser de la grasa circundante con la extirpación quirúrgica directa de la glándula retroareolar hipertrófica a través de una incisión periareolar inferior mínima.',
    candidateProfile: [
      'Hombres con aumento glandular o adiposo en el pecho que les genera incomodidad estética',
      'Varones con peso controlado que presentan hipertrofia pectoral benigna persistente',
      'Ausencia de desbalances hormonales activos no tratados'
    ],
    keyBenefits: [
      'Tórax plano, firme y con definición atlética masculina',
      'Cicatriz semicircular periareolar casi imperceptible oculta en el cambio de tono',
      'Recuperación de la confianza personal para retirarse la camiseta o practicar natación'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia local con sedación o general',
      duration: '1.5 a 2.5 horas',
      recovery: '5 a 7 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Perfil hormonal completo (testosterona, estradiol, prolactina, TSH)',
      'Ecografía de tórax masculino para diferenciar componente glandular de graso',
      'Suspender suplementos deportivos anabólicos'
    ],
    postCare: [
      'Uso de chaleco compresivo torácico masculino durante 3 a 4 semanas',
      'Evitar ejercicios de press de pecho o levantamiento de pesas por 30 días',
      'Drenajes postquirúrgicos en los primeros días'
    ],
    faqs: [
      {
        question: '¿La glándula resecada puede volver a crecer?',
        answer: 'Una vez extraída la glándula de forma completa, no vuelve a desarrollarse si no se consumen fármacos inductores ni esteroides anabólicos.'
      },
      {
        question: '¿Quedan cicatrices notorias en el pecho?',
        answer: 'La incisión se realiza en el borde inferior de la areola donde la transición natural de pigmentación la disimula extraordinariamente bien.'
      },
      {
        question: '¿Cuándo puedo volver a hacer deporte?',
        answer: 'Caminar y ejercicio aeróbico suave a los 7 días; ejercicios de musculación en el tren superior a las 4 semanas.'
      }
    ],
    relatedSlugs: ['lipoescultura-laser', 'lipo-vaser', 'marcacion-abdominal-hd'],
    isSensitiveIntimate: false
  },

  // ==========================================================================
  // CATEGORÍA 2: CIRUGÍA FACIAL (7 PROCEDIMIENTOS)
  // ==========================================================================
  {
    id: 'rinoplastia-ultrasonica',
    slug: 'rinoplastia-ultrasonica',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/rinoplastia.webp',
    aliases: ['rinoplastia', 'cirugia-de-nariz'],
    name: 'Rinoplastia Ultrasónica',
    subtitle: 'Precisión milimétrica ósea con piezoeléctrico para moldear el dorso y la punta nasal sin traumatismos',
    category: 'cirugia-facial',
    shortDescription: 'Cirugía estética y funcional de la nariz mediante bisturí piezoeléctrico ultrasónico sin fracturas a ciegas.',
    overview: 'Cirugía estética y funcional de la pirámide nasal ejecutada con instrumental piezoeléctrico de ultrasonido. Permite remodelar, limar y cortar los huesos nasales con precisión milimétrica sin desgarrar la mucosa ni vasos, solucionando desviaciones del tabique sin inflamación masiva.',
    candidateProfile: [
      'Pacientes con giba dorsal ósea prominente o punta nasal bulbosa o caída',
      'Dificultad respiratoria concomitante por tabique desviado o cornetes hipertróficos',
      'Deseo de refinamiento nasal armónico con el resto de las facciones del rostro'
    ],
    keyBenefits: [
      'Cero fracturas óseas traumáticas a ciegas tradicionales',
      'Inflamación reducida y ausencia de hematomas masivos ("ojos morados") en el 90% de casos',
      'Recuperación confortable sin dolorosos taponamientos nasales oclusivos',
      'Preservación y optimización de la función ventilatoria aérea respiratoria'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia general con tubo endotraqueal protegido',
      duration: '2.5 a 3.5 horas',
      recovery: '7 a 10 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Tomografía computarizada de nariz y senos paranasales si hay componente funcional',
      'No consumir aspirina ni antiinflamatorios 10 días previos',
      'Fotografía de perfilometría facial en consulta médica'
    ],
    postCare: [
      'Uso de férula termoplástica dorsal nasal durante 7 días',
      'Lavados nasales frecuentes con solución salina estéril isotónica',
      'Dormir con la cabeza elevada a 45 grados y no apoyar gafas por 6 semanas'
    ],
    faqs: [
      {
        question: '¿Es dolorosa la rinoplastia ultrasónica?',
        answer: 'Es sorprendentemente poco dolorosa; los pacientes describen una sensación de congestión nasal similar a una gripe leve más que dolor agudo.'
      },
      {
        question: '¿Se usan tapones nasales molestos?',
        answer: 'El Dr. Gómez utiliza férulas internas de silicona con vía aérea que permiten respirar inmediatamente tras la cirugía sin taponamientos asfixiantes.'
      },
      {
        question: '¿Cuándo se aprecia el resultado final de la nariz?',
        answer: 'Al retirar la férula a los 7 días se aprecia el cambio estructural; la definición completa de la piel de la punta concluye entre los 6 y 12 meses.'
      }
    ],
    relatedSlugs: ['alectoplastia', 'bichectomia', 'blefaroplastia'],
    isSensitiveIntimate: false
  },
  {
    id: 'blefaroplastia',
    slug: 'blefaroplastia',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/blefaroplastia.webp',
    aliases: ['cirugia-de-parpados', 'blefaroplastia-laser'],
    name: 'Blefaroplastia / Párpados',
    subtitle: 'Rejuvenecimiento de la mirada retirando bolsas grasas y exceso de piel palpebral',
    category: 'cirugia-facial',
    shortDescription: 'Cirugía estética de párpados superiores e inferiores que elimina el aspecto cansado y despeja los ojos.',
    overview: 'Rejuvenecimiento de la mirada mediante la resección del exceso de piel flácida en los párpados superiores y la extracción o redistribución de las bolsas grasas y corrección de ojeras en los párpados inferiores, despejando la mirada con cicatrices imperceptibles.',
    candidateProfile: [
      'Mirada pesada o aspecto constante de cansancio por piel redundante en párpados',
      'Bolsas grasas prominentes y ojeras en párpados inferiores',
      'Reducción del campo visual superior por caída del párpado sobre las pestañas'
    ],
    keyBenefits: [
      'Mirada despierta, luminosa, fresca y descansada sin alterar la expresión natural',
      'Ampliación notable del campo visual superior',
      'Cicatrices prácticamente invisibles ocultas en los pliegues naturales o por vía transconjuntival'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia local asistida con sedación consciente',
      duration: '1 a 2 horas',
      recovery: '5 a 7 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Valoración oftalmológica básica y agudeza visual previa',
      'Suspender medicamentos anticoagulantes y aspirinas',
      'Acudir sin maquillaje ni lentes de contacto'
    ],
    postCare: [
      'Compresas frías sobre los ojos durante las primeras 48 horas',
      'Uso de lágrimas artificiales lubricantes y gafas de sol oscuras en exteriores',
      'Retiro de puntos de sutura al 4° o 5° día'
    ],
    faqs: [
      {
        question: '¿Cambia la forma de mis ojos?',
        answer: 'No; la técnica del Dr. Gómez rejuvenece y despeja la mirada preservando la almendra y forma original de los ojos sin provocar redondez artificial.'
      },
      {
        question: '¿La blefaroplastia inferior deja cicatriz visible?',
        answer: 'Cuando solo existen bolsas de grasa sin exceso cutáneo, se interviene por vía transconjuntival (por dentro del párpado), con cero cortes externos.'
      },
      {
        question: '¿Cuándo puedo usar maquillaje en los ojos?',
        answer: 'A partir de los 10 días tras la cirugía, una vez las microincisiones han cerrado completamente.'
      }
    ],
    relatedSlugs: ['lifting-facial', 'rinoplastia-ultrasonica', 'lipopapada'],
    isSensitiveIntimate: false
  },
  {
    id: 'bichectomia',
    slug: 'bichectomia',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/bichectomia.webp',
    aliases: ['extraccion-bolsas-bichat', 'afinamiento-facial'],
    name: 'Bichectomía / Bolsas de Bichat',
    subtitle: 'Afinamiento de las mejillas para destacar los pómulos y la línea mandibular',
    category: 'cirugia-facial',
    shortDescription: 'Resección selectiva de las bolsas grasas de Bichat a través del interior de la boca.',
    overview: 'Extracción quirúrgica selectiva de las bolsas grasas de Bichat situadas en las mejillas a través de dos microincisiones de 1 cm dentro de la cavidad oral. Afina el tercio medio del rostro y acentúa el relieve de pómulos y mandíbula.',
    candidateProfile: [
      'Rostros redondeados o con exceso de volumen en mejillas a pesar de encontrarse en peso adecuado',
      'Deseo de mayor definición y perfilamiento de pómulos y mandíbula',
      'Buena estructura ósea facial de soporte'
    ],
    keyBenefits: [
      'Procedimiento ambulatorio rápido (30 a 45 minutos) y confortable',
      'Cero cicatrices visibles en el rostro (abordaje 100% intraoral)',
      'Afinamiento facial sutil, permanente y elegante'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia local simple o con sedación suave',
      duration: '30 a 45 minutos',
      recovery: '3 a 5 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Higiene oral minuciosa previa con cepillado e hilo dental',
      'Enjuagues bucales antisépticos con clorhexidina 0.12%',
      'Ayuno ligero si se acompaña de sedación'
    ],
    postCare: [
      'Dieta blanda y fría durante los primeros 2 días para evitar masticación forzada',
      'Aplicación de compresas frías en las mejillas y reposo de actividad física',
      'Higiene bucal cuidadosa tras cada alimento'
    ],
    faqs: [
      {
        question: '¿Se notan cicatrices por fuera?',
        answer: 'Ninguna; las incisiones se realizan en la mucosa interna de la boca y se suturan con puntos reabsorbibles que caen por sí solos.'
      },
      {
        question: '¿Puede envejecer mi rostro en el futuro?',
        answer: 'El Dr. Gómez extrae una porción calibrada y conservadora exclusivamente en pacientes candidatos para evitar adelgazamiento excesivo tardío.'
      },
      {
        question: '¿Cuándo se notan los resultados?',
        answer: 'La inflamación cede significativamente a las 2 semanas y el perfilamiento definitivo se consolida a partir del segundo mes.'
      }
    ],
    relatedSlugs: ['lipopapada', 'rinoplastia-ultrasonica', 'lifting-facial'],
    isSensitiveIntimate: false
  },
  {
    id: 'lifting-facial',
    slug: 'lifting-facial',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/lifting-facial.webp',
    aliases: ['ritidoplastia', 'estiramiento-facial'],
    name: 'Lifting Facial / Ritidoplastia',
    subtitle: 'Reposicionamiento del plano SMAS profundo para devolver la juventud y tensión facial natural',
    category: 'cirugia-facial',
    shortDescription: 'Cirugía de rejuvenecimiento integral que tensa las estructuras profundas del tercio medio e inferior del rostro.',
    overview: 'Cirugía avanzada de rejuvenecimiento facial. No estira la piel superficial sino que recoloca y tensa el sistema músculo-aponeurótico superficial (SMAS) profundo de mejillas, pómulos y línea mandibular, borrando surcos sin tensión antinatural.',
    candidateProfile: [
      'Hombres y mujeres a partir de los 45-50 años con descolgamiento de mejillas (jowls)',
      'Pérdida de definición en la línea mandibular y surcos nasogenianos acentuados',
      'Flacidez facial moderada a severa que busca rejuvenecimiento definitivo'
    ],
    keyBenefits: [
      'Rejuvenecimiento comprobado de 10 a 15 años manteniendo la naturalidad expresiva',
      'Reposición de volumen juvenil en pómulos y óvalo facial nítido',
      'Cicatrices meticulosamente camufladas en el contorno auricular y línea del cabello'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia general o local profunda con sedación',
      duration: '3.5 a 5 horas',
      recovery: '14 a 21 días',
      hospitalStay: '1 noche de observación'
    },
    preparation: [
      'Estudios prequirúrgicos completos y valoración cardiovascular exhaustiva',
      'Cesación estricta de tabaco 4 semanas antes para proteger la microcirculación cutánea',
      'Planificación digital del vector de reposicionamiento'
    ],
    postCare: [
      'Vendaje facial elástico suave durante las primeras 48 horas',
      'Dormir con la cabeza elevada a 30 grados para mitigar el edema',
      'Drenajes linfáticos suaves a partir del 5° día y protección solar rigurosa'
    ],
    faqs: [
      {
        question: '¿Quedaré con la cara estirada o con expresión congelada?',
        answer: 'No; el lifting moderno del plano profundo SMAS reposiciona la musculatura interna; la piel solo se readapta sin tirantez forzada, preservando la mímica natural.'
      },
      {
        question: '¿Cuánto dura el efecto de un lifting facial?',
        answer: 'Los efectos duran en promedio entre 10 y 12 años, manteniendo siempre a la persona con una apariencia más joven que su edad cronológica.'
      },
      {
        question: '¿Dónde se esconden las cicatrices?',
        answer: 'Se ocultan meticulosamente en la línea del cuero cabelludo y en las curvas anatómicas pre y retroauriculares por delante del trago.'
      }
    ],
    relatedSlugs: ['lipopapada', 'blefaroplastia', 'bichectomia'],
    isSensitiveIntimate: false
  },
  {
    id: 'alectoplastia',
    slug: 'alectoplastia',
    aliases: ['reduccion-alas-nasales'],
    name: 'Alectoplastia',
    subtitle: 'Refinamiento y reducción armónica de las alas y base nasal',
    category: 'cirugia-facial',
    shortDescription: 'Procedimiento quirúrgico preciso para estrechar fosas nasales anchas y armonizar la base de la nariz.',
    overview: 'La alectoplastia remodela selectivamente el ancho de las alas nasales y las narinas para lograr una proporción equilibrada con el dorso, la punta nasal y la distancia intercantal del rostro, con cicatrices ocultas en el surco alar natural.',
    candidateProfile: [
      'Pacientes con alas nasales anchas o fosas nasales dilatadas al sonreír o en reposo',
      'Deseo de refinar únicamente la base nasal sin intervenir el dorso óseo',
      'Complemento estético durante una rinoplastia estructural'
    ],
    keyBenefits: [
      'Base nasal más estilizada y proporcionada con las facciones del rostro',
      'Procedimiento ambulatorio rápido con mínima inflamación',
      'Cicatrices milimétricas ocultas en el pliegue natural del ala nasal'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia local o general si se combina con rinoplastia',
      duration: '45 minutos a 1 hora',
      recovery: '3 a 5 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Evaluación fotográfica frontal y basal de las proporciones nasales',
      'Exámenes prequirúrgicos básicos y ayuno si requiere sedación',
      'Suspender anticoagulantes y aspirina 10 días antes'
    ],
    postCare: [
      'Higiene cuidadosa del surco alar y aplicación de pomada antibiótica indicada',
      'Evitar gesticulación forzada o sonarse bruscamente durante la primera semana',
      'Protección solar rigurosa sobre los pliegues nasales'
    ],
    faqs: [
      {
        question: '¿La alectoplastia se puede hacer sola sin rinoplastia completa?',
        answer: 'Sí; cuando el dorso y la punta nasal ya son armónicos, la alectoplastia puede realizarse de forma aislada bajo anestesia local.'
      },
      {
        question: '¿Quedan cicatrices visibles?',
        answer: 'Las incisiones se esconden exactamente en el surco natural donde el ala nasal se une con la mejilla, resultando prácticamente imperceptibles.'
      },
      {
        question: '¿Afecta la respiración?',
        answer: 'No, el Dr. Gómez planifica una resección calibrada que respeta la válvula nasal externa y la función respiratoria.'
      }
    ],
    relatedSlugs: ['rinoplastia-ultrasonica', 'bichectomia', 'lipopapada'],
    isSensitiveIntimate: false
  },
  {
    id: 'lipopapada',
    slug: 'lipopapada',
    aliases: ['lipolisis-de-papada', 'perfilamiento-cervical'],
    name: 'Lipopapada',
    subtitle: 'Eliminación de grasa submentoniana y definición del contorno mandibular',
    category: 'cirugia-facial',
    shortDescription: 'Lipólisis láser o micro-aspiración selectiva para suprimir la papada y estilizar el perfil cervical.',
    overview: 'Procedimiento mínimamente invasivo que extrae el depósito adiposo localizado bajo el mentón y el reborde mandibular mediante microcánulas y tecnología láser para favorecer la retracción cutánea y destacar el ángulo cervicomentoniano.',
    candidateProfile: [
      'Pacientes con acumulación grasa submentoniana (papada) resistente a dieta',
      'Pérdida de nitidez en la línea mandibular en vista de perfil',
      'Buena calidad elástica de la piel del cuello'
    ],
    keyBenefits: [
      'Perfil facial y mandibular más nítido, estilizado y juvenil',
      'Microincisión oculta de 3 mm bajo el mentón',
      'Recuperación rápida con retorno ágil a labores cotidianas'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia local tumescente con o sin sedación',
      duration: '45 minutos a 1.5 horas',
      recovery: '3 a 5 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Valoración médica de la elasticidad cutánea cervical',
      'Laboratorios prequirúrgicos básicos',
      'Suspender antiinflamatorios y suplementos 10 días antes'
    ],
    postCare: [
      'Uso de mentonera compresiva suave durante los primeros días según indicación',
      'Dormir con cabecera ligeramente elevada las primeras 48 horas',
      'Drenajes linfáticos faciales suaves'
    ],
    faqs: [
      {
        question: '¿Queda piel flácida después de retirar la grasa de la papada?',
        answer: 'En pacientes con buena elasticidad o al asociar tecnología láser subdérmica, la piel se retrae y adhiere adecuadamente al contorno mandibular.'
      },
      {
        question: '¿Se puede combinar con bichectomía?',
        answer: 'Sí, la combinación de lipopapada y bichectomía es frecuente para afinar el tercio medio e inferior del rostro.'
      },
      {
        question: '¿Cuándo se ven los resultados?',
        answer: 'El cambio inicial es visible desde la primera semana y el perfilamiento definitivo se aprecia entre 4 y 8 semanas.'
      }
    ],
    relatedSlugs: ['bichectomia', 'lifting-facial', 'alectoplastia'],
    isSensitiveIntimate: false
  },
  {
    id: 'otoplastia',
    slug: 'otoplastia',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/otoplastia.webp',
    aliases: ['cirugia-de-orejas', 'correccion-orejas-en-asa'],
    name: 'Otoplastia / Orejas en Asa',
    subtitle: 'Corrección de la separación y remodelación del cartílago auricular',
    category: 'cirugia-facial',
    shortDescription: 'Cirugía que aproxima las orejas prominentes a la cabeza y crea los pliegues cartilaginosos ausentes.',
    overview: 'Intervención plástica destinada a corregir las orejas prominentes o "en asa". Modela y plica el cartílago auricular para recrear el pliegue del antihélix y reduce la concha auricular, reposicionando las orejas pegadas a la cabeza con total simetría y naturalidad.',
    candidateProfile: [
      'Adultos y niños mayores de 6-7 años con orejas despegadas ("en asa")',
      'Asimetría auricular notoria o deformidades del cartílago del antihélix',
      'Deseo de recuperar la comodidad estética para lucir cualquier peinado'
    ],
    keyBenefits: [
      'Corrección definitiva e inmediata de la proyección excesiva de las orejas',
      'Cicatriz totalmente oculta en el surco posterior retroauricular',
      'Procedimiento seguro y de rápida recuperación con mínima molestia'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia local más sedación (o general en niños)',
      duration: '1 a 2 horas',
      recovery: '5 a 7 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Lavado minucioso de orejas y cuero cabelludo con jabón antiséptico',
      'Pruebas de coagulación y valoración prequirúrgica',
      'Acudir con ropa holgada con botones frontales'
    ],
    postCare: [
      'Uso de diadema o banda elástica deportiva suave para dormir durante 3 semanas',
      'Retiro del vendaje cefálico a las 48-72 horas',
      'Evitar deportes de contacto físico durante un mes'
    ],
    faqs: [
      {
        question: '¿Las orejas pueden volver a despegarse?',
        answer: 'Con las técnicas de debilitamiento del cartílago y suturas de sustentación interna empleadas por el Dr. Gómez, la tasa de recidiva es inferior al 1%.'
      },
      {
        question: '¿Afecta la audición?',
        answer: 'En lo absoluto; es una cirugía que interviene exclusivamente sobre el pabellón cartilaginoso externo sin tocar el conducto ni las estructuras auditivas.'
      },
      {
        question: '¿Cuándo se retiran los vendajes?',
        answer: 'El vendaje inicial se retira a las 48-72 horas en consulta y se sustituye por una banda elástica suave tipo tenista para dormir.'
      }
    ],
    relatedSlugs: ['rinoplastia-ultrasonica', 'alectoplastia', 'blefaroplastia'],
    isSensitiveIntimate: false
  },

  // ==========================================================================
  // CATEGORÍA 3: CIRUGÍA ÍNTIMA (5 PROCEDIMIENTOS)
  // Tratamiento Bioético: Sin fotografías explícitas públicas; isSensitiveIntimate: true
  // ==========================================================================
  {
    id: 'rejuvenecimiento-vaginal-laser',
    slug: 'rejuvenecimiento-vaginal-laser',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/rejuvenecimiento-vaginal.webp',
    aliases: ['rejuvenecimiento-vaginal', 'laser-vaginal', 'tensado-laser', 'vaginoplastia', 'tensado-vaginal'],
    name: 'Rejuvenecimiento Vaginal',
    subtitle: 'Vaginoplastia funcional y tensado láser del canal vaginal y suelo pélvico',
    category: 'cirugia-intima',
    shortDescription: 'Procedimiento funcional y estético orientado a restaurar el tono, la lubricación y el confort íntimo.',
    overview: 'Abordaje integral que puede combinar tecnología láser fraccionada o reparación quirúrgica del canal vaginal según la valoración médica, estimulando el colágeno mucoso y fortaleciendo el soporte pélvico para mejorar el bienestar íntimo.',
    candidateProfile: [
      'Mujeres con sensación de amplitud o pérdida de tono vaginal posparto',
      'Sequedad vaginal, atrofia o molestias funcionales en la intimidad',
      'Deseo de mejorar la firmeza y confort de la zona íntima con absoluta reserva'
    ],
    keyBenefits: [
      'Fortalecimiento del tono vaginal y soporte del suelo pélvico',
      'Mejora en la hidratación, elasticidad y confort íntimo',
      'Protocolo discreto con recuperación ágil y seguimiento médico privado'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia tópica, local con sedación o peridural según técnica',
      duration: '30 minutos a 1.5 horas',
      recovery: '2 a 7 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Citología cervicovaginal al día e higiene íntima previa',
      'Descartar infecciones urinarias o vaginales activas',
      'Programar fuera de los días del período menstrual'
    ],
    postCare: [
      'Abstinencia sexual temporal según el tipo de abordaje realizado',
      'Uso de ropa holgada de algodón y medidas de higiene suave',
      'Controles médicos confidenciales de seguimiento'
    ],
    faqs: [
      {
        question: '¿El procedimiento requiere hospitalización?',
        answer: 'No; tanto la modalidad con láser como la reparación ambulatoria permiten el retorno a casa el mismo día.'
      },
      {
        question: '¿Afecta la sensibilidad íntima?',
        answer: 'Al contrario, está orientado a mejorar el tono tisular y el confort funcional respetando las estructuras sensitivas.'
      },
      {
        question: '¿Cómo se protege mi privacidad?',
        answer: 'Todo el proceso se maneja bajo estricto secreto profesional médico y agenda privada en consulta.'
      }
    ],
    relatedSlugs: ['monsplastia-reduccion-monte-de-venus', 'faloplastia'],
    isSensitiveIntimate: true
  },
  {
    id: 'faloplastia',
    slug: 'faloplastia',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/faloplastia.webp',
    aliases: ['elongacion-peneana'],
    name: 'Faloplastia',
    subtitle: 'Elongación anatómica mediante liberación calibrada del ligamento suspensorio',
    category: 'cirugia-intima',
    shortDescription: 'Procedimiento íntimo masculino enfocado en ganar longitud visible en reposo con absoluta confidencialidad.',
    overview: 'Intervención quirúrgica de cirugía íntima masculina que libera parcialmente el ligamento suspensorio del pene a través de una incisión discreta en la base púbica, permitiendo una mayor proyección externa del cuerpo peneano en estado de reposo.',
    candidateProfile: [
      'Hombres adultos con inquietud estética por la longitud aparente en estado de reposo',
      'Evaluación médica individual de anatomía púbica y expectativas realistas',
      'Compromiso con el protocolo de cuidados y tracción postoperatoria'
    ],
    keyBenefits: [
      'Mayor proyección anatómica en reposo respetando la función eréctil y urinaria',
      'Incisión camuflada en la zona púbica pilosa',
      'Atención confidencial respaldada por formación internacional en estética íntima masculina'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia local con sedación o peridural',
      duration: '1.5 a 2 horas',
      recovery: '5 a 7 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Consulta médica privada y valoración anatómica completa',
      'Exámenes prequirúrgicos de laboratorio y ayuno de 8 horas',
      'Rasurado higiénico de la zona púbica 24 horas antes'
    ],
    postCare: [
      'Reposo relativo los primeros días y uso de ropa interior cómoda de soporte',
      'Abstinencia sexual durante 4 a 6 semanas según evolución médica',
      'Seguimiento estricto con protocolo de rehabilitación postoperatoria'
    ],
    faqs: [
      {
        question: '¿Afecta la función eréctil o la sensibilidad?',
        answer: 'No; el procedimiento actúa sobre el ligamento suspensorio externo sin comprometer los cuerpos cavernosos ni las vías nerviosas sensitivas.'
      },
      {
        question: '¿Se puede combinar con lipoplastia púbica?',
        answer: 'Sí, retirar el exceso de grasa suprapúbica potencia visualmente la proyección lograda.'
      },
      {
        question: '¿Cuándo se retoman las relaciones sexuales?',
        answer: 'Por lo general se autoriza el retorno gradual entre las 4 y 6 semanas tras la revisión médica.'
      }
    ],
    relatedSlugs: ['frenuloplastia', 'escrotoplastia', 'monsplastia-reduccion-monte-de-venus'],
    isSensitiveIntimate: true
  },
  {
    id: 'frenuloplastia',
    slug: 'frenuloplastia',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/alt-urologo-frenuloplastia-circuncision.webp',
    aliases: ['frenuloplastia-laser'],
    name: 'Frenuloplastia',
    subtitle: 'Corrección quirúrgica del frenillo peneano corto o restrictivo con tecnología láser',
    category: 'cirugia-intima',
    shortDescription: 'Microcirugía ambulatoria que libera la tensión del frenillo corto evitando dolor o desgarros.',
    overview: 'Procedimiento ambulatorio preciso que corrige el frenillo breve mediante plastia o liberación con láser o microbisturí, eliminando la tirantez durante la retracción del prepucio y previniendo molestias o sangrados en la intimidad.',
    candidateProfile: [
      'Hombres con frenillo corto que genera dolor, tirantez o curvatura ventral al retraer',
      'Antecedentes de microdesgarros o sangrado recurrente durante las relaciones',
      'Búsqueda de solución funcional rápida sin requerir circuncisión completa'
    ],
    keyBenefits: [
      'Alivio definitivo de la tensión y dolor en el frenillo',
      'Procedimiento ambulatorio breve bajo anestesia local',
      'Suturas reabsorbibles finas con cicatrización discreta'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia local',
      duration: '30 a 45 minutos',
      recovery: '2 a 3 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Higiene íntima cuidadosa previa al procedimiento',
      'Valoración médica individual para descartar infecciones locales',
      'No requiere hospitalización ni ayuno prolongado'
    ],
    postCare: [
      'Lavados suaves con solución antiséptica indicada tras cada micción',
      'Evitar fricción y mantener abstinencia sexual por 3 a 4 semanas',
      'Los puntos absorbibles caen de forma espontánea'
    ],
    faqs: [
      {
        question: '¿La frenuloplastia es lo mismo que la circuncisión?',
        answer: 'No; la frenuloplastia actúa exclusivamente sobre el frenillo para liberar tensión, conservando el prepucio si el paciente así lo desea.'
      },
      {
        question: '¿Es un procedimiento doloroso?',
        answer: 'Se realiza con anestesia local efectiva y el postoperatorio cursa con molestias leves controlables con analgésicos comunes.'
      },
      {
        question: '¿Cuánto tiempo tarda la recuperación?',
        answer: 'A los 2 o 3 días puede retomar labores de oficina; la cicatrización completa para actividad sexual toma cerca de 3 a 4 semanas.'
      }
    ],
    relatedSlugs: ['faloplastia', 'escrotoplastia', 'monsplastia-reduccion-monte-de-venus'],
    isSensitiveIntimate: true
  },
  {
    id: 'escrotoplastia',
    slug: 'escrotoplastia',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/escrotoplastia-1.webp',
    aliases: ['lifting-escrotal'],
    name: 'Escrotoplastia',
    subtitle: 'Resección y elevación del tejido escrotal redundante o colgante',
    category: 'cirugia-intima',
    shortDescription: 'Lifting escrotal funcional y estético que corrige la flacidez o descenso excesivo del escroto.',
    overview: 'Cirugía íntima masculina enfocada en retirar el exceso de piel escrotal laxa o corregir el puente escroto-peneano alto ("webbed penis"), brindando un contorno más firme, elevado y cómodo al vestir o ejercitarse.',
    candidateProfile: [
      'Hombres con descenso o flacidez escrotal marcada que causa incomodidad física',
      'Presencia de pliegue cutáneo alto entre el escroto y la base del pene',
      'Molestias al practicar deportes o usar ropa interior ajustada'
    ],
    keyBenefits: [
      'Contorno genital más firme, proporcionado y confortable',
      'Mejora visual de la longitud aparente al corregir el pliegue escroto-peneano',
      'Cicatriz fina oculta en el rafe medio escrotal'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia local con sedación',
      duration: '1 a 1.5 horas',
      recovery: '5 a 7 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Valoración médica privada y exámenes básicos preoperatorios',
      'Higiene local y rasurado cuidadoso según indicación médica',
      'Suspender anticoagulantes 10 días antes'
    ],
    postCare: [
      'Uso de suspensorio o ropa interior de soporte firme durante 2 semanas',
      'Compresas frías suaves locales en las primeras 48 horas',
      'Abstinencia sexual y de ejercicio intenso por 4 semanas'
    ],
    faqs: [
      {
        question: '¿Afecta la función testicular o la fertilidad?',
        answer: 'No; la intervención se limita estrictamente a la piel superficial del escroto sin manipular los testículos ni el cordón espermático.'
      },
      {
        question: '¿Dónde queda la cicatriz?',
        answer: 'Se sitúa en la línea media natural del escroto (rafe), mimetizándose con los pliegues propios de la piel.'
      },
      {
        question: '¿Se puede asociar con faloplastia?',
        answer: 'Sí, con frecuencia se planifican en conjunto para lograr una armonía integral de la zona íntima masculina.'
      }
    ],
    relatedSlugs: ['faloplastia', 'frenuloplastia', 'monsplastia-reduccion-monte-de-venus'],
    isSensitiveIntimate: true
  },
  {
    id: 'monsplastia-reduccion-monte-de-venus',
    slug: 'monsplastia-reduccion-monte-de-venus',
    featuredImage: 'https://clinicacolombianaobesidad.com/wp-content/uploads/2024/11/genitales-hombre_lipolaser-pubico-masculino_clinica-sanza.webp',
    aliases: ['lipoplastia-pubica', 'monsplastia'],
    name: 'Lipoplastia Púbica / Monte de Venus',
    subtitle: 'Reducción del abultamiento graso y flacidez en el pubis para mayor comodidad',
    category: 'cirugia-intima',
    shortDescription: 'Liposucción y resección de piel redundante en el área púbica o monte de Venus.',
    overview: 'Remodelación estética del monte de Venus mediante lipoaspiración precisa de la almohadilla grasa prominente y, si coexiste descolgamiento, resección y retensado cutáneo superior (lifting púbico), aplanando el perfil suprapúbico.',
    candidateProfile: [
      'Pacientes con acumulación grasa prominente o descolgamiento en el monte de Venus',
      'Incomodidad o abultamiento notorio con ropa ceñida, mallas deportivas o trajes de baño',
      'Distensión suprapúbica tras pérdidas masivas de peso o cicatrices previas'
    ],
    keyBenefits: [
      'Pubis plano, definido y proporcionado con la silueta abdominal',
      'Comodidad total para vestir leggings, ropa deportiva y trajes de baño',
      'Procedimiento mínimamente invasivo con asistencia láser'
    ],
    clinicalMetrics: {
      anesthesia: 'Anestesia local tumescente o con sedación',
      duration: '1 a 1.5 horas',
      recovery: '3 a 5 días',
      hospitalStay: 'Ambulatorio'
    },
    preparation: [
      'Depilación o afeitado higiénico de la zona púbica 48 horas previas',
      'Pruebas de laboratorio estándar',
      'Ayuno prequirúrgico si se acompaña de sedación'
    ],
    postCare: [
      'Uso de prenda elástica con compresión suprapúbica por 2 a 3 semanas',
      'Drenajes postquirúrgicos suaves y curación de microincisiones',
      'Evitar prendas que rocen directamente sobre la incisión baja del pubis'
    ],
    faqs: [
      {
        question: '¿Se puede hacer al mismo tiempo que una abdominoplastia?',
        answer: 'Sí, frecuentemente se realiza dentro de la misma cirugía de lipectomía o lipoescultura para lograr un contorno corporal y púbico continuo y estético.'
      },
      {
        question: '¿Quedan cicatrices notorias?',
        answer: 'Si solo es liposucción láser, las microincisiones son de 3 mm; si requiere resección de piel sobrante, la cicatriz queda camuflada en la línea más baja del bikini.'
      },
      {
        question: '¿Afecta la sensibilidad íntima?',
        answer: 'No compromete ninguna estructura nerviosa profunda ni la sensibilidad erógena, actuando solo en el plano adiposo celular subcutáneo suprapúbico.'
      }
    ],
    relatedSlugs: ['abdominoplastia', 'faloplastia', 'rejuvenecimiento-vaginal-laser'],
    isSensitiveIntimate: true
  }
];

// ============================================================================
// CATALOG HELPER FUNCTIONS
// ============================================================================

/**
 * Returns the complete list of all 29 surgical procedures.
 */
export function getAllProcedures(): Procedure[] {
  return procedures;
}

/**
 * Returns all procedures belonging to a specific category.
 * @param category - 'cirugia-corporal' | 'cirugia-facial' | 'cirugia-intima'
 */
export function getProceduresByCategory(category: ProcedureCategory | string): Procedure[] {
  return procedures.filter(p => p.category === category);
}

/**
 * Returns all procedures belonging to a specific body subcategory.
 * @param subcategory - 'contorno-corporal' | 'cirugia-mamaria'
 */
export function getProceduresBySubcategory(subcategory: BodySubcategory | string): Procedure[] {
  return procedures.filter(p => p.bodySubcategory === subcategory);
}

/**
 * Finds a procedure by its canonical slug or any registered alias.
 * Supports dual invocation styles:
 * - getProcedureBySlug(slug)
 * - getProcedureBySlug(category, slug)
 */
export function getProcedureBySlug(categoryOrSlug: string, maybeSlug?: string): Procedure | undefined {
  if (maybeSlug !== undefined) {
    const category = categoryOrSlug;
    const targetSlug = maybeSlug.toLowerCase().trim();
    // Primary match: category AND (slug or alias)
    const exactMatch = procedures.find(
      p => p.category === category && (p.slug === targetSlug || p.aliases?.includes(targetSlug))
    );
    if (exactMatch) return exactMatch;

    // Resilient fallback: match by slug/alias regardless of category
    return procedures.find(
      p => p.slug === targetSlug || p.aliases?.includes(targetSlug)
    );
  }

  // Single argument: slug or alias
  const targetSlug = categoryOrSlug.toLowerCase().trim();
  return procedures.find(
    p => p.slug === targetSlug || p.aliases?.includes(targetSlug)
  );
}

/**
 * Normalizes category slugs and common aliases to canonical ProcedureCategory.
 */
export function normalizeCategorySlug(category: string): ProcedureCategory | undefined {
  if (!category) return undefined;
  const clean = category.toLowerCase().trim();
  if (clean === 'cirugia-corporal' || clean === 'corporal') return 'cirugia-corporal';
  if (clean === 'cirugia-facial' || clean === 'facial') return 'cirugia-facial';
  if (clean === 'cirugia-intima' || clean === 'intima') return 'cirugia-intima';
  return undefined;
}

/**
 * Returns related procedure objects for a given procedure.
 * Filters out broken links or non-existent slugs safely, avoids self-references,
 * and supports an optional limit (defaults to 3).
 */
export function getRelatedProcedures(procedure: Procedure, limit = 3): Procedure[] {
  const resolved: Procedure[] = [];
  if (procedure.relatedSlugs && Array.isArray(procedure.relatedSlugs)) {
    for (const slugOrAlias of procedure.relatedSlugs) {
      if (slugOrAlias === procedure.slug || procedure.aliases?.includes(slugOrAlias)) {
        continue;
      }
      const found = getProcedureBySlug(slugOrAlias);
      if (found && found.id !== procedure.id && !resolved.some(r => r.id === found.id)) {
        resolved.push(found);
      }
    }
  }

  // Backfill from same category if resolved count < limit
  if (resolved.length < limit) {
    const fallback = procedures.filter(
      p => p.id !== procedure.id &&
           p.category === procedure.category &&
           !resolved.some(r => r.id === p.id)
    );
    resolved.push(...fallback.slice(0, limit - resolved.length));
  }

  return resolved.slice(0, limit);
}

/**
 * Returns procedures grouped by category for optgroup rendering (e.g., in /agendar).
 */
export function getProceduresGroupedByCategory(): Record<ProcedureCategory, Procedure[]> {
  return {
    'cirugia-corporal': getProceduresByCategory('cirugia-corporal'),
    'cirugia-facial': getProceduresByCategory('cirugia-facial'),
    'cirugia-intima': getProceduresByCategory('cirugia-intima')
  };
}
