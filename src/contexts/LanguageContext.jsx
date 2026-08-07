
import React, { createContext, useState, useContext } from 'react';
import portfolioData from '/src/data/portfolioData.json';

// 1. Crear el Contexto
const LanguageContext = createContext();

// 2. Crear el Proveedor del Contexto
export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('es'); // Idioma por defecto: Español

  const toggleLanguage = () => {
    setLanguage((prevLang) => (prevLang === 'es' ? 'en' : 'es'));
  };

  const text = portfolioData[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, text }}>
      {children}
    </LanguageContext.Provider>
  );
};

// 3. Crear un Hook personalizado para usar el contexto fácilmente
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};