"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { QrCode, Building, CreditCard, Copy, CheckCircle2, Heart } from "lucide-react";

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

    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.1 + 0.05,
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

export default function DonacionesPage() {
  const [copied1, setCopied1] = useState(false);
  const [copied2, setCopied2] = useState(false);

  const handleCopy = (text: string, setter: (val: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setter(true);
    setTimeout(() => setter(false), 2000);
  };

  return (
    <main className="min-h-screen relative overflow-hidden pt-32 pb-24">
      <AnimatedBackground />
      
      {/* Hero Section */}
      <section className="relative z-10 px-6 md:px-12 mb-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center justify-center p-4 bg-orange-100 rounded-full mb-6 text-brand-orange"
          >
            <Heart className="w-8 h-8 fill-brand-orange animate-pulse" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6"
          >
            Tu donación <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-red-500">transforma</span> vidas
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl font-light text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Con tu apoyo, podemos seguir impulsando el desarrollo humano integral, la educación y la salud en las comunidades que más lo necesitan.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          
          {/* QR Code Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 border border-orange-100/50 flex flex-col items-center justify-center text-center shadow-2xl hover:shadow-[0_20px_50px_rgba(234,88,12,0.1)] transition-all duration-500 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-orange-200 to-transparent rounded-full blur-3xl opacity-30 -mr-32 -mt-32 pointer-events-none" />
            
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="w-20 h-20 bg-gradient-to-br from-brand-orange to-red-500 rounded-3xl shadow-lg flex items-center justify-center mb-8 relative z-10"
            >
              <QrCode className="w-10 h-10 text-white" />
            </motion.div>
            
            <h3 className="text-3xl font-bold text-gray-900 mb-4 relative z-10">Donación Rápida con QR</h3>
            <p className="text-gray-600 font-light mb-10 text-lg relative z-10">
              Abre la aplicación de tu banco, escanea el código y realiza un aporte inmediato de forma segura y sin comisiones.
            </p>
            
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-white p-6 rounded-3xl shadow-lg border border-orange-100 relative z-10"
            >
              {/* Fake QR */}
              <div className="w-56 h-56 bg-gray-50 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-200 relative overflow-hidden group-hover:border-orange-300 transition-colors duration-500">
                <QrCode className="w-24 h-24 text-gray-300 group-hover:text-brand-orange transition-colors duration-500" />
                
                {/* Scanner animation line */}
                <motion.div 
                  animate={{ y: [-112, 112] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-orange to-transparent opacity-50"
                />
              </div>
            </motion.div>
            <p className="mt-8 text-sm text-gray-500 font-bold tracking-[0.2em] uppercase relative z-10 bg-orange-50 px-4 py-2 rounded-full">
              A nombre de: Fundación Revivir
            </p>
          </motion.div>

          {/* Bank Transfers Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 border border-gray-100 shadow-2xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all duration-500 flex flex-col relative overflow-hidden"
          >
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-gray-200 to-transparent rounded-full blur-3xl opacity-30 -ml-32 -mb-32 pointer-events-none" />

            <div className="w-20 h-20 bg-gray-900 rounded-3xl flex items-center justify-center mb-8 relative z-10 shadow-lg">
              <Building className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4 relative z-10">Transferencias Bancarias</h3>
            <p className="text-gray-600 font-light mb-10 text-lg relative z-10">
              Realiza tu aporte desde cualquier parte del mundo a través de nuestras cuentas bancarias oficiales.
            </p>

            <div className="space-y-6 flex-grow relative z-10">
              {/* Cuenta 1 */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm group hover:border-brand-orange transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">Banco Mercantil Santa Cruz</h4>
                    <p className="text-sm text-gray-500">Cuenta Corriente - Bolivianos (BOB)</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center group-hover:bg-brand-orange transition-colors">
                    <CreditCard className="w-5 h-5 text-brand-orange group-hover:text-white transition-colors" />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 bg-gray-50 p-3 rounded-xl border border-gray-200">
                  <code className="text-xl font-mono text-gray-800 font-semibold tracking-wider">
                    4010-1234-5678
                  </code>
                  <button 
                    onClick={() => handleCopy("4010-1234-5678", setCopied1)}
                    className="p-2 text-gray-500 hover:text-brand-orange hover:bg-orange-100 rounded-lg transition-colors flex items-center gap-2" 
                    title="Copiar número de cuenta"
                  >
                    {copied1 ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </motion.div>

              {/* Cuenta 2 */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm group hover:border-brand-orange transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">Banco Nacional de Bolivia (BNB)</h4>
                    <p className="text-sm text-gray-500">Caja de Ahorros - Dólares (USD)</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center group-hover:bg-brand-orange transition-colors">
                    <CreditCard className="w-5 h-5 text-brand-orange group-hover:text-white transition-colors" />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 bg-gray-50 p-3 rounded-xl border border-gray-200">
                  <code className="text-xl font-mono text-gray-800 font-semibold tracking-wider">
                    2000-8765-4321
                  </code>
                  <button 
                    onClick={() => handleCopy("2000-8765-4321", setCopied2)}
                    className="p-2 text-gray-500 hover:text-brand-orange hover:bg-orange-100 rounded-lg transition-colors flex items-center gap-2" 
                    title="Copiar número de cuenta"
                  >
                    {copied2 ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </motion.div>
            </div>

            <div className="mt-10 p-6 bg-gray-900 rounded-2xl text-white relative z-10">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 font-medium">NIT</span>
                <span className="font-bold text-lg tracking-wider">1234567890</span>
              </div>
              <div className="w-full h-px bg-gray-800 my-4" />
              <div className="flex justify-between items-center">
                <span className="text-gray-400 font-medium">Titular</span>
                <span className="font-bold text-lg">Fundación Revivir</span>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Transparency note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-gray-400 font-light max-w-2xl mx-auto">
            Todas las donaciones son deducibles de impuestos según la ley nacional vigente. Para solicitar tu recibo oficial, envíanos el comprobante de transferencia a <a href="mailto:donaciones@fundacionrevivir.org" className="text-brand-orange hover:underline font-medium">donaciones@fundacionrevivir.org</a>.
          </p>
        </motion.div>
      </section>
    </main>
  );
}
