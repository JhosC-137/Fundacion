"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Leaf, Lightbulb, Microscope, Briefcase, HeartPulse, ShieldCheck, Star, HomeIcon, Newspaper, Calendar, ArrowUpRight } from "lucide-react";
import ParticleLogo from "@/components/ParticleLogo";

const pillars = [
  { id: "educacion-integral", title: "Educación Integral", icon: BookOpen, color: "text-red-500", bgHover: "hover:bg-red-50/50 hover:border-red-100", desc: "Formación holística que integra conocimiento académico, valores y habilidades para la vida." },
  { id: "salud-bienestar", title: "Salud y Bienestar Integral", icon: HeartPulse, color: "text-teal-500", bgHover: "hover:bg-teal-50/50 hover:border-teal-100", desc: "Promoviendo la salud física, mental y emocional en comunidades vulnerables." },
  { id: "empleabilidad", title: "Empleabilidad y Desarrollo Económico", icon: Briefcase, color: "text-blue-500", bgHover: "hover:bg-blue-50/50 hover:border-blue-100", desc: "Conectando talento con oportunidades reales de crecimiento profesional y económico." },
  { id: "emprendimiento", title: "Emprendimiento e Innovación", icon: Lightbulb, color: "text-orange-500", bgHover: "hover:bg-orange-50/50 hover:border-orange-100", desc: "Impulsando ideas creativas que generan valor y desarrollo local sostenible." },
  { id: "investigacion", title: "Investigación e Innovación Social", icon: Microscope, color: "text-purple-600", bgHover: "hover:bg-purple-50/50 hover:border-purple-100", desc: "Generando conocimiento aplicado para resolver problemas sociales complejos." },
  { id: "medio-ambiente", title: "Medio Ambiente y Acción Climática", icon: Leaf, color: "text-green-600", bgHover: "hover:bg-green-50/50 hover:border-green-100", desc: "Protegiendo la biodiversidad y promoviendo la sostenibilidad ambiental." },
  { id: "desarrollo-comunitario", title: "Desarrollo Familiar y Comunitario", icon: HomeIcon, color: "text-pink-500", bgHover: "hover:bg-pink-50/50 hover:border-pink-100", desc: "Fortaleciendo familias y comunidades como base del desarrollo integral." },
  { id: "inclusion-social", title: "Inclusión y Protección Social", icon: ShieldCheck, color: "text-indigo-600", bgHover: "hover:bg-indigo-50/50 hover:border-indigo-100", desc: "Garantizando derechos y oportunidades para las poblaciones más vulnerables." },
  { id: "liderazgo-valores", title: "Liderazgo, Valores y Desarrollo Espiritual", icon: Star, color: "text-yellow-500", bgHover: "hover:bg-yellow-50/50 hover:border-yellow-100", desc: "Formando líderes éticos con principios cristianos para transformar la sociedad." },
];

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [introFinished, setIntroFinished] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIntroFinished(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <main className="min-h-screen bg-transparent text-gray-900 selection:bg-brand-orange selection:text-white relative">
      {/* Global Interactive Particle Background */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[#fafafa]">
        <ParticleLogo />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introFinished ? 1 : 0 }}
        transition={{ duration: 1 }}
        className="relative z-10"
      >
        {/* 1. Hero Section (Único lugar donde va el video) */}
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden z-10 bg-black">
          {/* YouTube Video Background */}
          <div className="absolute inset-0 w-full h-full pointer-events-none opacity-40 mix-blend-screen overflow-hidden bg-black">
            <iframe
              src="https://www.youtube.com/embed/HANyliQ4g3Q?autoplay=1&mute=1&loop=1&playlist=HANyliQ4g3Q&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&cc_load_policy=0&iv_load_policy=3&disablekb=1&fs=0"
              title="YouTube video background"
              className="pointer-events-none absolute top-1/2 left-1/2 min-w-[177.77vh] min-h-[100vh] w-[100vw] h-[56.25vw] -translate-x-1/2 -translate-y-1/2"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 tracking-tighter leading-none mb-6">
                FUNDACIÓN REVIVIR
              </h1>
              <p className="mt-8 text-xl md:text-2xl font-light text-gray-300 tracking-wide max-w-3xl mx-auto leading-relaxed">
                Transformando vidas a través de la innovación social, la sostenibilidad y la educación integral.
              </p>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/50"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-medium">Descubre</span>
            <div className="w-px h-16 bg-gradient-to-b from-white/40 to-transparent" />
          </motion.div>
        </section>

        {/* 2. Sobre Nosotros */}
        <section id="quienes-somos" className="py-32 md:py-48 relative z-10">
          <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-12 tracking-tight">
                Nuestra Misión
              </h2>
              <div className="prose prose-xl text-gray-500 leading-relaxed font-light max-w-none mx-auto">
                <p className="mb-10 text-2xl text-gray-800 font-normal leading-snug">
                  En Fundación Revive trabajamos incansablemente para crear oportunidades sostenibles
                  y equitativas, impulsando la innovación social como motor de cambio en Bolivia.
                </p>
                <p>
                  Nuestra visión es establecer un ecosistema de colaboración donde la educación,
                  la protección del medio ambiente y el acceso a la salud converjan para erradicar
                  la desigualdad, emulando los objetivos de desarrollo sostenible a escala local.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3. Los 9 Pilares - Templo Griego */}
        <section id="que-hacemos" className="py-32 md:py-48 relative z-10 border-t border-gray-100/50">
          <div className="max-w-7xl mx-auto px-6 md:px-12 overflow-visible">
            <div className="mb-16 flex flex-col items-center text-center gap-4">
              <div className="max-w-3xl">
                <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">Nuestros Pilares</h2>
                <p className="text-xl text-gray-500 font-light leading-relaxed">
                  Las bases sólidas que sostienen nuestra misión y generan un impacto profundo en la sociedad.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center w-full max-w-5xl mx-auto px-2">
              {/* Techo (Frontón) */}
              <div
                className="relative w-[90%] md:w-[95%] h-28 md:h-44 bg-gray-900 text-white flex flex-col items-center justify-end pb-3 md:pb-6 shadow-xl z-20"
                style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }}
              >
                <div className="flex flex-col items-center justify-center transform translate-y-3 md:translate-y-5">
                  <Image src="/assets/logo.png" alt="Logo" width={60} height={60} className="object-contain brightness-0 invert opacity-90 mb-1 w-8 h-8 md:w-16 md:h-16" />
                  <h3 className="font-extrabold tracking-[0.2em] md:tracking-[0.3em] uppercase text-[8px] md:text-xl whitespace-nowrap">Fundación Revivir</h3>
                </div>
              </div>

              {/* Entablamento */}
              <div className="w-[92%] md:w-[97%] h-6 md:h-10 bg-gray-800 border-b-4 border-gray-900 z-10 shadow-md" />

              {/* Contenedor de las Columnas */}
              <div className="w-[85%] md:w-[92%] flex justify-between items-stretch h-[250px] md:h-[450px] relative -mt-1 z-0 px-2 md:px-4">
                {pillars.map((pillar) => (
                  <Link href={`/pilares/${pillar.id}`} key={pillar.id} className="group relative w-[8%] h-full flex flex-col items-center cursor-pointer">
                    {/* Capitel */}
                    <div className="w-[140%] h-4 md:h-6 bg-gray-700 rounded-sm mb-1 z-10 group-hover:bg-brand-orange transition-colors shadow-md group-hover:shadow-[0_0_15px_#f97316]" />

                    {/* Fuste de la columna */}
                    <div className="w-full h-full bg-gradient-to-r from-gray-300 via-gray-100 to-gray-300 border-x border-gray-400 flex flex-col items-center justify-center relative transition-all group-hover:shadow-[inset_0_-40px_40px_rgba(234,88,12,0.4),0_0_20px_#f97316,0_0_40px_#ea580c,0_0_60px_#dc2626] group-hover:border-orange-500 overflow-hidden">
                      {/* Estrías (Líneas verticales) */}
                      <div className="absolute inset-0 flex justify-evenly opacity-20 pointer-events-none">
                        <div className="w-px h-full bg-gray-700" />
                        <div className="w-px h-full bg-gray-700" />
                      </div>

                      {/* Icono del pilar en el centro */}
                      <div className={`relative z-20 w-8 h-8 md:w-14 md:h-14 rounded-full bg-white shadow-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-125 ${pillar.color}`}>
                        <pillar.icon className="w-4 h-4 md:w-7 md:h-7" strokeWidth={1.5} />
                      </div>

                      {/* Explicación en Hover */}
                      <div className="absolute bottom-1/2 translate-y-1/2 left-full ml-4 w-48 md:w-56 bg-gray-900 text-white p-4 rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 pointer-events-none shadow-2xl transform scale-95 group-hover:scale-100 origin-left">
                        <h4 className="font-bold mb-2 text-brand-orange text-sm md:text-base">{pillar.title}</h4>
                        <p className="font-light text-gray-300 text-xs md:text-sm leading-relaxed">{pillar.desc}</p>
                        <div className="absolute top-1/2 -left-2 -translate-y-1/2 border-4 border-transparent border-r-gray-900" />
                      </div>
                    </div>

                    {/* Basa */}
                    <div className="w-[140%] h-4 md:h-8 bg-gray-700 rounded-sm mt-1 z-10 group-hover:bg-brand-orange transition-colors shadow-md group-hover:shadow-[0_0_15px_#f97316]" />
                  </Link>
                ))}
              </div>

              {/* Escalones (Estilóbato) */}
              <div className="w-full flex flex-col items-center mt-1 z-10">
                <div className="w-[90%] md:w-[96%] h-5 md:h-8 bg-gray-400 shadow-md border-b border-gray-500" />
                <div className="w-[95%] md:w-[98%] h-5 md:h-8 bg-gray-500 shadow-md border-b border-gray-600" />
                <div className="w-full h-6 md:h-10 bg-gray-600 shadow-xl" />
              </div>
            </div>
          </div>
        </section>
      </motion.div>
    </main>
  );
}
