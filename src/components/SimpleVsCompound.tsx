import React from 'react';
import { COMPARISON_EXAMPLES } from '../data/guideContent';
import { SimulationResult } from '../types';
import { formatCurrency } from '../utils/calculator';
import { Zap, Scale, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface SimpleVsCompoundProps {
  result?: SimulationResult;
}

export const SimpleVsCompound: React.FC<SimpleVsCompoundProps> = ({ result }) => {
  return (
    <div className="bg-white/[0.03] rounded-2xl p-6 shadow-2xl border border-white/10 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h3 className="text-xl font-medium text-white flex items-center gap-2">
          <span className="w-2 h-5 bg-emerald-500 rounded-full inline-block shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
          Diferença entre Juros Simples e Juros Compostos
        </h3>
        <p className="text-xs text-white/40 mt-1">
          Entenda por que os juros compostos criam um crescimento exponencial em prazos maiores.
        </p>
      </div>

      {/* Side-by-side Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Juros Simples */}
        <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-white/90 uppercase tracking-wider">
              Juros Simples
            </span>
            <span className="text-[11px] px-2.5 py-0.5 rounded bg-white/10 text-white/60 font-medium">
              Reta Linear
            </span>
          </div>
          <p className="text-xs text-white/60 leading-relaxed">
            Os juros incidem <strong>apenas sobre o valor inicial investido</strong>. Os rendimentos futuros não geram novos juros.
          </p>
          <ul className="text-xs text-white/50 space-y-1.5 pt-1">
            <li className="flex items-start gap-1.5">
              <span className="text-white/30 font-bold">•</span>
              Rendimento fixo constante mês a mês.
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-white/30 font-bold">•</span>
              Geralmente usado em cupons de títulos curtos ou desconto de duplicatas.
            </li>
          </ul>
        </div>

        {/* Juros Compostos */}
        <div className="p-5 rounded-xl bg-gradient-to-br from-emerald-950/40 via-emerald-900/20 to-transparent border border-emerald-500/30 space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-emerald-400 fill-emerald-400" />
              Juros Compostos
            </span>
            <span className="text-[11px] px-2.5 py-0.5 rounded bg-emerald-500 text-black font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]">
              Curva Exponencial
            </span>
          </div>
          <p className="text-xs text-white/70 leading-relaxed">
            Conhecido como <strong className="text-emerald-300">"Juros sobre Juros"</strong>. O rendimento de cada mês é somado ao montante e passa a render no mês seguinte.
          </p>
          <ul className="text-xs text-white/70 space-y-1.5 pt-1">
            <li className="flex items-start gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
              Efeito bola de neve: o dinheiro trabalha para você de forma acelerada.
            </li>
            <li className="flex items-start gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
              Usado em CDBs, Tesouro Direto, Fundos Imobiliários e Ações.
            </li>
          </ul>
        </div>
      </div>

      {/* Comparison Example Table */}
      <div>
        <h4 className="text-sm font-medium text-white/80 mb-2 flex items-center gap-1.5">
          <Scale className="w-4 h-4 text-emerald-400" />
          Exemplo de simulação no tempo (Aporte único de R$ 5.000 a 1% ao mês):
        </h4>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-xs text-left">
            <thead className="bg-white/[0.05] text-white/60 font-medium uppercase border-b border-white/10">
              <tr>
                <th scope="col" className="px-4 py-2.5">Prazo</th>
                <th scope="col" className="px-4 py-2.5 text-right">Juros Simples</th>
                <th scope="col" className="px-4 py-2.5 text-right font-bold text-emerald-400">
                  Juros Compostos
                </th>
                <th scope="col" className="px-4 py-2.5 text-right">Diferença a favor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              {COMPARISON_EXAMPLES.map((row) => (
                <tr key={row.years} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-2.5 font-semibold text-white">{row.years}</td>
                  <td className="px-4 py-2.5 text-right font-mono text-white/50">{row.simple}</td>
                  <td className="px-4 py-2.5 text-right font-mono font-bold text-emerald-400 bg-emerald-500/5">
                    {row.compound}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono font-semibold text-emerald-400">
                    {row.diff}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Current Simulation Advantage Banner */}
      {result && result.compoundAdvantage > 0 && (
        <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500 text-black font-bold rounded-lg shrink-0 shadow-[0_0_10px_rgba(16,185,129,0.3)]">
              <ArrowUpRight className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-emerald-400 text-sm">
                Sua simulação atual rendeu {formatCurrency(result.compoundAdvantage)} a mais!
              </div>
              <div className="text-white/60">
                Se usasse juros simples, você teria {formatCurrency(result.simpleFinalTotal)} ao invés de {formatCurrency(result.finalTotal)}.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
