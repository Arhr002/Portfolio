import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Menu, X } from 'lucide-react';

const LanguageButton = ({ lang, currentLang, onClick }) => (
  <button
    onClick={() => onClick(lang)}
    className={`
      px-3 py-1 rounded-full text-xs font-semibold transition-colors duration-300
      ${currentLang === lang
        ? 'bg-cyan-400 text-gray-900'
        : 'text-gray-400 hover:bg-gray-800'
      }
    `}
  >
    {lang.toUpperCase()}
  </button>
);

const Header = () => {
  const { language, setLanguage, text } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#0B0B0C]/30 backdrop-blur-lg border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="text-xl sm:text-2xl font-bold text-white">
            AH<span className="text-cyan-400">.</span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {text.nav.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="hidden sm:flex items-center space-x-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
              </span>
              <span className="text-white text-xs font-semibold tracking-wider hidden lg:block">{text.header.available}</span>
            </div>

            <div className="hidden sm:flex items-center bg-gray-900/50 border border-gray-700 rounded-full p-1">
              <LanguageButton lang="en" currentLang={language} onClick={setLanguage} />
              <LanguageButton lang="es" currentLang={language} onClick={setLanguage} />
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="md:hidden text-white p-2 -mr-2"
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-[#0B0B0C]/95 backdrop-blur-lg"
          >
            <nav className="flex flex-col px-4 py-6 space-y-4">
              {text.nav.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={closeMenu}
                  className="text-gray-300 hover:text-white transition-colors duration-300 text-base font-medium"
                >
                  {item.name}
                </a>
              ))}

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="flex items-center space-x-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                  </span>
                  <span className="text-white text-xs font-semibold tracking-wider">{text.header.available}</span>
                </div>
                <div className="flex items-center bg-gray-900/50 border border-gray-700 rounded-full p-1">
                  <LanguageButton lang="en" currentLang={language} onClick={setLanguage} />
                  <LanguageButton lang="es" currentLang={language} onClick={setLanguage} />
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
