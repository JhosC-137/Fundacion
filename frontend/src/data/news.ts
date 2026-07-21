export interface NewsArticle {
  title: string;
  category: string;
  date: string;
  image?: string;
  video?: string;
  excerpt: string;
  content: string;
  slug: string;
}

export const newsArticles: NewsArticle[] = [
  {
    title: "Culmina exitosamente el programa 'Semillas del Saber' con 500 niños beneficiados",
    category: "EDUCACIÓN",
    date: "15 Jul 2026",
    video: "https://youtu.be/nWVtTpoojFw?si=AFm3BYfWVKAQfUu_",
    excerpt: "Con una emotiva ceremonia de clausura, celebramos los logros académicos de cientos de estudiantes que completaron el ciclo de refuerzo escolar intensivo.",
    content: "El programa 'Semillas del Saber' ha concluido su ciclo 2026 con resultados históricos. Durante 6 meses, 500 niños y niñas de comunidades rurales recibieron apoyo académico, material escolar y acompañamiento emocional. Esta iniciativa busca reducir la brecha educativa y garantizar que las futuras generaciones tengan las herramientas necesarias para prosperar. Agradecemos a todos los voluntarios y donantes que hicieron esto posible.",
    slug: "clausura-semillas-del-saber"
  },
  {
    title: "Nueva alianza estratégica para impulsar emprendimientos tecnológicos",
    category: "INNOVACIÓN",
    date: "02 Jul 2026",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
    excerpt: "Firmamos un convenio con empresas del sector tech para crear un fondo de capital semilla dirigido a jóvenes innovadores de zonas periurbanas.",
    content: "La Fundación Revivir ha firmado un acuerdo sin precedentes con importantes empresas tecnológicas nacionales e internacionales. Este convenio establece un fondo de capital semilla de $100,000 USD destinado exclusivamente a apoyar startups fundadas por jóvenes de zonas vulnerables. El programa también incluirá mentoría técnica, acceso a espacios de coworking y capacitación en metodologías ágiles.",
    slug: "alianza-emprendimientos-tecnologicos"
  },
  {
    title: "Jornada médica gratuita atiende a más de 300 familias rurales",
    category: "SALUD",
    date: "28 Jun 2026",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    excerpt: "Nuestro equipo de médicos voluntarios recorrió tres comunidades brindando atención en pediatría, odontología y medicina general preventiva.",
    content: "La salud preventiva es uno de nuestros pilares fundamentales. En nuestra última brigada médica, un equipo de 45 profesionales voluntarios se trasladó a las comunidades de Valle Grande y San Antonio. Se realizaron consultas pediátricas, chequeos dentales, entrega de medicamentos esenciales y talleres de higiene. Este esfuerzo continuo demuestra nuestro compromiso con el bienestar integral de las poblaciones más alejadas.",
    slug: "jornada-medica-familias-rurales"
  },
  {
    title: "Reforestación masiva: Plantamos 5,000 árboles en zonas afectadas",
    category: "MEDIO AMBIENTE",
    date: "10 Jun 2026",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop",
    excerpt: "Como parte de nuestra acción climática, voluntarios y comunidades locales se unieron para restaurar ecosistemas dañados por incendios.",
    content: "El proyecto 'Bosques Vivos' logró plantar 5,000 plantines de especies nativas en un solo fin de semana. Esta iniciativa no solo ayuda a restaurar la flora y fauna local tras los recientes incendios forestales, sino que también concientiza a los jóvenes sobre la importancia de la conservación. Cada árbol plantado representa esperanza y vida para nuestro planeta.",
    slug: "reforestacion-masiva-5000-arboles"
  },
  {
    title: "Feria de Empleabilidad conecta a 200 jóvenes con su primer trabajo",
    category: "EMPLEABILIDAD",
    date: "22 May 2026",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    excerpt: "Empresas aliadas abrieron sus puertas para contratar talento joven formado en nuestros programas de capacitación técnica.",
    content: "El salto de la educación al mundo laboral es un desafío crucial. Nuestra Primera Feria de Empleabilidad Inclusiva logró que más de 50 empresas líderes realizaran entrevistas in situ a egresados de nuestros centros técnicos. Como resultado, 200 jóvenes consiguieron contratos formales, transformando no solo sus vidas, sino la economía de sus familias. La dignidad del trabajo es clave para la movilidad social.",
    slug: "feria-empleabilidad-primer-trabajo"
  },
  {
    title: "Taller de Liderazgo Comunitario forma a la nueva generación",
    category: "LIDERAZGO",
    date: "05 May 2026",
    image: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=800&auto=format&fit=crop",
    excerpt: "Jóvenes líderes se capacitan en resolución de conflictos, gestión de proyectos y principios éticos para guiar a sus comunidades.",
    content: "Durante un retiro de tres días, 80 jóvenes con potencial de liderazgo participaron en talleres inmersivos. Aprender a escuchar, planificar estrategias sociales y liderar desde la humildad y los valores fueron los ejes centrales del encuentro. Estamos seguros de que estos jóvenes se convertirán en agentes de cambio positivo y guiarán a Bolivia hacia un futuro más prometedor.",
    slug: "taller-liderazgo-comunitario"
  },
  {
    title: "Nueva campaña de recolección de útiles escolares",
    category: "EDUCACIÓN",
    date: "12 Abr 2026",
    video: "https://youtu.be/SArY66eY0qU?si=G07K_7Yl_1iVfK-3",
    excerpt: "Lanzamos nuestra campaña anual para dotar de material escolar a más de 1,000 niños de escuelas públicas rurales.",
    content: "Con el objetivo de combatir la deserción escolar, lanzamos 'Mochilas con Esperanza'. Invitamos a empresas y ciudadanos a donar útiles escolares nuevos o en buen estado. Todo lo recaudado será distribuido en 15 escuelas rurales de nuestro país, asegurando que ningún niño se quede sin estudiar por falta de recursos materiales. ¡Súmate a esta iniciativa!",
    slug: "campana-utiles-escolares"
  },
  {
    title: "Inauguración de un nuevo centro comunitario",
    category: "COMUNIDAD",
    date: "01 Mar 2026",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800&auto=format&fit=crop",
    excerpt: "Abrimos las puertas de un nuevo espacio de encuentro y capacitación para mujeres emprendedoras y jóvenes.",
    content: "Estamos emocionados de anunciar la inauguración oficial de nuestro quinto Centro Comunitario Integral. Este espacio cuenta con aulas equipadas, conexión a internet y áreas de recreación. Su propósito principal será brindar talleres gratuitos de oficios técnicos y empoderamiento a mujeres cabeza de familia, así como apoyo escolar a jóvenes en situación de vulnerabilidad.",
    slug: "inauguracion-centro-comunitario"
  }
];
