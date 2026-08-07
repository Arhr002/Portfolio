
import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="relative block w-full h-64 sm:h-80 rounded-lg overflow-hidden group border border-gray-800"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <img 
        src={project.image} 
        alt={project.title} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
      <div className="relative h-full flex flex-col justify-end p-4 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-xl sm:text-2xl font-bold text-white transition-colors duration-300 group-hover:text-cyan-400">
              {project.title}
            </h3>
            <p className="text-sm text-gray-300 mt-1">
              {project.category || project.tags[0]}
            </p>
            <p className="text-sm text-gray-400 mt-2 line-clamp-2">
              {project.description}
            </p>
          </div>
          <div className="shrink-0 text-cyan-400/50 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            <ArrowUpRight size={32} className="sm:w-10 sm:h-10" />
          </div>
        </div>
      </div>
      <span 
        className="absolute top-3 left-3 sm:top-4 sm:left-4 text-5xl sm:text-7xl font-black text-white/10" 
        style={{ 
          WebkitTextStroke: '1px rgba(255,255,255,0.2)',
          textShadow: '0 0 15px rgba(34, 211, 238, 0.3)' 
        }}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
    </motion.a>
  );
};

const Projects = () => {
  const { text } = useLanguage();

  return (
    <section id="projects" className="py-24 bg-[#0B0B0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-4">
            {text.projects.title}
          </h2>
          <p className="text-base sm:text-lg text-gray-400 text-center mb-10 sm:mb-12 max-w-2xl mx-auto">
            {text.projects.description}
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
          {text.projects.items.map((project, index) => (
            <ProjectCard 
              key={project.title} 
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;