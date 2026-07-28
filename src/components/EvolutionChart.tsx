import React, { useState, useMemo } from 'react';
import { SimulationResult, ViewFrequency, ChartType } from '../types';
import { formatCurrency, formatCompactCurrency } from '../utils/calculator';
import {
  ResponsiveContainer,
  ComposedChart,
  LineChart,
  AreaChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { BarChart3, LineChart as LineIcon, AreaChart as AreaIcon, Calendar } from 'lucide-react';

interface EvolutionChartProps {
  result: SimulationResult;
}

export const EvolutionChart: React.FC<EvolutionChartProps> = ({ result }) => {
  const [frequency, setFrequency] = useState<ViewFrequency>(
    result.totalMonths > 36 ? 'anos' : 'meses'
  );
  const [chartType, setChartType] = useState<ChartType>('line');
  const [showSimpleInterest, setShowSimpleInterest] = useState(false);

  // Prepare chart data based on frequency selection
  const chartData = useMemo(() => {
    if (frequency === 'anos') {
      return result.yearlyHistory.map((item) => ({
        label: item.yearLabel,
        rawIndex: item.year,
        totalInvested: item.totalInvested,
        totalInterest: item.totalInterest,
        totalAccumulated: item.totalAccumulated,
        simpleTotalAccumulated: item.simpleTotalAccumulated,
      }));
    }

    // For monthly view, sample points if total months > 60 to prevent overcrowded axes
    const history = result.monthlyHistory;
    const step = history.length > 120 ? 12 : history.length > 60 ? 6 : history.length > 36 ? 3 : 1;

    return history
      .filter((_, idx) => idx % step === 0 || idx === history.length - 1)
      .map((item) => ({
        label: item.month === 0 ? 'Início' : `Mês ${item.month}`,
        rawIndex: item.month,
        totalInvested: item.totalInvested,
        totalInterest: item.totalInterest,
        totalAccumulated: item.totalAccumulated,
        simpleTotalAccumulated: item.simpleTotalAccumulated,
      }));
  }, [result, frequency]);

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#0a0a0a] text-white p-3.5 rounded-xl shadow-2xl border border-white/15 text-xs space-y-2 z-50">
          <p className="font-semibold border-b border-white/10 pb-1.5 text-white/80">
            {label}
          </p>
          <div className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-white/60">
              <span className="w-2.5 h-2.5 bg-white/40 rounded-full inline-block"></span>
              Valor Investido:
            </span>
            <span className="font-semibold text-white">
              {formatCurrency(data.totalInvested)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full inline-block shadow-[0_0_6px_rgba(16,185,129,0.6)]"></span>
              Total em Juros:
            </span>
            <span className="font-semibold text-emerald-400">
              {formatCurrency(data.totalInterest)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 pt-1.5 border-t border-white/10">
            <span className="font-medium text-white/80">Total Acumulado:</span>
            <span className="font-bold text-emerald-400 text-sm">
              {formatCurrency(data.totalAccumulated)}
            </span>
          </div>
          {showSimpleInterest && (
            <div className="flex items-center justify-between gap-4 text-sky-400 pt-1 border-t border-white/10">
              <span>Juros Simples:</span>
              <span className="font-semibold">
                {formatCurrency(data.simpleTotalAccumulated)}
              </span>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div id="chart-section" className="bg-white/[0.03] rounded-2xl p-6 shadow-2xl border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <h3 className="text-xl font-medium text-white flex items-center gap-2">
            <span className="w-2 h-5 bg-emerald-500 rounded-full inline-block shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
            Gráfico de Evolução do Patrimônio
          </h3>
          <p className="text-xs text-white/40 mt-0.5">
            Acompanhe a trajetória de crescimento exponencial do seu patrimônio
          </p>
        </div>

        {/* View Controls */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Frequency selector */}
          <div className="bg-white/5 p-1 rounded-xl border border-white/10 flex items-center gap-1">
            <button
              type="button"
              onClick={() => setFrequency('meses')}
              className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                frequency === 'meses'
                  ? 'bg-emerald-500 text-black font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Meses
            </button>
            <button
              type="button"
              onClick={() => setFrequency('anos')}
              className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                frequency === 'anos'
                  ? 'bg-emerald-500 text-black font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Anos
            </button>
          </div>

          {/* Chart type selector */}
          <div className="bg-white/5 p-1 rounded-xl border border-white/10 flex items-center gap-1">
            <button
              type="button"
              onClick={() => setChartType('line')}
              title="Gráfico de Linhas"
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                chartType === 'line'
                  ? 'bg-emerald-500 text-black font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              <LineIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setChartType('area')}
              title="Gráfico de Área"
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                chartType === 'area'
                  ? 'bg-emerald-500 text-black font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              <AreaIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Simple Interest Overlay Toggle */}
          <button
            type="button"
            onClick={() => setShowSimpleInterest(!showSimpleInterest)}
            className={`px-3 py-1.5 rounded-xl font-semibold border transition-all cursor-pointer ${
              showSimpleInterest
                ? 'bg-sky-500/10 text-sky-400 border-sky-500/30'
                : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'
            }`}
          >
            {showSimpleInterest ? '✓ Comparando c/ Juros Simples' : '+ Comparar Juros Simples'}
          </button>
        </div>
      </div>

      {/* Recharts Chart Container */}
      <div className="h-80 sm:h-96 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
              <defs>
                <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffffff" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#ffffff" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.15} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" vertical={false} />
              <XAxis
                dataKey="label"
                stroke="rgba(255, 255, 255, 0.4)"
                fontSize={11}
                tickLine={false}
                axisLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
              />
              <YAxis
                stroke="rgba(255, 255, 255, 0.4)"
                fontSize={11}
                tickLine={false}
                axisLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
                tickFormatter={(val) => formatCompactCurrency(val)}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="top"
                align="center"
                height={36}
                formatter={(value) => (
                  <span className="text-xs font-medium text-white/70">{value}</span>
                )}
              />
              <Area
                type="monotone"
                dataKey="totalInvested"
                name="Valor Investido"
                stackId="1"
                stroke="rgba(255, 255, 255, 0.4)"
                fill="url(#colorInvested)"
              />
              <Area
                type="monotone"
                dataKey="totalInterest"
                name="Total em Juros"
                stackId="1"
                stroke="#10b981"
                fill="url(#colorInterest)"
              />
              {showSimpleInterest && (
                <Line
                  type="monotone"
                  dataKey="simpleTotalAccumulated"
                  name="Juros Simples"
                  stroke="#38bdf8"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={false}
                />
              )}
            </AreaChart>
          ) : (
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" vertical={false} />
              <XAxis
                dataKey="label"
                stroke="rgba(255, 255, 255, 0.4)"
                fontSize={11}
                tickLine={false}
                axisLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
              />
              <YAxis
                stroke="rgba(255, 255, 255, 0.4)"
                fontSize={11}
                tickLine={false}
                axisLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
                tickFormatter={(val) => formatCompactCurrency(val)}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="top"
                align="center"
                height={36}
                formatter={(value) => (
                  <span className="text-xs font-medium text-white/70">{value}</span>
                )}
              />
              <Line
                type="monotone"
                dataKey="totalAccumulated"
                name="Montante Total (Juros Compostos)"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ r: 3, fill: '#10b981', strokeWidth: 1 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="totalInvested"
                name="Valor Investido"
                stroke="rgba(255, 255, 255, 0.6)"
                strokeWidth={2}
                dot={{ r: 2.5, fill: '#ffffff' }}
              />
              {showSimpleInterest && (
                <Line
                  type="monotone"
                  dataKey="simpleTotalAccumulated"
                  name="Juros Simples"
                  stroke="#38bdf8"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={{ r: 2, fill: '#38bdf8' }}
                />
              )}
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
