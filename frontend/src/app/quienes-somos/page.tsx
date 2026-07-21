"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Target, Heart, Users, Globe2, Eye, Rocket, Shield, Sparkles, HandHeart, BookOpen, Lightbulb, Scale } from "lucide-react";

/* ─── Animated Background Particles ─── */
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

    // Create particles
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.15 + 0.05,
        hue: Math.random() > 0.5 ? 24 : 30, // orange hues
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

      // Draw connections
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `hsla(24, 80%, 55%, ${0.03 * (1 - dist / 150)})`;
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

/* ─── Values Data ─── */
const valores = [
  {
    icon: Heart,
    title: "Amor al Prójimo",
    desc: "Servimos con compasión genuina, buscando el bienestar integral de cada persona sin discriminación.",
    gradient: "from-rose-500 to-pink-600",
    glow: "hover:shadow-rose-500/20",
  },
  {
    icon: Shield,
    title: "Integridad",
    desc: "Actuamos con transparencia, honestidad y coherencia en cada decisión y acción que emprendemos.",
    gradient: "from-blue-500 to-indigo-600",
    glow: "hover:shadow-blue-500/20",
  },
  {
    icon: HandHeart,
    title: "Solidaridad",
    desc: "Nos comprometemos activamente con las necesidades de los más vulnerables, construyendo redes de apoyo mutuo.",
    gradient: "from-amber-500 to-orange-600",
    glow: "hover:shadow-amber-500/20",
  },
  {
    icon: Sparkles,
    title: "Esperanza",
    desc: "Creemos en el poder transformador de cada persona y en un futuro donde todos tengan oportunidades dignas.",
    gradient: "from-emerald-500 to-teal-600",
    glow: "hover:shadow-emerald-500/20",
  },
  {
    icon: Scale,
    title: "Justicia",
    desc: "Promovemos la equidad y la igualdad de oportunidades como pilares fundamentales de nuestra acción social.",
    gradient: "from-purple-500 to-violet-600",
    glow: "hover:shadow-purple-500/20",
  },
  {
    icon: Lightbulb,
    title: "Innovación",
    desc: "Buscamos soluciones creativas y sostenibles que generen un impacto real y duradero en las comunidades.",
    gradient: "from-cyan-500 to-blue-600",
    glow: "hover:shadow-cyan-500/20",
  },
  {
    icon: Users,
    title: "Cooperación",
    desc: "Fomentamos alianzas estratégicas y el trabajo colaborativo para amplificar nuestro impacto social.",
    gradient: "from-pink-500 to-rose-600",
    glow: "hover:shadow-pink-500/20",
  },
  {
    icon: BookOpen,
    title: "Liderazgo con Valores",
    desc: "Formamos líderes éticos que inspiran cambio positivo desde los principios cristianos de servicio y humildad.",
    gradient: "from-yellow-500 to-amber-600",
    glow: "hover:shadow-yellow-500/20",
  },
];

export default function QuienesSomos() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-orange via-brand-orange to-orange-700" />
        {/* Animated floating shapes in hero */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [-20, 20, -20], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-[10%] w-32 h-32 rounded-full bg-white/5 blur-2xl"
          />
          <motion.div
            animate={{ y: [20, -20, 20], rotate: [0, -5, 5, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-32 right-[15%] w-48 h-48 rounded-full bg-white/5 blur-3xl"
          />
          <motion.div
            animate={{ y: [10, -30, 10] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 left-[40%] w-24 h-24 rounded-full bg-white/5 blur-xl"
          />
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
              ¿Quiénes Somos?
            </h1>
            <p className="text-xl md:text-2xl font-light text-orange-100 leading-relaxed">
              Descubre nuestra identidad, nuestra convicción y el ecosistema de programas que impulsan nuestra misión.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="prose prose-lg md:prose-xl prose-orange max-w-none text-gray-600 font-light leading-relaxed"
          >
            <p className="text-2xl md:text-3xl font-medium text-gray-900 leading-snug mb-12">
              <strong className="font-extrabold text-brand-orange">Fundación Revivir</strong> es una organización sin fines de lucro comprometida con el desarrollo humano integral, la movilidad social y la construcción de comunidades más justas, inclusivas y sostenibles.
            </p>

            <div className="grid md:grid-cols-2 gap-12 my-16">
              <div className="bg-white/70 backdrop-blur-sm rounded-[2rem] p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-brand-orange" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Nuestra Convicción</h3>
                <p className="text-base text-gray-600 m-0">
                  Nacimos con la convicción de que cada persona posee un potencial extraordinario para transformar su vida y la de su entorno cuando cuenta con oportunidades, acompañamiento y herramientas adecuadas. Por ello, diseñamos e impulsamos soluciones integrales que fortalecen las capacidades de las personas, las familias y las comunidades, promoviendo su bienestar, autonomía y desarrollo sostenible.
                </p>
              </div>

              <div className="bg-orange-50/50 backdrop-blur-sm rounded-[2rem] p-8 border border-orange-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6">
                  <Globe2 className="w-6 h-6 text-brand-orange" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Nuestro Ecosistema</h3>
                <p className="text-base text-gray-600 m-0">
                  Nuestro trabajo se desarrolla mediante un ecosistema de programas que articulan educación, salud, empleabilidad, emprendimiento, investigación, sostenibilidad ambiental, fortalecimiento comunitario, inclusión social y formación en valores y liderazgo. Cada una de estas áreas responde a una visión integral del ser humano y busca generar cambios profundos y duraderos.
                </p>
              </div>
            </div>



            <div className="mt-16 text-center max-w-3xl mx-auto">
              <Users className="w-12 h-12 text-gray-300 mx-auto mb-6" />
              <p className="text-lg">
                En Fundación Revivir creemos que el desarrollo sostenible solo es posible cuando el conocimiento, los valores, las oportunidades y la participación comunitaria trabajan de manera conjunta. 
              </p>
              <p className="text-lg">
                Por ello, promovemos alianzas estratégicas con instituciones públicas, empresas, universidades, organizaciones de la sociedad civil y organismos de cooperación nacional e internacional para ampliar nuestro impacto y contribuir al cumplimiento de los <strong>Objetivos de Desarrollo Sostenible (ODS)</strong>.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* Misión y Visión - Overlapping Circles Design              */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section className="py-24 md:py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-orange/10 text-brand-orange text-sm font-semibold tracking-widest uppercase mb-4">
              Propósito
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Misión & Visión
            </h2>
          </motion.div>

          {/* Overlapping Circles */}
          <div className="relative flex flex-col md:flex-row items-center justify-center gap-0 md:gap-0 min-h-[500px] md:min-h-[600px]">
            {/* Visión Circle (Left) */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10 w-[340px] h-[340px] sm:w-[380px] sm:h-[380px] md:w-[450px] md:h-[450px] lg:w-[520px] lg:h-[520px] rounded-full flex items-center justify-center md:mr-[-60px] lg:mr-[-80px] group"
            >
              {/* Circle background with gradient overlay */}
              <div className="absolute inset-0 rounded-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 opacity-90" />
                {/* Animated glow effect */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 bg-gradient-to-t from-brand-orange/20 to-transparent"
                />
                {/* Subtle pattern overlay */}
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                  backgroundSize: '24px 24px',
                }} />
              </div>

              {/* Content */}
              <div className="relative z-10 text-center px-10 sm:px-12 md:px-14 lg:px-16 max-w-[85%]">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  <div className="flex items-center justify-center mb-4">
                    <Eye className="w-8 h-8 text-brand-orange mr-2" />
                    <h3 className="text-2xl md:text-3xl font-extrabold text-brand-orange tracking-tight">
                      Nuestra Visión
                    </h3>
                  </div>
                  <p className="text-white/90 text-sm md:text-base leading-relaxed font-light">
                    <em className="text-orange-300 font-medium not-italic">Ser la fundación líder en Bolivia y un referente en América Latina</em> en desarrollo humano integral, movilidad social e innovación social, reconocida por transformar vidas y fortalecer comunidades mediante soluciones sostenibles que integran educación, salud, investigación, empleabilidad, emprendimiento, sostenibilidad ambiental, inclusión y liderazgo fundamentado en valores cristianos.
                  </p>
                </motion.div>
              </div>

              {/* Rotating border ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-3px] rounded-full border-2 border-dashed border-gray-500/30 pointer-events-none"
              />
            </motion.div>

            {/* Center Overlap Glow */}
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute z-20 w-20 h-20 md:w-28 md:h-28 rounded-full bg-brand-orange/30 blur-2xl pointer-events-none hidden md:block"
              style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
            />

            {/* Misión Circle (Right) */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative z-10 w-[340px] h-[340px] sm:w-[380px] sm:h-[380px] md:w-[450px] md:h-[450px] lg:w-[520px] lg:h-[520px] rounded-full flex items-center justify-center md:ml-[-60px] lg:ml-[-80px] -mt-12 md:mt-0 group"
            >
              {/* Circle background with gradient overlay */}
              <div className="absolute inset-0 rounded-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-orange via-orange-600 to-red-700 opacity-90" />
                {/* Animated glow effect */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent"
                />
                {/* Subtle pattern overlay */}
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                  backgroundSize: '24px 24px',
                }} />
              </div>

              {/* Content */}
              <div className="relative z-10 text-center px-10 sm:px-12 md:px-14 lg:px-16 max-w-[85%]">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  <div className="flex items-center justify-center mb-4">
                    <Rocket className="w-8 h-8 text-white mr-2" />
                    <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                      Nuestra Misión
                    </h3>
                  </div>
                  <p className="text-white/90 text-sm md:text-base leading-relaxed font-light">
                    Potenciar las oportunidades de aprendizaje, desarrollo humano integral y movilidad social mediante programas de educación, salud, empleabilidad, emprendimiento, investigación, sostenibilidad ambiental, fortalecimiento comunitario e inclusión social, articulados con procesos innovadores, acompañamiento integral y redes de colaboración.
                  </p>
                </motion.div>
              </div>

              {/* Rotating border ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-3px] rounded-full border-2 border-dashed border-orange-300/30 pointer-events-none"
              />
            </motion.div>
          </div>

          {/* Aspiration Text Below Circles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="max-w-3xl mx-auto text-center mt-16 md:mt-20"
          >
            <div className="bg-white/60 backdrop-blur-md rounded-2xl p-8 border border-gray-100 shadow-sm">
              <p className="text-gray-600 text-lg leading-relaxed font-light">
                Trabajamos para que el origen geográfico, económico o social de una persona deje de ser un factor determinante en sus posibilidades de crecimiento, promoviendo el desarrollo de capacidades, el <strong className="text-gray-900 font-semibold">liderazgo basado en valores</strong> y la construcción de comunidades más justas, solidarias y sostenibles.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* Nuestros Valores                                          */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section className="py-24 md:py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-orange/10 text-brand-orange text-sm font-semibold tracking-widest uppercase mb-4">
              Lo que nos define
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
              Nuestros Valores
            </h2>
            <p className="text-xl text-gray-500 font-light max-w-2xl mx-auto leading-relaxed">
              Los principios que guían cada acción, decisión y compromiso de nuestra fundación.
            </p>
          </motion.div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {valores.map((valor, idx) => (
              <motion.div
                key={valor.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`group relative bg-white/70 backdrop-blur-sm rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-xl ${valor.glow} transition-all duration-500 hover:-translate-y-1 overflow-hidden`}
              >
                {/* Gradient accent on hover */}
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${valor.gradient} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${valor.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <valor.icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                </div>

                {/* Text */}
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-brand-orange transition-colors duration-300">
                  {valor.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed font-light">
                  {valor.desc}
                </p>

                {/* Subtle corner decoration */}
                <div className={`absolute -bottom-4 -right-4 w-20 h-20 rounded-full bg-gradient-to-br ${valor.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 blur-xl`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
