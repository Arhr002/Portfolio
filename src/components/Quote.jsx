import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Quote as QuoteIcon } from 'lucide-react';

const Quote = () => {
  const { text } = useLanguage();

  return (
    <section className="py-20 bg-[#0B0B0C]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center relative"
        >
          <QuoteIcon className="absolute -top-6 sm:-top-8 left-1/2 -translate-x-1/2 text-cyan-400/20 w-12 h-12 sm:w-16 sm:h-16" />
          <blockquote className="text-xl sm:text-2xl md:text-3xl font-medium text-white leading-relaxed">
            “{text.quote.text}”
          </blockquote>
          <cite className="block text-gray-400 mt-6 not-italic">
            — {text.quote.author}
          </cite>
        </motion.div>
      </div>
    </section>
  );
};

export default Quote;