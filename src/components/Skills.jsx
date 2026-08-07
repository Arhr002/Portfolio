
import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import Icon from './Icon';

const Skills = () => {
  const { text } = useLanguage();

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="py-24 bg-[#0B0B0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Education Column */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold text-white mb-8 relative">
              {text.education.title}
              <span className="absolute -bottom-2 left-0 w-16 h-1 bg-cyan-400"></span>
            </h2>
            <div className="space-y-6 border-l-2 border-gray-700 pl-6">
              {text.education.items.map((item, index) => (
                <div key={index} className="relative">
                  <div className="absolute -left-[34px] top-1 h-4 w-4 rounded-full bg-cyan-400 border-4 border-[#0B0B0C]"></div>
                  <p className="text-gray-400 text-sm">{item.year}</p>
                  <h3 className="text-lg font-semibold text-white mt-1">{item.degree}</h3>
                  <p className="text-gray-300">{item.institution}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Skills Column */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold text-white mb-8 relative">
              {text.skills.title}
              <span className="absolute -bottom-2 left-0 w-16 h-1 bg-cyan-400"></span>
            </h2>
            <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-lg">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {text.skills.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex flex-col items-center justify-center p-3 bg-gray-800/50 rounded-md border border-gray-700"
                  >
                    <Icon name={skill.icon || 'Code'} size={32} className="text-cyan-400 mb-2" />
                    <span className="text-white text-center text-xs font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;