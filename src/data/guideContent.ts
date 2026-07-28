import { Preset } from '../types';

export interface GuideStep {
  step: number;
  title: string;
  description: string;
  iconName: string;
}

export const GUIDE_STEPS: GuideStep[] = [
  {
    step: 1,
    title: 'Valor Inicial',
    description: 'Preencha com a quantia ou reserva que você possui disponível para iniciar o investimento.',
    iconName: 'Wallet',
  },
  {
    step: 2,
    title: 'Aporte Mensal',
    description: 'Informe o valor fixo que você pretende guardar e aplicar mensalmente do seu orçamento.',
    iconName: 'CalendarCheck',
  },
  {
    step: 3,
    title: 'Taxa de Juros',
    description: 'Defina o rendimento esperado (% ao mês ou % ao ano) de acordo com o ativo de renda fixa ou variável.',
    iconName: 'TrendingUp',
  },
  {
    step: 4,
    title: 'Período de Tempo',
    description: 'Indique a duração do investimento escolhendo se o prazo será contado em anos ou meses.',
    iconName: 'Clock',
  },
  {
    step: 5,
    title: 'Resultado & Gráfico',
    description: 'Clique em "Calcular" para gerar o gráfico interativo de evolução e a tabela completa detalhada.',
    iconName: 'PieChart',
  },
];

export const COMPARISON_EXAMPLES = [
  { years: '1 ano', simple: 'R$ 5.600,00', compound: 'R$ 5.634,13', diff: '+ R$ 34,13' },
  { years: '5 anos', simple: 'R$ 8.000,00', compound: 'R$ 9.083,48', diff: '+ R$ 1.083,48' },
  { years: '10 anos', simple: 'R$ 11.000,00', compound: 'R$ 16.501,93', diff: '+ R$ 5.501,93' },
  { years: '20 anos', simple: 'R$ 17.000,00', compound: 'R$ 54.462,77', diff: '+ R$ 37.462,77' },
  { years: '30 anos', simple: 'R$ 23.000,00', compound: 'R$ 179.748,21', diff: '+ R$ 156.748,21' },
];

export const DEFAULT_PRESETS: Preset[] = [
  {
    id: 'referencia',
    name: 'Exemplo do Guia (20 anos a 8% a.a.)',
    description: 'R$ 1.000 iniciais + R$ 1.000/mês por 20 anos a 8% ao ano.',
    initialValue: 1000,
    monthlyValue: 1000,
    interestRate: 8,
    rateType: 'anual',
    period: 20,
    periodType: 'anos',
  },
  {
    id: 'independencia',
    name: 'Independência Financeira (30 anos)',
    description: 'R$ 5.000 iniciais + R$ 1.500/mês a 10% ao ano.',
    initialValue: 5000,
    monthlyValue: 1500,
    interestRate: 10,
    rateType: 'anual',
    period: 30,
    periodType: 'anos',
  },
  {
    id: 'reserva',
    name: 'Reserva de Emergência (2 anos)',
    description: 'R$ 2.000 iniciais + R$ 500/mês a 1% ao mês.',
    initialValue: 2000,
    monthlyValue: 500,
    interestRate: 1,
    rateType: 'mensal',
    period: 24,
    periodType: 'meses',
  },
  {
    id: 'primeiro_milhao',
    name: 'Busca do 1º Milhão (15 anos)',
    description: 'R$ 10.000 iniciais + R$ 2.500/mês a 0.85% ao mês.',
    initialValue: 10000,
    monthlyValue: 2500,
    interestRate: 0.85,
    rateType: 'mensal',
    period: 15,
    periodType: 'anos',
  },
];
