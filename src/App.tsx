import React, { useState, useMemo } from 'react';
import { SimulationParams } from './types';
import { calculateSimulation } from './utils/calculator';
import { Header } from './components/Header';
import { CalculatorForm } from './components/CalculatorForm';
import { ResultSummaryCards } from './components/ResultSummaryCards';
import { EvolutionChart } from './components/EvolutionChart';
import { EvolutionTable } from './components/EvolutionTable';
import { SimpleVsCompound } from './components/SimpleVsCompound';
import { EducationalGuide } from './components/EducationalGuide';
import { Calculator, BarChart2, Table, HelpCircle, ArrowUp } from 'lucide-react';

const INITIAL_PARAMS: SimulationParams = {
  initialValue: 1000,
  monthlyValue: 1000,
  interestRate: 8,
  rateType: 'anual',
  period: 20,
  periodType: 'anos',
  inflationRate: 0,
};

export default function App() {
  const [params, setParams] = useState<SimulationParams>(INITIAL_PARAMS);
  const [activeTab, setActiveTab] = useState<'simulador' | 'tabela' | 'comparativo' | 'guia'>('simulador');

  // Compute simulation results reactively
  const simulationResult = useMemo(() => {
    return calculateSimulation(params);
  }, [params]);

  const handleReset = () => {
    setParams(INITIAL_PARAMS);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] font-sans selection:bg-emerald-500/30 selection:text-emerald-200 flex flex-col bg-[radial-gradient(circle_at_top_right,_#111111,_#050505)]">
      {/* Header */}
      <Header />

      {/* Main Navigation Tabs Bar */}
      <div className="bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-1 sm:space-x-4 overflow-x-auto py-2.5 scrollbar-none">
            <button
              onClick={() => {
                setActiveTab('simulador');
                scrollToSection('calculator-section');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'simulador'
                  ? 'bg-emerald-500 text-black font-bold shadow-[0_0_15px_rgba(16,185,129,0.25)]'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Calculator className="w-4 h-4" />
              Calculadora & Gráfico
            </button>

            <button
              onClick={() => {
                setActiveTab('tabela');
                scrollToSection('table-section');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'tabela'
                  ? 'bg-emerald-500 text-black font-bold shadow-[0_0_15px_rgba(16,185,129,0.25)]'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Table className="w-4 h-4" />
              Tabela de Evolução
            </button>

            <button
              onClick={() => {
                setActiveTab('comparativo');
                scrollToSection('comparative-section');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'comparativo'
                  ? 'bg-emerald-500 text-black font-bold shadow-[0_0_15px_rgba(16,185,129,0.25)]'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              Juros Simples vs. Compostos
            </button>

            <button
              onClick={() => {
                setActiveTab('guia');
                scrollToSection('guide-section');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'guia'
                  ? 'bg-emerald-500 text-black font-bold shadow-[0_0_15px_rgba(16,185,129,0.25)]'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              Passo a Passo & Dicas
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 flex-1 w-full">
        {/* Section 1: Form & Summary & Chart */}
        <div className="space-y-8">
          <CalculatorForm
            params={params}
            onChange={setParams}
            onCalculate={() => {
              scrollToSection('chart-section');
            }}
            onReset={handleReset}
          />

          <ResultSummaryCards result={simulationResult} />

          <EvolutionChart result={simulationResult} />
        </div>

        {/* Section 2: Detailed Evolution Table */}
        <div id="table-section">
          <EvolutionTable result={simulationResult} />
        </div>

        {/* Section 3: Simple vs Compound Comparison */}
        <div id="comparative-section">
          <SimpleVsCompound result={simulationResult} />
        </div>

        {/* Section 4: Educational Guide & Tips */}
        <div id="guide-section">
          <EducationalGuide />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] text-white/40 text-xs border-t border-white/10 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="font-bold text-white">Simulador de Juros Compostos</span> — Ferramenta inteligente de planejamento financeiro.
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-emerald-400 flex items-center gap-1 cursor-pointer transition-colors"
            >
              Voltar ao topo <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
