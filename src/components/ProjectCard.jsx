
import React from 'react';
import { motion } from 'framer-motion';
import Icon from './Icon';

const ProjectCard = ({ project }) => {
  const { title, description, image, tags, liveUrl, githubUrl } = project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -6, borderColor: '#a1a1aa' }} // zinc-400
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden flex flex-col h-full"
    >
      <div className="w-full h-48 bg-zinc-800">
        {/* Idealmente, aquí iría una <img src={image} alt={title} className="w-full h-full object-cover" /> */}
        {/* Por ahora, es un placeholder */}
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-zinc-100 mb-2">{title}</h3>
        <p className="text-zinc-400 text-sm leading-relaxed mb-4 flex-grow">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span key={tag} className="bg-zinc-800 text-zinc-300 text-xs font-medium px-2.5 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-4">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors duration-300"
          >
            <Icon name="Github" size={18} />
            Ver Código
          </a>
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors duration-300"
          >
            <Icon name="ExternalLink" size={18} />
            Demo en Vivo
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;