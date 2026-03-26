import React from 'react';
import { CodeBlock } from '@/app/components/CodeBlock';
import { motion } from 'motion/react';

interface ContentSectionProps {
  id: string;
  title: string;
  description: string;
  code: string;
}

export const ContentSection: React.FC<ContentSectionProps> = ({ id, title, description, code }) => {
  return (
    <section id={id} className="py-8 border-b border-gray-200 last:border-0">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
        <div className="prose prose-lg text-gray-600 mb-6 max-w-none">
          <p>{description}</p>
        </div>
        <div className="mt-4">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Ejemplo:</h3>
          <CodeBlock code={code} />
        </div>
      </motion.div>
    </section>
  );
};
