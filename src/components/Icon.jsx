
import React from 'react';
import * as icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = icons[name];

  if (!LucideIcon) {
    // Devuelve un ícono por defecto o null si el nombre no es válido
    return <icons.HelpCircle {...props} />;
  }

  return <LucideIcon {...props} />;
};

export default Icon;