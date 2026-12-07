/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function App() {
  const [redirecting, setRedirecting] = useState(false);
  const [redirectProgress, setRedirectProgress] = useState(0);

  // Dynamic Date: Sempre a data do dia em que a pessoa acessa
  const [currentDateFormatted, setCurrentDateFormatted] = useState('');

  useEffect(() => {
    const now = new Date();
    const formatted = now.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
    setCurrentDateFormatted(formatted);
  }, []);

  // Redirect target URL (preserving UTM parameters)
  const targetUrl = (() => {
    const baseUrl = (() => {
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const qRedirect = params.get('redirect') || params.get('url');
        if (qRedirect) return qRedirect;
      }
      return 'https://novoacordo.vercel.app/';
    })();

    if (typeof window !== 'undefined' && window.location.search) {
      const currentParams = new URLSearchParams(window.location.search);
      currentParams.delete('redirect');
      currentParams.delete('url');
      const utmQuery = currentParams.toString();
      if (utmQuery) {
        const sep = baseUrl.includes('?') ? '&' : '?';
        return `${baseUrl}${sep}${utmQuery}`;
      }
    }
    return baseUrl;
  })();

  const handleCtaClick = () => {
    setRedirecting(true);
    setRedirectProgress(15);
  };

  useEffect(() => {
    if (!redirecting) return;

    const t1 = setTimeout(() => setRedirectProgress(55), 400);
    const t2 = setTimeout(() => setRedirectProgress(88), 900);
    const t3 = setTimeout(() => {
      setRedirectProgress(100);
      setTimeout(() => {
        window.location.href = targetUrl;
      }, 400);
    }, 1400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [redirecting, targetUrl]);

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-[#D52D70] selection:text-white">
      {/* TOP BANNER: OFERTA VÁLIDA E A DATA */}
      <div className="bg-[#D52D70] text-white py-2 px-4 text-xs sm:text-sm font-bold tracking-wider text-center uppercase shadow-xs sticky top-0 z-40">
        OFERTA VÁLIDA: {currentDateFormatted || 'HOJE'}
      </div>

      {/* HERO SECTION - Ultra clean: Only headline, image and button */}
      <main className="flex-1 flex flex-col justify-center">
        <section className="relative overflow-hidden bg-white py-12 sm:py-20 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#111827] leading-[1.18] tracking-tight">
              Negocie dívidas com até <span className="text-[#D52D70]">99% de desconto</span>
            </h1>

            {/* Promotional Image between text and button */}
            <div className="my-6 sm:my-8 flex justify-center">
              <img
                src="/promo-descontos.png"
                alt="Promoção de Descontos"
                className="w-full max-w-xs sm:max-w-md md:max-w-lg h-auto object-contain rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                loading="eager"
                onError={(e) => {
                  e.currentTarget.src = 'https://i.postimg.cc/1RncH2b8/Promo-de-Descontos-em-Rosa-Vibrante.png';
                }}
              />
            </div>

            {/* CTA Button */}
            <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleCtaClick}
                className="w-full sm:w-auto min-w-[280px] sm:min-w-[320px] inline-flex items-center justify-center px-10 py-4 sm:py-4.5 bg-[#D52D70] hover:bg-[#ba225f] active:scale-[0.98] text-white font-bold text-lg sm:text-xl rounded-md shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#D52D70]/25 group"
              >
                <span>Consultar CPF grátis</span>
                <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>

            {/* Trust mini-indicators below CTA */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-slate-500 font-medium">
              <span className="inline-flex items-center gap-1.5 text-emerald-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Consulta 100% gratuita
              </span>
              <span className="text-slate-300">|</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#D52D70] shrink-0" />
                Ambiente seguro e oficial
              </span>
              <span className="text-slate-300">|</span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                Descontos de até 99%
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* REDIRECT PROGRESS MODAL */}
      {redirecting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center shadow-2xl border border-slate-100">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#D52D70]/10 flex items-center justify-center text-[#D52D70] mb-4">
              <Sparkles className="w-8 h-8 animate-pulse text-[#D52D70]" />
            </div>

            <h3 className="text-lg font-extrabold text-slate-900">
              Conectando com o Feirão de Negociação
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Buscando descontos de até 99% no seu CPF com segurança criptografada...
            </p>

            {/* Progress bar */}
            <div className="w-full bg-slate-100 rounded-full h-2.5 mt-5 overflow-hidden">
              <div
                className="bg-[#D52D70] h-full transition-all duration-300 rounded-full"
                style={{ width: `${redirectProgress}%` }}
              />
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-400">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Ambiente Oficial e Seguro</span>
            </div>

            <button
              onClick={() => {
                window.location.href = targetUrl;
              }}
              className="mt-5 w-full py-2.5 bg-[#D52D70] text-white rounded-lg text-xs font-bold hover:bg-[#ba225f] transition-colors"
            >
              Clique aqui se não redirecionar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
