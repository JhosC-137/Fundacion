"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, PlayCircle } from "lucide-react";
import { teamMembers } from "@/data/team";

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

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.12 + 0.04,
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
      style={{ background: "linear-gradient(135deg, #fafafa 0%, #fff5ed 30%, #fef3e8 60%, #fafafa 100%)" }}
    />
  );
}

function getYoutubeId(url: string | null) {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

function TeamMemberCard({ member, onSelect }: { member: any, onSelect: (video: string) => void }) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => { });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <div
      className="group relative rounded-[2rem] overflow-hidden bg-white shadow-sm border border-gray-100 cursor-pointer transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(member.video)}
    >
      <div className="relative aspect-square sm:aspect-[4/5] w-full overflow-hidden bg-gray-100 shrink-0">
        {/* Imagen estática (visible por defecto o si el video falla) */}
        <Image
          src={member.image}
          alt={member.name}
          fill
          className={`object-cover transition-opacity duration-700 ${isHovered ? 'opacity-0' : 'opacity-100'}`}
        />

        {/* Video silencioso en hover */}
        {getYoutubeId(member.video) ? (
          isHovered ? (
            <iframe
              src={`https://www.youtube.com/embed/${getYoutubeId(member.video)}?autoplay=1&mute=1&controls=0&loop=1&playlist=${getYoutubeId(member.video)}&playsinline=1`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 pointer-events-none scale-150 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
              allow="autoplay; encrypted-media"
            />
          ) : null
        ) : (
          <video
            ref={videoRef}
            src={member.video}
            muted
            loop
            playsInline
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          />
        )}

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
          <PlayCircle className="w-14 h-14 text-white/90 drop-shadow-md" />
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-gray-900 mb-1 group-hover:text-brand-orange transition-colors duration-300">{member.name}</h3>
        <p className="text-brand-orange font-bold tracking-wide text-sm mb-4 uppercase">{member.role}</p>
        <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow font-light">
          {member.bio}
        </p>

        <div className="flex items-center gap-2 text-brand-orange font-bold text-sm tracking-widest uppercase mt-auto">
          <PlayCircle className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
          <span>Ver presentación</span>
        </div>
      </div>
    </div>
  );
}

export default function NuestroEquipo() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  return (
    <main className="min-h-screen relative overflow-hidden pt-32 pb-24">
      <AnimatedBackground />
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
              Nuestro Equipo
            </h1>
            <p className="text-xl text-gray-500 font-light max-w-2xl mx-auto">
              Conoce a las personas que hacen posible nuestra misión. Apasionados, comprometidos y dedicados a transformar vidas.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <TeamMemberCard member={member} onSelect={setSelectedVideo} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal de Video Pantalla Completa */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md"
          >
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-8 right-8 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-[101]"
            >
              <X className="w-8 h-8" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video mx-4 rounded-3xl overflow-hidden shadow-2xl bg-black"
            >
              {getYoutubeId(selectedVideo) ? (
                <iframe
                  src={`https://www.youtube.com/embed/${getYoutubeId(selectedVideo)}?autoplay=1`}
                  className="w-full h-full border-0 outline-none"
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                />
              ) : (
                <video
                  src={selectedVideo}
                  controls
                  autoPlay
                  className="w-full h-full object-contain outline-none"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
