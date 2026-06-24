import React, { useState } from 'react';
import { Shield, Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-[#0066FF]" strokeWidth={2.5} />
          <span className="text-sm font-bold tracking-tight text-slate-900">
            Clear<span className="text-[#0066FF]">Chat</span>
          </span>
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors">
            Возможности
          </a>
          <a href="#how-it-works" className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors">
            Как это работает
          </a>
          <a href="#target-audience" className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors">
            Для кого
          </a>
        </nav>

        {/* Action */}
        <div className="hidden md:block">
          <a 
            href="https://t.me/imnetto"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm transition-all duration-150 inline-block"
          >
            Начать бесплатно
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden p-1.5 text-slate-500 hover:text-slate-900 rounded-md transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-6 py-4 space-y-3">
          <nav className="flex flex-col space-y-2">
            <a 
              href="#features" 
              onClick={() => setIsOpen(false)}
              className="text-xs font-medium text-slate-500 hover:text-slate-900 py-1 transition-colors"
            >
              Возможности
            </a>
            <a 
              href="#how-it-works" 
              onClick={() => setIsOpen(false)}
              className="text-xs font-medium text-slate-500 hover:text-slate-900 py-1 transition-colors"
            >
              Как это работает
            </a>
            <a 
              href="#target-audience" 
              onClick={() => setIsOpen(false)}
              className="text-xs font-medium text-slate-500 hover:text-slate-900 py-1 transition-colors"
            >
              Для кого
            </a>
          </nav>
          <div className="pt-2.5 border-t border-slate-100">
            <a 
              href="https://t.me/imnetto"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 text-center text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors block"
            >
              Начать бесплатно
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
