
import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ id, title, children, className = '' }) => {
  return (
    <section id={id} className={`py-20 px-6 max-w-5xl mx-auto border-b border-slate-100 last:border-0 ${className}`}>
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-slate-800 flex items-center">
        <span className="w-8 h-1 bg-indigo-600 mr-4 rounded-full"></span>
        {title}
      </h2>
      {children}
    </section>
  );
};
