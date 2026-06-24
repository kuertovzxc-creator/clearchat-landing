import React from 'react';
import { Shield, UserCheck, BarChart3 } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: 'Надёжная защита',
      description: 'Автоматическая блокировка рекламных аккаунтов, ботов и спам-скриптов до отправки первого сообщения.',
    },
    {
      icon: UserCheck,
      title: 'Без лишних действий',
      description: 'Простые интерактивные примеры, которые настоящие участники проходят за пять секунд.',
    },
    {
      icon: BarChart3,
      title: 'Аналитика и логи',
      description: 'Удобный дашборд с детализацией попыток верификации и подробной статистикой активности.',
    },
  ];

  return (
    <section id="features" className="py-12 md:py-16 bg-white border-t border-slate-100">
      <div className="max-w-5xl mx-auto px-6">
        {/* Crisp border-grid container */}
        <div className="border border-slate-100 rounded-xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100 overflow-hidden bg-white">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index} 
                className="p-8 flex flex-col items-start text-left bg-white hover:bg-slate-50/20 transition-colors duration-150"
              >
                {/* Minimalist Raw Icon */}
                <Icon className="w-5 h-5 text-slate-400 mb-4" strokeWidth={2} />
                
                {/* Title */}
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                  {feature.title}
                </h3>
                
                {/* Description */}
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
