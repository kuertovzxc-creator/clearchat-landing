import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import HowItWorks from './components/HowItWorks';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900 flex flex-col justify-between">
      {/* Header */}
      <Header />

      {/* Main content area */}
      <main className="flex-grow">
        {/* Hero Section */}
        <HeroSection />

        {/* Features / Benefits Section */}
        <FeaturesSection />

        {/* How It Works Section */}
        <HowItWorks />
      </main>

      {/* Footer */}
      <footer className="py-8 bg-white border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">
            &copy; 2025 ClearChat. Все права защищены.
          </p>
        </div>
      </footer>
    </div>
  );
}
