import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const StatCircle = ({ value, strokeDashoffset, delay, label, size = 'lg' }) => {
  const sizeClasses = {
    sm: 'w-24 h-24 sm:w-28 sm:h-28',
    lg: 'w-24 h-24 sm:w-28 sm:h-28 lg:w-36 lg:h-36',
  };

  return (
    <div className="flex flex-col items-center">
      <div className={`relative ${sizeClasses[size]} flex flex-col items-center justify-center`}>
        <svg className="w-full h-full" viewBox="0 0 120 120" style={{ filter: 'drop-shadow(0 0 10px rgba(34, 211, 238, 0.4))' }}>
          <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
          <motion.circle
            cx="60" cy="60" r="54" fill="none" stroke="#22D3EE" strokeWidth="8"
            strokeDasharray="339.29"
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 60 60)"
            initial={{ strokeDashoffset: 339.29 }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, delay, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white" style={{ textShadow: '0 0 10px rgba(255, 255, 255, 0.5)' }}>
            {value}
          </p>
        </div>
      </div>
      <p className="text-[10px] sm:text-xs text-gray-400 tracking-widest uppercase text-center mt-2">{label}</p>
    </div>
  );
};

const Hero = () => {
  const { text } = useLanguage();

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 },
    },
  };

  const titleWords = text.hero.title.split(' ');

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-x-hidden bg-[#0B0B0C] pt-24 pb-16 lg:pt-20 lg:pb-0"
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[40vh] sm:w-[60vw] sm:h-[60vh] rounded-full blur-[100px] sm:blur-[120px] opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, white, transparent 60%)',
        }}
      ></div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1 }}
        className="absolute inset-0 hidden sm:flex items-center justify-center z-0"
      >
        <h1 className="text-[20vw] lg:text-[18vw] font-black text-gray-900 select-none leading-none">
          {text.hero.background_text || 'PORTFOLIO'}
        </h1>
      </motion.div>

      {/* ===== Layout móvil / tablet (< lg): todo apilado, sin posicionamiento absoluto ===== */}
      <div className="lg:hidden relative z-20 w-full max-w-2xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center gap-8">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            {titleWords[0]} {titleWords[1]}
          </h1>
          <h2
            className="text-lg sm:text-xl font-semibold text-cyan-400 mt-4"
            style={{ textShadow: '0 0 15px rgba(34, 211, 238, 0.6)' }}
          >
            {text.hero.subtitle}
          </h2>
          <p className="text-sm sm:text-base text-gray-300 mt-4 max-w-sm sm:max-w-md mx-auto">
            {text.hero.description}
          </p>
        </motion.div>

        <motion.div variants={imageVariants} initial="hidden" animate="visible">
          <img
            src="/Yo.webp"
            alt="Albert Hernandez"
            className="w-auto h-[38vh] sm:h-[50vh] max-h-[420px] object-contain"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="w-full bg-black/20 backdrop-blur-lg border border-cyan-400/20 rounded-3xl p-5 sm:p-6 shadow-2xl shadow-cyan-500/20 flex flex-row justify-around items-center"
        >
          <StatCircle value="2+" strokeDashoffset={254} delay={0.8} label={text.hero.metric_experience} size="sm" />
          <div className="w-px self-stretch bg-white/10"></div>
          <StatCircle value="5+" strokeDashoffset={200} delay={1} label={text.hero.metric_projects} size="sm" />
        </motion.div>
      </div>

      {/* ===== Layout desktop (lg+): imagen absoluta centrada, texto y stats a los lados ===== */}
      <motion.div
        variants={imageVariants}
        initial="hidden"
        animate="visible"
        className="hidden lg:flex absolute inset-0 items-center justify-center z-10"
      >
        <img
          src="/Yo.webp"
          alt="Albert Hernandez"
          className="w-auto h-[100vh] max-h-[950px] object-contain"
        />
      </motion.div>

      <div className="hidden lg:flex relative z-20 max-w-7xl w-full mx-auto justify-between items-center h-full pointer-events-none px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-left max-w-xs xl:max-w-sm pointer-events-auto"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
        >
          <h1 className="text-6xl xl:text-8xl font-extrabold text-white leading-none -space-y-2 xl:-space-y-4">
            <span>{titleWords[0]}</span>
            <br />
            <span>{titleWords[1]}</span>
          </h1>
          <h2
            className="text-2xl xl:text-3xl font-semibold text-cyan-400 mt-5"
            style={{ textShadow: '0 0 15px rgba(34, 211, 238, 0.6)' }}
          >
            {text.hero.subtitle}
          </h2>
          <p className="text-base xl:text-lg text-gray-300 mt-8">
            {text.hero.description}
          </p>
        </motion.div>

        <motion.div
          className="pointer-events-auto bg-black/20 backdrop-blur-lg border border-cyan-400/20 rounded-3xl p-6 shadow-2xl shadow-cyan-500/20"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: 'easeOut' }}
        >
          <div className="flex flex-col items-center">
            <StatCircle value="2+" strokeDashoffset={254} delay={1.5} label={text.hero.metric_experience} />
            <div className="w-full h-px bg-white/10 my-6"></div>
            <StatCircle value="5+" strokeDashoffset={200} delay={1.7} label={text.hero.metric_projects} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;