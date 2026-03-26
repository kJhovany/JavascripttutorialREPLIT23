import React from 'react';
import { X, BookOpen, Hash, Calculator, Type, RefreshCcw, Box, Terminal, Layers, Code, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  activeSection: string;
}

const menuItems = [
  { id: 'intro', label: '¿Qué es JavaScript?', icon: BookOpen },
  { id: 'types', label: 'Tipos de Datos', icon: Type },
  { id: 'variables', label: 'Variables', icon: Box },
  { id: 'operators', label: 'Operadores', icon: Calculator },
  { id: 'semantics', label: 'Semánticas', icon: Code },
  { id: 'conversion', label: 'Conversión', icon: RefreshCcw },
  { id: 'io', label: 'Entrada y Salida', icon: Terminal },
  { id: 'structures', label: 'Estructuras', icon: Layers },
  { id: 'functions', label: 'Funciones', icon: Hash },
  { id: 'objects', label: 'Objetos', icon: Package },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen, activeSection }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsOpen(false);
    }
  };

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Also scroll the main content area if it's the scrollable container
    const mainContent = document.getElementById('main-content-area');
    if (mainContent) {
      mainContent.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      <div 
        className={`fixed top-0 right-0 bottom-0 w-72 bg-white border-l border-gray-200 z-50 transition-transform duration-300 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} md:translate-x-0 md:static md:h-full md:shrink-0 overflow-y-auto`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <button onClick={handleLogoClick} className="focus:outline-none group">
              <h1 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600 group-hover:scale-105 transition-transform origin-left">
                JS
              </h1>
            </button>
            <button 
              onClick={() => setIsOpen(false)} 
              className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
            >
              <X size={20} />
            </button>
          </div>
          
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-yellow-50 text-yellow-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon size={18} className={isActive ? 'text-yellow-600' : 'text-gray-400'} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </>
  );
};
