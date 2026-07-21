"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Globe, Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const navItems = [
  {
    title: "CONÓCENOS",
    href: "/#quienes-somos",
    submenu: [
      { label: "¿Quiénes Somos?", href: "/quienes-somos" },
      { label: "Nuestra Historia", href: "/#quienes-somos" },
      { label: "Marco Legal", href: "/#legal" },
    ]
  },
  {
    title: "NUESTRO EQUIPO",
    href: "/nuestro-equipo",
    submenu: []
  },
  {
    title: "QUÉ HACEMOS",
    href: "/#que-hacemos",
    submenu: [
      { label: "Programas", href: "/#programas" },
      { label: "Alianzas", href: "/#alianzas" },
      { label: "Voluntariado", href: "/#voluntariado" },
    ]
  },
  {
    title: "NUESTRO IMPACTO",
    href: "/#impacto",
    submenu: [
      { label: "Resultados", href: "/#resultados" },
      { label: "Testimonios", href: "/#testimonios" },
      { label: "Reportes", href: "/#reportes" },
    ]
  },
  {
    title: "PRENSA",
    href: "/prensa",
    submenu: []
  },

];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [introFinished, setIntroFinished] = useState(false);
  const pathname = usePathname();

  // Only the homepage has a dark hero; all other pages have light backgrounds
  const isHomePage = pathname === "/";
  // On non-home pages the navbar should always use dark text
  const useDarkText = !isHomePage || isScrolled;

  useEffect(() => {
    // On subpages, show navbar immediately (no intro animation)
    if (!isHomePage) {
      setIntroFinished(true);
      return;
    }
    const timer = setTimeout(() => setIntroFinished(true), 2500);
    return () => clearTimeout(timer);
  }, [isHomePage]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-700 ${!introFinished ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
        } ${isScrolled || !isHomePage
          ? "bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm py-4"
          : "bg-transparent py-6"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <div className="relative w-36 h-14 md:w-44 md:h-16">
            <Image
              src="/assets/logo.png"
              alt="Fundación Revive Bolivia"
              fill
              className={`object-contain transition-all duration-500 ${!useDarkText ? "brightness-0 invert opacity-90" : "opacity-100"}`}
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <div
              key={item.title}
              className="relative group"
              onMouseEnter={() => setActiveDropdown(item.title)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={item.href}
                className={`flex items-center gap-1.5 text-xs font-bold tracking-widest transition-colors py-2 ${item.title === "DONAR"
                    ? "text-brand-orange hover:text-orange-600"
                    : useDarkText
                      ? "text-gray-700 hover:text-brand-orange"
                      : "text-gray-200 hover:text-white"
                  }`}
              >
                {item.title}
                {item.submenu && item.submenu.length > 0 && <ChevronDown className="w-3.5 h-3.5 opacity-70" />}
              </Link>

              <AnimatePresence>
                {activeDropdown === item.title && item.submenu && item.submenu.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
                  >
                    <div className="py-3">
                      {item.submenu.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="block px-6 py-2.5 text-sm font-medium text-gray-500 hover:text-brand-orange hover:bg-orange-50/50 transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-6">
          <button className={`${useDarkText ? "text-gray-500 hover:text-brand-orange" : "text-gray-200 hover:text-white"} transition-colors`}>
            <Globe className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <button className={`${useDarkText ? "text-gray-500 hover:text-brand-orange" : "text-gray-200 hover:text-white"} transition-colors`}>
            <Search className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <Link
            href="/donaciones"
            className={`px-7 py-2.5 text-xs font-bold tracking-widest rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 ${useDarkText
              ? "bg-brand-orange text-white hover:bg-orange-600"
              : "bg-white text-gray-900 hover:bg-gray-100"
              }`}
          >
            DONAR
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={`w-6 h-6 ${useDarkText ? "text-gray-900" : "text-white"}`} />
          ) : (
            <Menu className={`w-6 h-6 ${useDarkText ? "text-gray-900" : "text-white"}`} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <div key={item.title} className="py-2">
                  <div className="text-xs font-bold text-gray-900 tracking-widest mb-3">
                    {item.submenu && item.submenu.length > 0 ? (
                      item.title
                    ) : (
                      <Link href={item.href} onClick={() => setMobileMenuOpen(false)}>
                        {item.title}
                      </Link>
                    )}
                  </div>
                  {item.submenu && item.submenu.length > 0 && (
                    <div className="flex flex-col gap-3 pl-4 border-l border-gray-200">
                      {item.submenu.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-sm font-medium text-gray-500 hover:text-brand-orange"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="h-px bg-gray-100 w-full my-4"></div>
              <Link
                href="/donaciones"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-3.5 bg-brand-orange text-white text-sm font-bold tracking-widest rounded-xl w-full mb-4"
              >
                DONAR
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
