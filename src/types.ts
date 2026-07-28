export type RateType = 'mensal' | 'anual';
export type PeriodType = 'anos' | 'meses';
export type ViewFrequency = 'meses' | 'anos';
export type ChartType = 'area' | 'line' | 'bar';

export interface SimulationParams {
  initialValue: number;
  monthlyValue: number;
  interestRate: number;
  rateType: RateType;
  period: number;
  periodType: PeriodType;
  inflationRate?: number; // Optional annual inflation adjustment
}

export interface MonthData {
  month: number;
  year: number;
  monthInYear: number;
  monthLabel: string;
  yearLabel: string;
  
  // Compound interest stats
  interestOfMonth: number;
  totalInvested: number;
  totalInterest: number;
  totalAccumulated: number;
  realTotalAccumulated?: number; // Inflation adjusted

  // Simple interest stats for comparison
  simpleInterestOfMonth: number;
  simpleTotalInterest: number;
  simpleTotalAccumulated: number;
}

export interface YearlyData {
  year: number;
  yearLabel: string;
  interestOfYear: number;
  totalInvested: number;
  totalInterest: number;
  totalAccumulated: number;
  simpleTotalAccumulated: number;
}

export interface SimulationResult {
  params: SimulationParams;
  totalMonths: number;
  effectiveMonthlyRate: number;
  finalTotal: number;
  totalInvested: number;
  totalInterest: number;
  interestPercentage: number;
  investedPercentage: number;
  monthlyHistory: MonthData[];
  yearlyHistory: YearlyData[];
  
  // Simple interest comparison
  simpleFinalTotal: number;
  simpleTotalInterest: number;
  compoundAdvantage: number;
}

export interface Preset {
  id: string;
  name: string;
  description: string;
  initialValue: number;
  monthlyValue: number;
  interestRate: number;
  rateType: RateType;
  period: number;
  periodType: PeriodType;
}
