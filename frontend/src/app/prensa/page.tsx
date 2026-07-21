"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowUpRight, Newspaper, PlayCircle } from "lucide-react";
import { newsArticles, NewsArticle } from "@/data/news";

function getYoutubeId(url: string | undefined | null) {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}


function NewsCard({ article, idx }: { article: NewsArticle; idx: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (article.video && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (article.video && videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: idx * 0.1 }}
      className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link href={`/prensa/${article.slug}`} className="flex flex-col h-full">
        <div className="relative h-64 w-full overflow-hidden bg-gray-200">
          {article.video ? (
            <>
              {/* Show image as fallback/poster if we want, but here we just use video tag. For better UX, we can use a placeholder image if it exists, or just the video. */}
              {article.image && (
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className={`object-cover transition-opacity duration-700 ${isHovered ? 'opacity-0' : 'opacity-100'}`}
                />
              )}
              {getYoutubeId(article.video) ? (
                (isHovered || !article.image) ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${getYoutubeId(article.video)}?autoplay=1&mute=1&controls=0&loop=1&playlist=${getYoutubeId(article.video)}&playsinline=1`}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 pointer-events-none scale-150 ${!article.image ? 'opacity-100' : isHovered ? 'opacity-100' : 'opacity-0'} group-hover:scale-[1.6]`}
                    allow="autoplay; encrypted-media"
                  />
                ) : null
              ) : (
                <video
                  ref={videoRef}
                  src={article.video}
                  muted
                  loop
                  playsInline
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${!article.image ? 'opacity-100' : isHovered ? 'opacity-100' : 'opacity-0'} group-hover:scale-105`}
                />
              )}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                <PlayCircle className="w-12 h-12 text-white/80" />
              </div>
            </>
          ) : (
            <Image
              src={article.image || "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=800"}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}

          <div className="absolute top-4 left-4 px-4 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-brand-orange tracking-wider shadow-sm z-10">
            {article.category}
          </div>
        </div>
        <div className="p-8 flex flex-col flex-grow">
          <div className="flex items-center gap-2 text-gray-400 text-sm font-medium mb-4">
            <Calendar className="w-4 h-4" />
            {article.date}
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-4 leading-snug group-hover:text-brand-orange transition-colors line-clamp-3">
            {article.title}
          </h3>
          <p className="text-gray-500 font-light mb-8 line-clamp-3 flex-grow text-base">
            {article.excerpt}
          </p>
          <div className="inline-flex items-center gap-2 text-brand-orange font-bold text-sm tracking-widest group/link mt-auto">
            LEER MÁS 
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function PrensaPage() {
  return (
    <main className="min-h-screen bg-gray-50 pt-32 pb-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-100/50 rounded-full blur-[120px] -mr-40 -mt-40 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-[120px] -ml-40 -mb-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center justify-center p-3 bg-white rounded-2xl shadow-sm mb-6 border border-gray-100">
            <Newspaper className="w-8 h-8 text-brand-orange" />
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
            Sala de Prensa
          </h1>
          <p className="text-xl text-gray-500 font-light max-w-2xl mx-auto leading-relaxed">
            Mantente al día con nuestras últimas actividades, logros comunitarios y novedades institucionales.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsArticles.map((article, idx) => (
            <NewsCard key={article.slug} article={article} idx={idx} />
          ))}
        </div>
      </div>
    </main>
  );
}
