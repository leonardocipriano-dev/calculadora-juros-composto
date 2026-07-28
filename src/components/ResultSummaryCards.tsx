import React from 'react';
import { SimulationResult } from '../types';
import { formatCurrency, formatPercent, exportToCSV } from '../utils/calculator';
import { PiggyBank, Flame, TrendingUp, Award, ArrowUpRight, Download, Printer } from 'lucide-react';

interface ResultSummaryCardsProps {
  result: SimulationResult;
}

export const ResultSummaryCards: React.FC<ResultSummaryCardsProps> = ({ result }) => {
  const {
    finalTotal,
    totalInvested,
    totalInterest,
    interestPercentage,
    investedPercentage,
    compoundAdvantage,
  } = result;

  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-medium text-white flex items-center gap-2">
            <span className="w-2 h-5 bg-emerald-500 rounded-full inline-block shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
            Resultado da Simulação
          </h3>
          <span className="text-xs font-semibold px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">
            Prazo: {result.totalMonths} meses ({ (result.totalMonths / 12).toFixed(1).replace('.0', '') } anos)
          </span>
        </div>

        {/* Quick Action Download Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => exportToCSV(result, 'meses')}
            className="px-3.5 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-xl border border-emerald-500/30 flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(16,185,129,0.15)] cursor-pointer"
            title="Baixar a simulação completa em Excel/CSV"
          >
            <Download className="w-4 h-4" />
            <span>Baixar Planilha (CSV)</span>
          </button>

          <button
            type="button"
            onClick={handlePrintPDF}
            className="px-3.5 py-2 bg-white/5 hover:bg-white/10 text-white/80 text-xs font-semibold rounded-xl border border-white/10 flex items-center gap-1.5 transition-all cursor-pointer"
            title="Salvar ou Imprimir Relatório em PDF"
          >
            <Printer className="w-4 h-4" />
            <span>Salvar em PDF</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Valor Total Final (Montante) */}
        <div className="bg-gradient-to-br from-emerald-950/80 via-emerald-900/40 to-zinc-900 text-white rounded-2xl p-6 shadow-2xl border border-emerald-500/30 relative overflow-hidden flex flex-col justify-between shadow-[0_0_30px_rgba(16,185,129,0.12)]">
          <div className="absolute -right-4 -bottom-4 opacity-10 pointer-events-none">
            <TrendingUp className="w-32 h-32 text-emerald-400" />
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-emerald-400 mb-1 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-emerald-400" />
              Valor total final
            </div>
            <div className="text-3xl sm:text-4xl font-bold tracking-tight mt-1 text-white">
              {formatCurrency(finalTotal)}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-emerald-500/20 flex items-center justify-between text-xs text-white/60">
            <span>Rendimento multiplicador:</span>
            <span className="font-bold text-emerald-300 bg-emerald-950/90 px-2 py-0.5 rounded border border-emerald-500/30">
              {(finalTotal / (totalInvested || 1)).toFixed(2)}x o investido
            </span>
          </div>
        </div>

        {/* Card 2: Valor Total Investido */}
        <div className="bg-white/[0.03] rounded-2xl p-6 shadow-xl border border-white/10 flex flex-col justify-between hover:border-white/20 transition-colors">
          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-white/50 mb-1 flex items-center gap-1.5">
              <PiggyBank className="w-4 h-4 text-white/60" />
              Valor total investido
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
              {formatCurrency(totalInvested)}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/40">
            <span>Representa do total:</span>
            <span className="font-bold text-white/80 bg-white/10 px-2 py-0.5 rounded">
              {formatPercent(investedPercentage, 1)}
            </span>
          </div>
        </div>

        {/* Card 3: Total em Juros */}
        <div className="bg-white/[0.03] rounded-2xl p-6 shadow-xl border border-white/10 flex flex-col justify-between hover:border-white/20 transition-colors">
          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-emerald-400 mb-1 flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-emerald-400" />
              Total em juros
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-emerald-400 tracking-tight mt-1">
              {formatCurrency(totalInterest)}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/40">
            <span>Rendimento dos juros:</span>
            <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              +{formatPercent(interestPercentage, 1)}
            </span>
          </div>
        </div>
      </div>

      {/* Visual Composition Progress Bar */}
      <div className="bg-white/[0.02] p-4 rounded-xl border border-white/10 space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-white/60 flex items-center gap-1.5">
            <span className="w-3 h-3 bg-white/30 rounded-sm inline-block"></span>
            Total Investido ({formatCurrency(totalInvested)})
          </span>
          <span className="text-emerald-400 flex items-center gap-1.5">
            <span className="w-3 h-3 bg-emerald-500 rounded-sm inline-block shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
            Juros Acumulados ({formatCurrency(totalInterest)})
          </span>
        </div>

        <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden flex">
          <div
            style={{ width: `${Math.min(100, Math.max(0, investedPercentage))}%` }}
            className="bg-white/20 h-full transition-all duration-500"
            title={`Investido: ${formatPercent(investedPercentage)}`}
          />
          <div
            style={{ width: `${Math.min(100, Math.max(0, interestPercentage))}%` }}
            className="bg-emerald-500 h-full transition-all duration-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]"
            title={`Juros: ${formatPercent(interestPercentage)}`}
          />
        </div>

        {compoundAdvantage > 0 && (
          <div className="mt-2 text-xs text-white/50 flex items-center justify-between flex-wrap gap-1 pt-2 border-t border-white/10">
            <span className="flex items-center gap-1">
              <ArrowUpRight className="w-4 h-4 text-emerald-400" />
              Ganho adicional em relação aos <strong>Juros Simples</strong>:
            </span>
            <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              +{formatCurrency(compoundAdvantage)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
