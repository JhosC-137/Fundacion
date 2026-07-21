"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, HeartPulse, Briefcase, Lightbulb, Microscope, Leaf, Home, ShieldCheck, Star, CheckCircle2 } from "lucide-react";
import { use } from "react";

/* ─── Animated Background ─── */
function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number; hue: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = document.documentElement.scrollHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 45; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: Math.random() * 2.5 + 1,
        opacity: Math.random() * 0.12 + 0.03,
        hue: Math.random() > 0.5 ? 24 : 30,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 90%, 55%, ${p.opacity})`;
        ctx.fill();
      });
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `hsla(24, 80%, 55%, ${0.025 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: "linear-gradient(135deg, #fefcfb 0%, #fff5ed 30%, #fef3e8 60%, #fefcfb 100%)" }}
    />
  );
}

// Datos completos de los 9 pilares
const pillarData: Record<string, {
  title: string;
  color: string;
  gradient: string;
  icon: any;
  description: string;
  objectives: string[];
  programs: { name: string; desc: string }[];
  impact: string;
}> = {
  "educacion-integral": {
    title: "Educación Integral",
    color: "bg-red-500",
    gradient: "from-red-500 to-rose-600",
    icon: BookOpen,
    description: "Promovemos una educación que trasciende lo académico, integrando el desarrollo de competencias cognitivas, socioemocionales, espirituales y prácticas. Creemos que una formación holística es la base para que cada persona alcance su máximo potencial y contribuya positivamente a la sociedad.",
    objectives: [
      "Garantizar el acceso a educación de calidad para niños, jóvenes y adultos en situación de vulnerabilidad",
      "Desarrollar programas de refuerzo escolar y tutorías personalizadas",
      "Promover la formación técnica y profesional con enfoque en competencias del siglo XXI",
      "Implementar metodologías pedagógicas innovadoras y culturalmente pertinentes",
    ],
    programs: [
      { name: "Programa Semillas del Saber", desc: "Refuerzo educativo y tutorías para niños y adolescentes en comunidades rurales y periurbanas." },
      { name: "Becas Revivir", desc: "Sistema de becas integrales para jóvenes talentosos con escasos recursos económicos." },
      { name: "Formación Docente", desc: "Capacitación continua de educadores en metodologías activas y tecnologías educativas." },
    ],
    impact: "Más de 2,500 estudiantes beneficiados con programas de refuerzo educativo y formación integral en los últimos 3 años.",
  },
  "salud-bienestar": {
    title: "Salud y Bienestar Integral",
    color: "bg-teal-500",
    gradient: "from-teal-500 to-cyan-600",
    icon: HeartPulse,
    description: "Abordamos la salud desde una perspectiva integral que contempla el bienestar físico, mental, emocional y espiritual. Trabajamos para que las comunidades más vulnerables accedan a servicios de salud preventiva, atención primaria y acompañamiento psicosocial.",
    objectives: [
      "Llevar servicios de salud preventiva a comunidades rurales y periurbanas",
      "Promover hábitos de vida saludable y nutrición adecuada",
      "Brindar acompañamiento psicosocial a familias en situación de riesgo",
      "Formar promotores de salud comunitaria como agentes de cambio local",
    ],
    programs: [
      { name: "Salud para Todos", desc: "Jornadas médicas itinerantes con atención gratuita en especialidades básicas." },
      { name: "Mente Sana", desc: "Programa de salud mental comunitaria con talleres de bienestar emocional y manejo del estrés." },
      { name: "Nutrición Activa", desc: "Educación nutricional y entrega de suplementos para niños y madres gestantes." },
    ],
    impact: "Más de 5,000 personas atendidas en jornadas de salud preventiva y más de 800 familias en acompañamiento psicosocial.",
  },
  "empleabilidad": {
    title: "Empleabilidad y Desarrollo Económico",
    color: "bg-blue-500",
    gradient: "from-blue-500 to-indigo-600",
    icon: Briefcase,
    description: "Fortalecemos las competencias laborales de jóvenes y adultos, conectándolos con oportunidades de empleo digno y desarrollo profesional. Articulamos procesos de formación técnica, orientación vocacional y vinculación con el sector productivo.",
    objectives: [
      "Desarrollar competencias técnicas y blandas para la inserción laboral exitosa",
      "Crear redes de vinculación entre talento formado y empresas responsables",
      "Promover la inclusión laboral de poblaciones vulnerables y personas con discapacidad",
      "Impulsar programas de pasantías y prácticas profesionales supervisadas",
    ],
    programs: [
      { name: "Talento Joven", desc: "Formación en habilidades digitales, idiomas y competencias blandas para jóvenes de 18 a 30 años." },
      { name: "Puente Laboral", desc: "Plataforma de intermediación entre candidatos capacitados y empresas aliadas." },
      { name: "Empleo Inclusivo", desc: "Programa especializado en inserción laboral de personas con discapacidad." },
    ],
    impact: "Más de 1,200 jóvenes insertados en el mercado laboral formal con empleos dignos y sostenibles.",
  },
  "emprendimiento": {
    title: "Emprendimiento e Innovación",
    color: "bg-orange-500",
    gradient: "from-orange-500 to-amber-600",
    icon: Lightbulb,
    description: "Fomentamos el espíritu emprendedor y la cultura de innovación como motores de desarrollo económico local y movilidad social. Acompañamos a emprendedores desde la ideación hasta la consolidación de sus negocios con mentoría, financiamiento y redes de apoyo.",
    objectives: [
      "Impulsar emprendimientos de base social y tecnológica en comunidades vulnerables",
      "Brindar formación en modelos de negocio, finanzas y gestión empresarial",
      "Facilitar el acceso a capital semilla y fondos de inversión social",
      "Crear ecosistemas de innovación con universidades, empresas y gobierno",
    ],
    programs: [
      { name: "Incubadora Revivir", desc: "Programa de incubación de emprendimientos sociales con mentoría especializada." },
      { name: "Fondo Semilla", desc: "Capital semilla y acompañamiento financiero para emprendimientos con impacto social medible." },
      { name: "Innovación Local", desc: "Hackathons y desafíos de innovación para resolver problemas comunitarios." },
    ],
    impact: "Más de 350 emprendimientos acompañados, generando más de 1,000 empleos directos e indirectos.",
  },
  "investigacion": {
    title: "Investigación e Innovación Social",
    color: "bg-purple-600",
    gradient: "from-purple-600 to-violet-700",
    icon: Microscope,
    description: "Generamos conocimiento riguroso y aplicado para comprender las problemáticas sociales y diseñar soluciones innovadoras basadas en evidencia. Articulamos la investigación académica con la práctica social para maximizar el impacto de nuestras intervenciones.",
    objectives: [
      "Producir investigaciones aplicadas sobre desarrollo humano y movilidad social",
      "Sistematizar experiencias y buenas prácticas de innovación social",
      "Crear alianzas con universidades y centros de investigación nacionales e internacionales",
      "Publicar estudios y reportes que informen políticas públicas",
    ],
    programs: [
      { name: "Observatorio Social Revivir", desc: "Plataforma de investigación y análisis de indicadores de desarrollo humano." },
      { name: "Laboratorio de Innovación Social", desc: "Espacio de experimentación y prototipado de soluciones a problemas comunitarios." },
      { name: "Publicaciones Académicas", desc: "Artículos, reportes y policy briefs basados en nuestras investigaciones." },
    ],
    impact: "15 investigaciones publicadas y 3 alianzas estratégicas con universidades para proyectos de investigación aplicada.",
  },
  "medio-ambiente": {
    title: "Medio Ambiente y Acción Climática",
    color: "bg-green-600",
    gradient: "from-green-600 to-emerald-700",
    icon: Leaf,
    description: "Promovemos la sostenibilidad ambiental y la acción climática a través de programas de conservación, educación ambiental y prácticas productivas sostenibles. Trabajamos con las comunidades para proteger los ecosistemas y construir resiliencia ante el cambio climático.",
    objectives: [
      "Desarrollar programas de reforestación y conservación de ecosistemas",
      "Promover prácticas agrícolas sostenibles y agroecología",
      "Implementar programas de educación ambiental en escuelas y comunidades",
      "Impulsar proyectos de energías renovables y gestión de residuos",
    ],
    programs: [
      { name: "Bolivia Verde", desc: "Programa de reforestación con especies nativas y conservación de bosques." },
      { name: "Escuelas Verdes", desc: "Educación ambiental práctica con huertos escolares y reciclaje creativo." },
      { name: "Producción Sostenible", desc: "Formación en agroecología y prácticas productivas amigables con el medio ambiente." },
    ],
    impact: "Más de 50,000 árboles plantados y 120 comunidades con programas de educación ambiental activos.",
  },
  "desarrollo-comunitario": {
    title: "Desarrollo Familiar y Comunitario",
    color: "bg-pink-500",
    gradient: "from-pink-500 to-rose-600",
    icon: Home,
    description: "Fortalecemos el tejido social a través del trabajo con familias y comunidades, promoviendo la cohesión social, la participación ciudadana y el desarrollo de capacidades locales. Creemos que las comunidades organizadas y empoderadas son la base de una sociedad más justa.",
    objectives: [
      "Fortalecer las capacidades organizativas y de liderazgo comunitario",
      "Promover espacios de diálogo, reconciliación y construcción de paz",
      "Implementar programas de fortalecimiento familiar y crianza positiva",
      "Desarrollar infraestructura comunitaria con participación activa de la comunidad",
    ],
    programs: [
      { name: "Familias Fuertes", desc: "Programa de fortalecimiento de vínculos familiares y crianza con valores." },
      { name: "Líderes Comunitarios", desc: "Formación de líderes locales en gestión comunitaria y participación ciudadana." },
      { name: "Comunidades Resilientes", desc: "Desarrollo de capacidades comunitarias para la gestión de riesgos y emergencias." },
    ],
    impact: "Más de 2,000 familias fortalecidas y 80 líderes comunitarios formados en gestión y participación.",
  },
  "inclusion-social": {
    title: "Inclusión y Protección Social",
    color: "bg-indigo-600",
    gradient: "from-indigo-600 to-blue-700",
    icon: ShieldCheck,
    description: "Trabajamos por la inclusión plena de las personas en situación de vulnerabilidad, promoviendo sus derechos, su participación activa en la sociedad y su acceso a oportunidades de desarrollo. Protegemos a los más vulnerables contra toda forma de discriminación y violencia.",
    objectives: [
      "Promover la inclusión de personas con discapacidad en todos los ámbitos de la vida",
      "Proteger los derechos de niños, niñas, adolescentes y mujeres en situación de riesgo",
      "Combatir la discriminación por razones de género, etnia, edad o condición social",
      "Implementar programas de protección social y acompañamiento integral",
    ],
    programs: [
      { name: "Inclusión Total", desc: "Programa integral de inclusión de personas con discapacidad en educación y empleo." },
      { name: "Protección Infantil", desc: "Prevención y atención de violencia contra niños, niñas y adolescentes." },
      { name: "Mujer Empoderada", desc: "Formación y acompañamiento a mujeres en situación de vulnerabilidad." },
    ],
    impact: "Más de 1,500 personas con discapacidad incluidas en programas educativos y laborales.",
  },
  "liderazgo-valores": {
    title: "Liderazgo, Valores y Desarrollo Espiritual",
    color: "bg-yellow-500",
    gradient: "from-yellow-500 to-amber-600",
    icon: Star,
    description: "Formamos líderes íntegros cuyo servicio está fundamentado en valores cristianos de amor, justicia, misericordia y esperanza. Promovemos el crecimiento espiritual como dimensión fundamental del desarrollo humano integral, inspirando a las personas a liderar con propósito y a construir comunidades más solidarias.",
    objectives: [
      "Formar líderes con principios éticos y valores cristianos para el servicio comunitario",
      "Promover el desarrollo espiritual como pilar del bienestar integral",
      "Crear redes de líderes comprometidos con la transformación social",
      "Impulsar el voluntariado y el servicio como expresión del liderazgo con propósito",
    ],
    programs: [
      { name: "Escuela de Líderes", desc: "Programa de formación de liderazgo basado en valores cristianos y servicio comunitario." },
      { name: "Red de Voluntarios", desc: "Plataforma de movilización de voluntarios para acciones de impacto social." },
      { name: "Retiros de Crecimiento", desc: "Espacios de reflexión, crecimiento espiritual y fortalecimiento personal." },
    ],
    impact: "Más de 500 líderes formados y una red activa de 300+ voluntarios comprometidos con el servicio social.",
  },
};

export default function PilarPage({ params }: { params: Promise<{ pilar: string }> }) {
  const resolvedParams = use(params);
  const pilarId = resolvedParams.pilar;
  const pilar = pillarData[pilarId];

  if (!pilar) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Pilar no encontrado</h1>
          <Link href="/#que-hacemos" className="text-brand-orange hover:underline font-medium">
            ← Volver a los pilares
          </Link>
        </div>
      </main>
    );
  }

  const IconComponent = pilar.icon;

  return (
    <main className="min-h-screen relative overflow-hidden">
      <AnimatedBackground />

      {/* Hero Banner */}
      <section className={`w-full min-h-[50vh] flex items-center justify-center pt-28 pb-16 relative overflow-hidden bg-gradient-to-br ${pilar.gradient}`}>
        {/* Animated shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [-15, 15, -15], rotate: [0, 3, -3, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-16 left-[10%] w-40 h-40 rounded-full bg-white/5 blur-2xl"
          />
          <motion.div
            animate={{ y: [20, -20, 20] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-[15%] w-56 h-56 rounded-full bg-white/5 blur-3xl"
          />
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-8 shadow-lg">
              <IconComponent className="w-10 h-10 text-white" strokeWidth={1.5} />
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tighter leading-none mb-4">
              {pilar.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 md:py-28 relative z-10">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <Link
            href="/#que-hacemos"
            className="inline-flex items-center gap-3 text-gray-400 hover:text-brand-orange mb-16 font-bold text-sm tracking-widest uppercase transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Volver a Pilares
          </Link>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-2xl md:text-3xl text-gray-800 font-normal leading-snug mb-12">
              {pilar.description}
            </p>
          </motion.div>

          {/* Objectives */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Objetivos Principales</h2>
            <div className="space-y-4">
              {pilar.objectives.map((obj, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="flex items-start gap-4 bg-white/70 backdrop-blur-sm rounded-xl p-5 border border-gray-100 shadow-sm"
                >
                  <CheckCircle2 className="w-6 h-6 text-brand-orange flex-shrink-0 mt-0.5" />
                  <p className="text-gray-600 leading-relaxed">{obj}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Programs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Nuestros Programas</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {pilar.programs.map((prog, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${pilar.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <span className="text-white font-bold text-sm">{idx + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{prog.name}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{prog.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Impact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`bg-gradient-to-br ${pilar.gradient} rounded-2xl p-8 md:p-12 text-white`}
          >
            <h2 className="text-2xl font-bold mb-4">Nuestro Impacto</h2>
            <p className="text-lg text-white/90 leading-relaxed font-light">{pilar.impact}</p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
