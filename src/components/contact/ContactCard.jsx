import React from 'react';
import { iconMap } from '@/data/contactData';

const DetailItem = ({ type, text, value, iconName }) => {
  const baseClasses = "flex items-start gap-3 text-gray-600 group";
  const IconComponent = iconMap[iconName];
  
  const content = (
    <>
      <span className="flex-shrink-0 mt-1 text-red-500 group-hover:text-red-700 transition-colors duration-300">
        <IconComponent size={18} />
      </span>
      <span className="flex-1 text-sm leading-relaxed group-hover:text-gray-900 transition-colors duration-300">{text}</span>
    </>
  );

  switch (type) {
    case 'phone':
      return <a href={`tel:${value}`} className={baseClasses}>{content}</a>;
    case 'email':
      return <a href={value} className={baseClasses}>{content}</a>;
    case 'website':
      return <a href={value} target="_blank" rel="noopener noreferrer" className={baseClasses}>{content}</a>;
    default:
      return <div className={baseClasses}>{content}</div>;
  }
};

const ContactCard = ({ name, iconName, details }) => {
  const IconComponent = iconMap[iconName];
  
  return (
    <div dir="rtl" className="bg-white/50 backdrop-blur-lg rounded-2xl border border-white/30 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col hover:-translate-y-2">
      <div className="p-5 flex items-center gap-4 border-b border-white/20">
        <div className="bg-gradient-to-br from-red-100 to-red-200 p-3 rounded-full shadow-inner">
          <IconComponent className="w-8 h-8 text-red-600" />
        </div>
        <h3 className="text-lg font-bold text-gray-800 flex-1">{name}</h3>
      </div>
      <div className="p-6 space-y-4 flex-1">
        {details.map((detail, index) => (
          <DetailItem key={index} {...detail} iconName={detail.icon} />
        ))}
      </div>
    </div>
  );
};

export default ContactCard;
