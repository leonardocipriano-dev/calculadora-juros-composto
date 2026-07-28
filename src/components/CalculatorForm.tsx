import React, { useState } from 'react';
import { SimulationParams, Preset } from '../types';
import { DEFAULT_PRESETS } from '../data/guideContent';
import { RotateCcw, Calculator as CalcIcon, Sparkles, SlidersHorizontal, Info } from 'lucide-react';

interface CalculatorFormProps {
  params: SimulationParams;
  onChange: (newParams: SimulationParams) => void;
  onCalculate: () => void;
  onReset: () => void;
}

export const CalculatorForm: React.FC<CalculatorFormProps> = ({
  params,
  onChange,
  onCalculate,
  onReset,
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleParamChange = <K extends keyof SimulationParams>(
    key: K,
    value: SimulationParams[K]
  ) => {
    onChange({
      ...params,
      [key]: value,
    });
  };

  const applyPreset = (preset: Preset) => {
    onChange({
      initialValue: preset.initialValue,
      monthlyValue: preset.monthlyValue,
      interestRate: preset.interestRate,
      rateType: preset.rateType,
      period: preset.period,
      periodType: preset.periodType,
      inflationRate: params.inflationRate,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate();
  };

  return (
    <div id="calculator-section" className="bg-white/[0.03] rounded-2xl shadow-2xl border border-white/10 overflow-hidden">
      <div className="bg-white/[0.02] border-b border-white/10 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-medium text-white flex items-center gap-2">
            <span className="w-2 h-5 bg-emerald-500 rounded-full inline-block shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
            Simulador de Juros Compostos
          </h2>
          <p className="text-xs text-white/40 mt-0.5">
            Preencha os dados abaixo para calcular a projeção de rendimento acumulado
          </p>
        </div>

        {/* Preset selector pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <span className="text-xs font-semibold text-white/40 whitespace-nowrap flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            Exemplos:
          </span>
          {DEFAULT_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              className="px-2.5 py-1 text-xs font-medium rounded-lg bg-white/5 hover:bg-emerald-500/10 hover:text-emerald-400 border border-white/10 hover:border-emerald-500/30 text-white/70 transition-colors whitespace-nowrap cursor-pointer"
              title={p.description}
            >
              {p.name.split('(')[0].trim()}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Valor Inicial */}
          <div>
            <label className="block text-[11px] font-medium text-white/50 uppercase tracking-wider mb-2 ml-0.5">
              Valor inicial
            </label>
            <div className="relative rounded-lg flex">
              <span className="inline-flex items-center px-3.5 rounded-l-lg border border-r-0 border-white/10 bg-white/5 text-white/40 text-sm font-semibold">
                R$
              </span>
              <input
                type="number"
                min="0"
                step="any"
                value={params.initialValue === 0 ? '' : params.initialValue}
                onChange={(e) =>
                  handleParamChange('initialValue', Math.max(0, parseFloat(e.target.value) || 0))
                }
                placeholder="0,00"
                className="block w-full min-w-0 rounded-none rounded-r-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-white text-base font-semibold focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60 outline-none transition-colors"
              />
            </div>
            <span className="text-[11px] text-white/30 mt-1 block">
              Montante depositado logo no início
            </span>
          </div>

          {/* Valor Mensal */}
          <div>
            <label className="block text-[11px] font-medium text-white/50 uppercase tracking-wider mb-2 ml-0.5">
              Valor mensal (aporte)
            </label>
            <div className="relative rounded-lg flex">
              <span className="inline-flex items-center px-3.5 rounded-l-lg border border-r-0 border-white/10 bg-white/5 text-white/40 text-sm font-semibold">
                R$
              </span>
              <input
                type="number"
                min="0"
                step="any"
                value={params.monthlyValue === 0 ? '' : params.monthlyValue}
                onChange={(e) =>
                  handleParamChange('monthlyValue', Math.max(0, parseFloat(e.target.value) || 0))
                }
                placeholder="0,00"
                className="block w-full min-w-0 rounded-none rounded-r-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-white text-base font-semibold focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60 outline-none transition-colors"
              />
            </div>
            <span className="text-[11px] text-white/30 mt-1 block">
              Valor investido recorrentemente todos os meses
            </span>
          </div>

          {/* Taxa de Juros */}
          <div>
            <label className="block text-[11px] font-medium text-white/50 uppercase tracking-wider mb-2 ml-0.5">
              Taxa de juros
            </label>
            <div className="relative rounded-lg flex">
              <span className="inline-flex items-center px-3.5 rounded-l-lg border border-r-0 border-white/10 bg-white/5 text-white/40 text-sm font-semibold">
                %
              </span>
              <input
                type="number"
                min="0"
                step="any"
                value={params.interestRate === 0 ? '' : params.interestRate}
                onChange={(e) =>
                  handleParamChange('interestRate', Math.max(0, parseFloat(e.target.value) || 0))
                }
                placeholder="0.00"
                className="block w-full min-w-0 border border-r-0 border-white/10 bg-white/5 px-3.5 py-2.5 text-white text-base font-semibold focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60 outline-none transition-colors"
              />
              <select
                value={params.rateType}
                onChange={(e) => handleParamChange('rateType', e.target.value as 'mensal' | 'anual')}
                className="rounded-r-lg border border-white/10 bg-[#0a0a0a] px-3 py-2.5 text-white/80 text-xs font-medium focus:border-emerald-500/60 outline-none cursor-pointer"
              >
                <option value="anual">anual (% a.a.)</option>
                <option value="mensal">mensal (% a.m.)</option>
              </select>
            </div>
            <span className="text-[11px] text-white/30 mt-1 block">
              Rentabilidade estimada do ativo
            </span>
          </div>

          {/* Período */}
          <div>
            <label className="block text-[11px] font-medium text-white/50 uppercase tracking-wider mb-2 ml-0.5">
              Período de investimento
            </label>
            <div className="relative rounded-lg flex">
              <input
                type="number"
                min="1"
                max="1000"
                value={params.period === 0 ? '' : params.period}
                onChange={(e) =>
                  handleParamChange('period', Math.max(1, parseInt(e.target.value, 10) || 1))
                }
                placeholder="1"
                className="block w-full min-w-0 rounded-l-lg border border-r-0 border-white/10 bg-white/5 px-3.5 py-2.5 text-white text-base font-semibold focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/60 outline-none transition-colors"
              />
              <select
                value={params.periodType}
                onChange={(e) => handleParamChange('periodType', e.target.value as 'anos' | 'meses')}
                className="rounded-r-lg border border-white/10 bg-[#0a0a0a] px-4 py-2.5 text-white/80 text-xs font-medium focus:border-emerald-500/60 outline-none cursor-pointer"
              >
                <option value="anos">ano(s)</option>
                <option value="meses">mês(es)</option>
              </select>
            </div>
            <span className="text-[11px] text-white/30 mt-1 block">
              Duração total do investimento
            </span>
          </div>
        </div>

        {/* Advanced Options Accordion */}
        <div className="mt-4 pt-4 border-t border-white/10">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60 hover:text-emerald-400 transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            {showAdvanced ? 'Ocultar opções avançadas' : 'Opções avançadas (Ajuste por Inflação)'}
          </button>

          {showAdvanced && (
            <div className="mt-3 p-4 bg-white/[0.02] rounded-xl border border-white/10 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-white/60 mb-1.5">
                  Taxa de Inflação Estimada (% a.a.)
                </label>
                <div className="relative rounded-lg flex">
                  <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-white/10 bg-white/5 text-white/40 text-xs font-semibold">
                    %
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={params.inflationRate || 0}
                    onChange={(e) =>
                      handleParamChange('inflationRate', Math.max(0, parseFloat(e.target.value) || 0))
                    }
                    placeholder="4.5"
                    className="block w-full rounded-r-lg border border-white/10 bg-white/5 px-3 py-1.5 text-white text-sm font-medium focus:border-emerald-500/60 outline-none"
                  />
                </div>
                <span className="text-[11px] text-white/40 mt-1 flex items-center gap-1">
                  <Info className="w-3 h-3 text-white/30" />
                  Calcula o poder de compra real descontando a inflação acumulada.
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="px-8 py-3 bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-black font-bold text-sm rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.25)] transition-all flex items-center gap-2 cursor-pointer"
            >
              <CalcIcon className="w-4 h-4" />
              Calcular
            </button>

            <button
              type="button"
              onClick={onReset}
              className="px-5 py-3 bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 font-semibold text-sm rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Limpar
            </button>
          </div>

          <div className="text-xs text-white/30 italic">
            *Atualização em tempo real ao modificar os valores.
          </div>
        </div>
      </form>
    </div>
  );
};
