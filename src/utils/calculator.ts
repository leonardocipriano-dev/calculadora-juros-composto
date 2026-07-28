import {
  SimulationParams,
  SimulationResult,
  MonthData,
  YearlyData,
} from '../types';

/**
 * Calculates compound interest evolution month by month and compares with simple interest.
 */
export function calculateSimulation(params: SimulationParams): SimulationResult {
  const { initialValue, monthlyValue, interestRate, rateType, period, periodType, inflationRate = 0 } = params;

  // Convert period to total months
  const totalMonths = Math.max(1, Math.round(periodType === 'anos' ? period * 12 : period));

  // Convert interest rate to effective monthly rate decimal
  let effectiveMonthlyRate = 0;
  if (rateType === 'anual') {
    // Equivalent monthly compound rate: (1 + i_anual)^(1/12) - 1
    const annualDecimal = interestRate / 100;
    effectiveMonthlyRate = Math.pow(1 + annualDecimal, 1 / 12) - 1;
  } else {
    effectiveMonthlyRate = interestRate / 100;
  }

  // Monthly inflation decimal rate
  const monthlyInflationDecimal = Math.pow(1 + (inflationRate / 100), 1 / 12) - 1;

  const monthlyHistory: MonthData[] = [];

  // Month 0 (Start)
  let currentAccumulated = initialValue;
  let currentInvested = initialValue;
  let currentInterest = 0;

  let simpleAccumulated = initialValue;
  let simpleInterest = 0;

  monthlyHistory.push({
    month: 0,
    year: 0,
    monthInYear: 0,
    monthLabel: 'Início',
    yearLabel: 'Ano 0',
    interestOfMonth: 0,
    totalInvested: initialValue,
    totalInterest: 0,
    totalAccumulated: initialValue,
    realTotalAccumulated: initialValue,
    simpleInterestOfMonth: 0,
    simpleTotalInterest: 0,
    simpleTotalAccumulated: initialValue,
  });

  for (let m = 1; m <= totalMonths; m++) {
    const yearNumber = Math.ceil(m / 12);
    const monthInYear = ((m - 1) % 12) + 1;

    // Compound Interest Calculation
    const interestOfMonth = currentAccumulated * effectiveMonthlyRate;
    currentInterest += interestOfMonth;
    currentInvested += monthlyValue;
    currentAccumulated = currentAccumulated + interestOfMonth + monthlyValue;

    // Inflation adjustment factor: 1 / (1 + i_inf)^m
    const inflationFactor = Math.pow(1 + monthlyInflationDecimal, m);
    const realTotalAccumulated = currentAccumulated / inflationFactor;

    // Simple Interest Calculation
    // In simple interest, interest for this month applies to initial amount + prior monthly deposits
    const simpleInterestOfMonth = (initialValue + (m - 1) * monthlyValue) * effectiveMonthlyRate;
    simpleInterest += simpleInterestOfMonth;
    simpleAccumulated = currentInvested + simpleInterest;

    monthlyHistory.push({
      month: m,
      year: yearNumber,
      monthInYear,
      monthLabel: `Mês ${m}`,
      yearLabel: `Ano ${yearNumber}`,
      interestOfMonth,
      totalInvested: currentInvested,
      totalInterest: currentInterest,
      totalAccumulated: currentAccumulated,
      realTotalAccumulated,
      simpleInterestOfMonth,
      simpleTotalInterest: simpleInterest,
      simpleTotalAccumulated: simpleAccumulated,
    });
  }

  // Generate Yearly aggregate data
  const yearlyHistory: YearlyData[] = [];
  const totalYears = Math.ceil(totalMonths / 12);

  for (let y = 1; y <= totalYears; y++) {
    const targetMonth = Math.min(y * 12, totalMonths);
    const monthData = monthlyHistory[targetMonth];

    // Calculate total interest produced strictly in this year
    const startMonth = (y - 1) * 12;
    const startInterest = monthlyHistory[startMonth] ? monthlyHistory[startMonth].totalInterest : 0;
    const interestOfYear = monthData.totalInterest - startInterest;

    yearlyHistory.push({
      year: y,
      yearLabel: `Ano ${y}`,
      interestOfYear,
      totalInvested: monthData.totalInvested,
      totalInterest: monthData.totalInterest,
      totalAccumulated: monthData.totalAccumulated,
      simpleTotalAccumulated: monthData.simpleTotalAccumulated,
    });
  }

  const finalTotal = currentAccumulated;
  const totalInvested = currentInvested;
  const totalInterest = currentInterest;
  const interestPercentage = finalTotal > 0 ? (totalInterest / finalTotal) * 100 : 0;
  const investedPercentage = finalTotal > 0 ? (totalInvested / finalTotal) * 100 : 0;

  const simpleFinalTotal = simpleAccumulated;
  const simpleTotalInterest = simpleInterest;
  const compoundAdvantage = finalTotal - simpleFinalTotal;

  return {
    params,
    totalMonths,
    effectiveMonthlyRate,
    finalTotal,
    totalInvested,
    totalInterest,
    interestPercentage,
    investedPercentage,
    monthlyHistory,
    yearlyHistory,
    simpleFinalTotal,
    simpleTotalInterest,
    compoundAdvantage,
  };
}

/**
 * Format number as Brazilian Real currency (R$ 1.234,56)
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Format decimal as percentage (e.g., 0.85% or 8,50%)
 */
export function formatPercent(value: number, decimals: number = 2): string {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value) + '%';
}

/**
 * Format compact currency for charts (e.g. R$ 573 mil or R$ 1,2 M)
 */
export function formatCompactCurrency(value: number): string {
  if (Math.abs(value) >= 1_000_000) {
    return `R$ ${(value / 1_000_000).toFixed(1).replace('.', ',')} M`;
  }
  if (Math.abs(value) >= 1_000) {
    return `R$ ${(value / 1_000).toFixed(0)} mil`;
  }
  return `R$ ${value.toFixed(0)}`;
}

/**
 * Download CSV file of simulation evolution
 */
export function exportToCSV(result: SimulationResult, view: 'meses' | 'anos' = 'meses') {
  const headers = ['Mês/Ano', 'Juros no Período (R$)', 'Total Investido (R$)', 'Total em Juros (R$)', 'Total Acumulado (R$)'];
  
  let rows: string[][] = [];

  if (view === 'meses') {
    rows = result.monthlyHistory.map((item) => [
      `Mês ${item.month} (${item.yearLabel})`,
      item.interestOfMonth.toFixed(2).replace('.', ','),
      item.totalInvested.toFixed(2).replace('.', ','),
      item.totalInterest.toFixed(2).replace('.', ','),
      item.totalAccumulated.toFixed(2).replace('.', ','),
    ]);
  } else {
    rows = result.yearlyHistory.map((item) => [
      item.yearLabel,
      item.interestOfYear.toFixed(2).replace('.', ','),
      item.totalInvested.toFixed(2).replace('.', ','),
      item.totalInterest.toFixed(2).replace('.', ','),
      item.totalAccumulated.toFixed(2).replace('.', ','),
    ]);
  }

  const csvContent =
    'data:text/csv;charset=utf-8,\uFEFF' +
    [headers.join(';'), ...rows.map((e) => e.join(';'))].join('\n');

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `simulacao_juros_compostos_${view}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
