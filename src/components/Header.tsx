import React from 'react';
import { Calculator, Sparkles, TrendingUp, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onSelectPreset?: (presetId: string) => void;
}

export const Header: React.FC<HeaderProps> = () => {
  return (
    <header className="bg-[#0a0a0a] border-b border-white/10 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-black font-bold shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-white">
                  Simulador de <span className="text-emerald-500 font-semibold">Juros Compostos</span>
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Grátis e Sem Anúncios
                </span>
              </div>
              <p className="text-white/50 text-xs sm:text-sm mt-1">
                Calcule o efeito exponencial da bola de neve no seu patrimônio a longo prazo.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto text-xs text-white/50 bg-white/[0.03] p-2.5 rounded-xl border border-white/10">
            <Calculator className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Fórmula M = C(1+i)ᵗ</span>
          </div>
        </div>
      </div>
    </header>
  );
};
