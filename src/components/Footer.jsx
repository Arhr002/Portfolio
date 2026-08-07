
import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import Icon from './Icon';

const Footer = () => {
  const { text } = useLanguage();

  return (
    <footer id="contact" className="bg-gray-900/50 border-t border-gray-800 py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="text-cyan-400 font-semibold">{text.contact.left_section.tagline}</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              {text.contact.left_section.title}
            </h2>
            <p className="text-gray-400 mt-4 max-w-lg">
              {text.contact.left_section.description}
            </p>
            <div className="mt-8">
              <h3 className="font-semibold text-white">{text.contact.right_section.include_title}</h3>
              <ul className="text-gray-400 mt-3 space-y-2 text-sm">
                {text.contact.right_section.include_items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <Icon name="ArrowRight" className="w-4 h-4 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="bg-gray-800/50 p-8 rounded-lg border border-gray-700"
          >
            <h3 className="text-2xl font-bold text-white">{text.contact.right_section.title}</h3>
            <p className="text-gray-400 mt-3">
              {text.contact.right_section.description}
            </p>
            <div className="mt-6 space-y-4">
              <a href="mailto:albert.hernandez.dev@email.com" className="w-full flex items-center justify-center px-6 py-3 bg-cyan-500 text-black font-bold rounded-md hover:bg-cyan-400 transition-colors duration-300">
                <Icon name="Mail" className="w-5 h-5 mr-3" />
                {text.contact.right_section.primary_button}
              </a>
              <a href="https://www.linkedin.com/in/albert-developer/" target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center px-6 py-3 bg-gray-700/50 text-white font-bold rounded-md hover:bg-gray-700 transition-colors duration-300">
                <Icon name="Briefcase" className="w-5 h-5 mr-3" />
                {text.contact.right_section.secondary_button}
              </a>
            </div>
          </motion.div>
        </div>
        <div className="text-center text-gray-500 mt-20 border-t border-gray-800 pt-8">
          <p>&copy; {new Date().getFullYear()} Albert Hernandez. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;