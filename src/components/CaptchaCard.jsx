import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, Shield, Fingerprint, ArrowRight, Loader2, RefreshCw } from 'lucide-react';

export default function CaptchaCard() {
  const [mode, setMode] = useState('hold'); // 'hold' | 'slide'
  const [status, setStatus] = useState('idle'); // 'idle' | 'checking' | 'success' | 'error'
  
  // Press & Hold States
  const [holdProgress, setHoldProgress] = useState(0);
  const holdIntervalRef = useRef(null);
  const decayIntervalRef = useRef(null);
  const isHoldingRef = useRef(false);
  const buttonRef = useRef(null);

  // Slide to Verify States
  const [sliderPosition, setSliderPosition] = useState(0); // 0 to 100 (%)
  const sliderTrackRef = useRef(null);
  const isDraggingRef = useRef(false);

  const resetStates = () => {
    setStatus('idle');
    setHoldProgress(0);
    setSliderPosition(0);
    isHoldingRef.current = false;
    isDraggingRef.current = false;
    if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
    if (decayIntervalRef.current) clearInterval(decayIntervalRef.current);
  };

  // --- Press & Hold Handlers ---
  const handleHoldStart = () => {
    if (status === 'success' || status === 'checking') return;
    setStatus('idle');
    isHoldingRef.current = true;
    setHoldProgress(0);

    if (decayIntervalRef.current) clearInterval(decayIntervalRef.current);
    if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);

    const startTime = Date.now();
    const duration = 1500; // 1.5 seconds hold for better responsiveness

    holdIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setHoldProgress(pct);

      if (pct >= 100) {
        clearInterval(holdIntervalRef.current);
        isHoldingRef.current = false;
        triggerVerification();
      }
    }, 20);
  };

  const handleHoldEnd = () => {
    if (status === 'success' || status === 'checking') return;
    isHoldingRef.current = false;
    if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
    if (decayIntervalRef.current) clearInterval(decayIntervalRef.current);
    
    // Smoothly decay progress back to 0 using functional state updates to avoid stale closures
    decayIntervalRef.current = setInterval(() => {
      setHoldProgress((p) => {
        if (p <= 0) {
          clearInterval(decayIntervalRef.current);
          return 0;
        }
        return Math.max(p - 8, 0);
      });
    }, 15);
  };

  // Keep references to handlers updated for useEventEffect pattern
  const startRef = useRef(handleHoldStart);
  const endRef = useRef(handleHoldEnd);
  
  useEffect(() => {
    startRef.current = handleHoldStart;
    endRef.current = handleHoldEnd;
  });

  // Native event binding for Touch & Mouse to prevent mobile zoom/scroll/dragging
  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;

    const onStart = (e) => {
      e.preventDefault();
      startRef.current();
    };

    const onEnd = (e) => {
      e.preventDefault();
      endRef.current();
    };

    el.addEventListener('mousedown', onStart);
    el.addEventListener('mouseup', onEnd);
    el.addEventListener('mouseleave', onEnd);
    el.addEventListener('touchstart', onStart, { passive: false });
    el.addEventListener('touchend', onEnd, { passive: false });
    el.addEventListener('touchcancel', onEnd, { passive: false });

    return () => {
      el.removeEventListener('mousedown', onStart);
      el.removeEventListener('mouseup', onEnd);
      el.removeEventListener('mouseleave', onEnd);
      el.removeEventListener('touchstart', onStart);
      el.removeEventListener('touchend', onEnd);
      el.removeEventListener('touchcancel', onEnd);
    };
  }, [mode, status]); // Re-attach when widget mode or status resets

  // --- Slide to Verify Handlers ---
  const handleSliderStart = (e) => {
    if (status === 'success' || status === 'checking') return;
    isDraggingRef.current = true;
    updateSliderPosition(e);
    
    window.addEventListener('mousemove', handleSliderMove);
    window.addEventListener('mouseup', handleSliderEnd);
    window.addEventListener('touchmove', handleSliderMove, { passive: false });
    window.addEventListener('touchend', handleSliderEnd);
  };

  const handleSliderMove = (e) => {
    if (!isDraggingRef.current) return;
    if (e.cancelable) e.preventDefault();
    updateSliderPosition(e);
  };

  const updateSliderPosition = (e) => {
    if (!sliderTrackRef.current) return;
    const rect = sliderTrackRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const relativeX = clientX - rect.left;
    const pct = Math.min(Math.max((relativeX / rect.width) * 100, 0), 100);
    setSliderPosition(pct);

    if (pct >= 98 && isDraggingRef.current) {
      isDraggingRef.current = false;
      setSliderPosition(100);
      removeSliderListeners();
      triggerVerification();
    }
  };

  const handleSliderEnd = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    removeSliderListeners();

    // Snap back to start if not completed
    if (sliderPosition < 98) {
      let snap = sliderPosition;
      const snapInterval = setInterval(() => {
        snap = Math.max(snap - 8, 0);
        setSliderPosition(snap);
        if (snap === 0) clearInterval(snapInterval);
      }, 15);
    }
  };

  const removeSliderListeners = () => {
    window.removeEventListener('mousemove', handleSliderMove);
    window.removeEventListener('mouseup', handleSliderEnd);
    window.removeEventListener('touchmove', handleSliderMove);
    window.removeEventListener('touchend', handleSliderEnd);
  };

  // --- Common Verification ---
  const triggerVerification = () => {
    setStatus('checking');
    setTimeout(() => {
      setStatus('success');
    }, 1200);
  };

  useEffect(() => {
    return () => {
      if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
      if (decayIntervalRef.current) clearInterval(decayIntervalRef.current);
      removeSliderListeners();
    };
  }, []);

  return (
    <div className="w-full max-w-[340px] bg-white border border-slate-200 shadow-[0_1px_2px_rgba(0,0,0,0.01),0_12px_24px_rgba(0,0,0,0.025)] p-5 rounded-xl flex flex-col space-y-5 select-none">
      
      {/* Header */}
      <div className="text-left space-y-1">
        <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-slate-400 block">
          ClearChat Security
        </span>
        <h3 className="font-bold text-slate-900 text-sm">Подтвердите, что вы человек</h3>
        <p className="text-[11px] text-slate-400">Пройдите быструю проверку движения</p>
      </div>

      {/* Mode Toggle (Tabs) */}
      <div className="grid grid-cols-2 gap-1 bg-slate-50 border border-slate-200/50 rounded-lg p-0.5 text-[11px]">
        <button
          type="button"
          onClick={() => { setMode('hold'); resetStates(); }}
          className={`py-1.5 rounded-md font-semibold text-center transition-all ${
            mode === 'hold' 
              ? 'bg-white text-slate-950 shadow-sm border border-slate-200/50' 
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Удержание
        </button>
        <button
          type="button"
          onClick={() => { setMode('slide'); resetStates(); }}
          className={`py-1.5 rounded-md font-semibold text-center transition-all ${
            mode === 'slide' 
              ? 'bg-white text-slate-950 shadow-sm border border-slate-200/50' 
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Слайдер
        </button>
      </div>

      {/* Main Interactive Box */}
      <div className="min-h-[160px] flex items-center justify-center bg-slate-50/30 border border-slate-100 rounded-lg p-4">
        {status === 'success' ? (
          <div className="text-center space-y-3 py-4 animate-fade-in">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" strokeWidth={1.5} />
            <div className="space-y-0.5">
              <h4 className="font-bold text-slate-900 text-xs">Проверка пройдена</h4>
              <p className="text-[10px] text-slate-400">Доступ предоставлен</p>
            </div>
            <button
              onClick={resetStates}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold text-slate-500 hover:text-slate-900 transition-colors bg-white border border-slate-200 rounded-md hover:bg-slate-50 shadow-sm"
            >
              <RefreshCw className="w-3 h-3" />
              Повторить
            </button>
          </div>
        ) : status === 'checking' ? (
          <div className="text-center space-y-3 py-4 animate-fade-in">
            <Loader2 className="w-10 h-10 text-[#0066FF] animate-spin mx-auto" strokeWidth={2} />
            <div className="space-y-0.5">
              <h4 className="font-bold text-slate-950 text-xs">Проверяем...</h4>
              <p className="text-[10px] text-slate-400">Пожалуйста, подождите</p>
            </div>
          </div>
        ) : mode === 'hold' ? (
          // --- PRESS & HOLD CAPTCHA UI ---
          <div className="flex flex-col items-center justify-center space-y-4 w-full">
            <div 
              ref={buttonRef}
              className="w-24 h-24 rounded-full bg-white border border-slate-200/80 shadow-sm flex items-center justify-center cursor-pointer relative overflow-hidden transition-transform duration-100 hover:border-slate-350 hover:shadow active:scale-95 touch-none"
            >
              {/* Circular progress SVG */}
              <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="transparent"
                  stroke="transparent"
                  strokeWidth="3"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="transparent"
                  stroke="#0066FF"
                  strokeWidth="4.5"
                  strokeDasharray="282.7"
                  strokeDashoffset={282.7 - (282.7 * holdProgress) / 100}
                  strokeLinecap="round"
                />
              </svg>

              {/* Center Icon */}
              <Fingerprint className={`w-8 h-8 transition-colors ${
                holdProgress > 0 ? 'text-[#0066FF]' : 'text-slate-400'
              }`} strokeWidth={1.5} />
            </div>

            <p className="text-[11px] font-semibold text-slate-500 transition-colors">
              {holdProgress > 0 ? 'Удерживайте кнопку...' : 'Нажмите и удерживайте'}
            </p>
          </div>
        ) : (
          // --- DRAG SLIDER CAPTCHA UI ---
          <div className="flex flex-col items-center justify-center space-y-4 w-full px-2">
            <div 
              ref={sliderTrackRef}
              className="w-full h-11 bg-slate-100 border border-slate-200/60 rounded-lg relative overflow-hidden flex items-center justify-center"
            >
              {/* Highlight Fill */}
              <div 
                className="absolute left-0 top-0 bottom-0 bg-[#0066FF]/5 border-r border-[#0066FF]/20" 
                style={{ width: `${sliderPosition}%` }}
              />

              {/* Track Text */}
              <span className="text-[10px] font-semibold text-slate-400 pointer-events-none z-0">
                Потяните слайдер вправо
              </span>

              {/* Slider Handle */}
              <div
                onMouseDown={handleSliderStart}
                onTouchStart={handleSliderStart}
                className="w-9 h-9 bg-white border border-slate-250 rounded shadow-sm absolute flex items-center justify-center cursor-grab active:cursor-grabbing hover:border-slate-350 transition-shadow duration-75 z-10 touch-none"
                style={{ left: `calc(${sliderPosition}% - ${sliderPosition * 0.36}px + 4px)` }}
              >
                <ArrowRight className="w-4 h-4 text-slate-400" strokeWidth={2.5} />
              </div>
            </div>

            <p className="text-[11px] font-semibold text-slate-500">
              Перетащите ползунок для подтверждения
            </p>
          </div>
        )}
      </div>

      {/* Brand footer */}
      <div className="pt-2.5 border-t border-slate-100 text-center flex items-center justify-center gap-1.5">
        <Shield className="w-3.5 h-3.5 text-emerald-500" strokeWidth={2.5} />
        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
          Security Verification by ClearChat
        </span>
      </div>
    </div>
  );
}
