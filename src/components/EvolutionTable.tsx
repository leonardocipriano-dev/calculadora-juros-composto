import React, { useState, useMemo } from 'react';
import { SimulationResult, ViewFrequency } from '../types';
import { formatCurrency, exportToCSV } from '../utils/calculator';
import { Download, Search, ChevronLeft, ChevronRight, Copy, Check, Table as TableIcon } from 'lucide-react';

interface EvolutionTableProps {
  result: SimulationResult;
}

export const EvolutionTable: React.FC<EvolutionTableProps> = ({ result }) => {
  const [frequency, setFrequency] = useState<ViewFrequency>('meses');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [copied, setCopied] = useState(false);
  const pageSize = 12; // 12 rows per page

  // Filter rows based on frequency and search term
  const filteredData = useMemo(() => {
    if (frequency === 'anos') {
      return result.yearlyHistory
        .map((item) => ({
          periodLabel: item.yearLabel,
          periodNumber: item.year,
          interestInPeriod: item.interestOfYear,
          totalInvested: item.totalInvested,
          totalInterest: item.totalInterest,
          totalAccumulated: item.totalAccumulated,
        }))
        .filter((item) =>
          item.periodLabel.toLowerCase().includes(searchTerm.toLowerCase())
        );
    } else {
      return result.monthlyHistory
        .map((item) => ({
          periodLabel: item.month === 0 ? 'Mês 0 (Início)' : `Mês ${item.month}`,
          periodNumber: item.month,
          interestInPeriod: item.interestOfMonth,
          totalInvested: item.totalInvested,
          totalInterest: item.totalInterest,
          totalAccumulated: item.totalAccumulated,
        }))
        .filter((item) =>
          item.periodLabel.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
  }, [result, frequency, searchTerm]);

  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  const handleCopy = () => {
    const headers = 'Período\tJuros (R$)\tTotal Investido (R$)\tTotal Juros (R$)\tTotal Acumulado (R$)\n';
    const rows = filteredData
      .map(
        (r) =>
          `${r.periodLabel}\t${r.interestInPeriod.toFixed(2)}\t${r.totalInvested.toFixed(
            2
          )}\t${r.totalInterest.toFixed(2)}\t${r.totalAccumulated.toFixed(2)}`
      )
      .join('\n');

    navigator.clipboard.writeText(headers + rows);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="table-section" className="bg-white/[0.03] rounded-2xl p-6 shadow-2xl border border-white/10 space-y-4">
      {/* Table Header Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h3 className="text-xl font-medium text-white flex items-center gap-2">
            <span className="w-2 h-5 bg-emerald-500 rounded-full inline-block shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
            Tabela Detalhada de Evolução
          </h3>
          <p className="text-xs text-white/40 mt-0.5">
            Detalhamento mês a mês ou ano a ano do rendimento dos juros
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Frequency toggle */}
          <div className="bg-white/5 p-1 rounded-xl border border-white/10 flex items-center">
            <button
              type="button"
              onClick={() => {
                setFrequency('meses');
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                frequency === 'meses'
                  ? 'bg-emerald-500 text-black font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Visão Mensal
            </button>
            <button
              type="button"
              onClick={() => {
                setFrequency('anos');
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                frequency === 'anos'
                  ? 'bg-emerald-500 text-black font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Visão Anual
            </button>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-white/40 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar mês/ano..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-8 pr-3 py-1.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-white/20 focus:border-emerald-500/60 outline-none w-32 sm:w-40"
            />
          </div>

          {/* Copy Button */}
          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white/80 font-semibold rounded-xl border border-white/10 flex items-center gap-1 cursor-pointer transition-colors"
            title="Copiar dados da tabela"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copiado!' : 'Copiar'}</span>
          </button>

          {/* Export CSV */}
          <button
            type="button"
            onClick={() => exportToCSV(result, frequency)}
            className="px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold rounded-xl border border-emerald-500/30 flex items-center gap-1 cursor-pointer transition-colors"
            title="Baixar em formato CSV / Excel"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Exportar CSV</span>
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-white/[0.05] border-b border-white/10 text-white/60 font-medium uppercase tracking-wider sticky top-0">
            <tr>
              <th scope="col" className="px-4 py-3 text-left">
                {frequency === 'anos' ? 'Ano' : 'Mês'}
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Juros no Período
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Total Investido
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Total Juros
              </th>
              <th scope="col" className="px-4 py-3 text-right text-emerald-400 font-bold">
                Total Acumulado
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/5 text-white/80">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-white/40 italic">
                  Nenhum registro encontrado para a busca.
                </td>
              </tr>
            ) : (
              paginatedData.map((row, idx) => (
                <tr
                  key={row.periodLabel}
                  className={`hover:bg-emerald-500/[0.04] transition-colors ${
                    idx % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.01]'
                  }`}
                >
                  <td className="px-4 py-3 font-medium text-white/90 whitespace-nowrap">
                    {row.periodLabel}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-emerald-400 font-medium">
                    {formatCurrency(row.interestInPeriod)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-white/50">
                    {formatCurrency(row.totalInvested)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-emerald-400 font-semibold">
                    {formatCurrency(row.totalInterest)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-bold text-white bg-white/[0.02]">
                    {formatCurrency(row.totalAccumulated)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40 pt-2">
          <div>
            Exibindo { (currentPage - 1) * pageSize + 1 } a{' '}
            { Math.min(currentPage * pageSize, filteredData.length) } de{' '}
            { filteredData.length } registros
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              className="p-1.5 rounded-lg border border-white/10 bg-white/5 disabled:opacity-30 hover:bg-white/10 text-white/80 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="px-3 py-1 font-semibold text-white/70">
              Página {currentPage} de {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              className="p-1.5 rounded-lg border border-white/10 bg-white/5 disabled:opacity-30 hover:bg-white/10 text-white/80 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
