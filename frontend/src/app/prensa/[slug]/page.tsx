"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Tag, Maximize2, Play } from "lucide-react";
import { newsArticles } from "@/data/news";
import { useRef } from "react";

function getYoutubeId(url: string | undefined | null) {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

export default function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const article = newsArticles.find(a => a.slug === resolvedParams.slug);
  const videoRef = useRef<HTMLVideoElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  if (!article) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Noticia no encontrada</h1>
          <Link href="/prensa" className="text-brand-orange hover:underline font-medium">
            ← Volver a la Sala de Prensa
          </Link>
        </div>
      </main>
    );
  }

  const toggleFullScreen = () => {
    const el = videoRef.current || iframeRef.current;
    if (el) {
      if (el.requestFullscreen) {
        el.requestFullscreen();
      } else if ((el as any).webkitRequestFullscreen) {
        (el as any).webkitRequestFullscreen();
      } else if ((el as any).msRequestFullscreen) {
        (el as any).msRequestFullscreen();
      }
    }
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Media Section */}
      <section className="relative w-full h-[60vh] md:h-[70vh] bg-gray-900 overflow-hidden flex items-end">
        {article.video ? (
          <>
            {getYoutubeId(article.video) ? (
              <iframe
                ref={iframeRef}
                src={`https://www.youtube.com/embed/${getYoutubeId(article.video)}?autoplay=1&mute=1&loop=1&playlist=${getYoutubeId(article.video)}&controls=1`}
                className="absolute inset-0 w-full h-full border-0 opacity-80"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
              />
            ) : (
              <video
                ref={videoRef}
                src={article.video}
                autoPlay
                muted
                loop
                playsInline
                controls
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />
            )}
            {/* Overlay for text legibility at the bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent pointer-events-none" />
            
            {/* Fullscreen Button */}
            <button 
              onClick={toggleFullScreen}
              className="absolute top-28 right-6 z-20 bg-black/50 hover:bg-black/70 backdrop-blur-md p-3 rounded-full text-white transition-all hover:scale-105"
              title="Pantalla Completa"
            >
              <Maximize2 className="w-6 h-6" />
            </button>
          </>
        ) : (
          <>
            <Image
              src={article.image || "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=1600"}
              alt={article.title}
              fill
              className="object-cover opacity-70"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent pointer-events-none" />
          </>
        )}

        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 md:px-12 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="px-4 py-1.5 bg-brand-orange text-white rounded-full text-xs font-bold tracking-widest uppercase shadow-sm">
                {article.category}
              </span>
              <span className="flex items-center gap-2 text-white/90 text-sm font-medium">
                <Calendar className="w-4 h-4" />
                {article.date}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
              {article.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 md:py-28 relative z-10">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <Link
            href="/prensa"
            className="inline-flex items-center gap-3 text-gray-400 hover:text-brand-orange mb-12 font-bold text-sm tracking-widest uppercase transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Volver a Noticias
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="prose prose-lg md:prose-xl prose-orange max-w-none"
          >
            <p className="text-2xl md:text-3xl text-gray-800 font-light leading-snug mb-10 border-l-4 border-brand-orange pl-6">
              {article.excerpt}
            </p>
            
            <div className="text-gray-600 leading-relaxed font-light whitespace-pre-wrap">
              {article.content}
            </div>

            {/* Tags / Share (Demo) */}
            <div className="mt-16 pt-8 border-t border-gray-100 flex flex-wrap items-center gap-4">
              <Tag className="w-5 h-5 text-gray-400" />
              <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">
                {article.category.toLowerCase()}
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">
                fundación
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">
                impacto social
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
