import React from 'react';
import { UserPlus, Fingerprint, ShieldCheck } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: UserPlus,
      title: 'Подключите бота к вашему чату',
      description: 'Добавьте ClearChat в Telegram-группу или канал и выдайте ему права администратора. Настройка занимает всего пару минут.',
    },
    {
      number: '02',
      icon: Fingerprint,
      title: 'Новые участники проходят капчу',
      description: 'Когда пользователь вступает в чат, ClearChat отправляет ему быструю проверку. Участник получает доступ только после ее прохождения.',
    },
    {
      number: '03',
      icon: ShieldCheck,
      title: 'Боты и спам отсеиваются автоматически',
      description: 'Подозрительные аккаунты, спамеры и автоматические скрипты не могут пройти проверку и блокируются до отправки первого сообщения.',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-white border-t border-slate-100">
      <div className="max-w-5xl mx-auto px-6 space-y-16">
        
        {/* Section Heading */}
        <div className="max-w-2xl text-left space-y-3">
          <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#0066FF] block">
            Процесс интеграции
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Как это работает
          </h2>
          <p className="text-sm md:text-base text-slate-500 leading-relaxed font-medium">
            Подключите ClearChat к вашему Telegram-чату и автоматически блокируйте ботов, спам и фейковые аккаунты ещё до первого сообщения.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div 
                key={index} 
                className="flex flex-col items-start text-left p-6 rounded-xl border border-slate-100 bg-white hover:border-slate-200 hover:shadow-[0_4px_12px_rgba(0,0,0,0.02)] transition-all duration-200 group"
              >
                {/* Step Header */}
                <div className="w-full flex items-center justify-between mb-6">
                  <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-[#0066FF] group-hover:bg-[#0066FF] group-hover:text-white transition-colors duration-150">
                    <Icon className="w-4.5 h-4.5" strokeWidth={2} />
                  </div>
                  <span className="font-mono text-sm font-bold text-slate-350">
                    {step.number}
                  </span>
                </div>

                {/* Step Content */}
                <h3 className="text-sm font-bold text-slate-900 tracking-tight mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Mini CTA Block */}
        <div className="p-8 rounded-xl border border-slate-100 bg-slate-50/50 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div className="space-y-1">
            <h4 className="font-bold text-slate-900 text-sm">
              Готовы защитить свое сообщество?
            </h4>
            <p className="text-xs text-slate-500 font-medium">
              Подключите ClearChat и включите защиту чата за пару минут.
            </p>
          </div>
          <a
            href="https://t.me/imnetto"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold rounded-lg shadow-sm transition-colors shrink-0 text-center w-full md:w-auto"
          >
            Начать бесплатно
          </a>
        </div>

      </div>
    </section>
  );
}
