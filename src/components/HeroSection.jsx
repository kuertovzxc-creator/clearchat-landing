import React from 'react';
import { Play } from 'lucide-react';
import CaptchaCard from './CaptchaCard';

export default function HeroSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column — Clean Copy & Call to Actions */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-6">
            Защита от ботов.
            <span className="block text-[#0066FF] mt-1.5">Чистый чат в Telegram.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-slate-500 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
            Интеллектуальная капча для защиты ваших чатов и каналов от спам-ботов, юзерботов и скриптов массовой рассылки. Простая интеграция за две минуты.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <a 
              href="https://t.me/imnetto"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-semibold rounded-lg shadow-sm transition-all duration-150 active:scale-98 text-center inline-block"
            >
              Начать бесплатно
            </a>
            <a 
              href="#how-it-works" 
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-slate-900 font-semibold rounded-lg transition-colors text-xs"
            >
              <Play className="w-3.5 h-3.5 fill-current text-slate-400" />
              Как это работает
            </a>
          </div>
        </div>

        {/* Right Column — Captcha Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
          <CaptchaCard />
        </div>
      </div>
    </section>
  );
}
