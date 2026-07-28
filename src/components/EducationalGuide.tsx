import React from 'react';
import { GUIDE_STEPS } from '../data/guideContent';
import {
  Wallet,
  CalendarCheck,
  TrendingUp,
  Clock,
  PieChart,
  BookOpen,
  HelpCircle,
  Lightbulb,
  CreditCard,
  Building2,
  Coins,
  Quote,
} from 'lucide-react';

export const EducationalGuide: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wallet':
        return <Wallet className="w-5 h-5 text-emerald-400" />;
      case 'CalendarCheck':
        return <CalendarCheck className="w-5 h-5 text-emerald-400" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-emerald-400" />;
      case 'Clock':
        return <Clock className="w-5 h-5 text-emerald-400" />;
      case 'PieChart':
        return <PieChart className="w-5 h-5 text-emerald-400" />;
      default:
        return <BookOpen className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <div id="guide-section" className="space-y-8">
      {/* 1. Passo a Passo */}
      <div className="bg-white/[0.03] rounded-2xl p-6 shadow-2xl border border-white/10 space-y-6">
        <div>
          <h3 className="text-xl font-medium text-white flex items-center gap-2">
            <span className="w-2 h-5 bg-emerald-500 rounded-full inline-block shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
            Passo a Passo para Usar a Calculadora
          </h3>
          <p className="text-xs text-white/40 mt-1">
            Ferramenta 100% gratuita para simular seus investimentos com facilidade
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {GUIDE_STEPS.map((step) => (
            <div
              key={step.step}
              className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col justify-between hover:border-emerald-500/30 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="w-7 h-7 rounded-full bg-emerald-500 text-black font-bold text-xs flex items-center justify-center shadow-[0_0_8px_rgba(16,185,129,0.3)]">
                    {step.step}
                  </span>
                  <div className="p-1.5 bg-emerald-500/10 rounded-lg">
                    {getIcon(step.iconName)}
                  </div>
                </div>
                <h4 className="font-semibold text-white text-sm mb-1">{step.title}</h4>
                <p className="text-xs text-white/50 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Fórmula dos Juros Compostos */}
      <div className="bg-white/[0.03] rounded-2xl p-6 shadow-2xl border border-white/10 space-y-6">
        <div>
          <h3 className="text-xl font-medium text-white flex items-center gap-2">
            <span className="w-2 h-5 bg-emerald-500 rounded-full inline-block shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
            Qual é a Fórmula e Como se Calculam os Juros Compostos?
          </h3>
          <p className="text-xs text-white/40 mt-1">
            Entenda a matemática por trás do crescimento exponencial do seu patrimônio
          </p>
        </div>

        <div className="bg-[#0a0a0a] text-white p-6 rounded-2xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-2">
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">
              Fórmula Fundamental
            </span>
            <div className="text-3xl sm:text-4xl font-bold font-mono tracking-wider text-emerald-400">
              M = C × (1 + i)ᵗ
            </div>
            <p className="text-xs text-white/40">
              Onde cada elemento representa um pilar do cálculo financeiro
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full md:w-auto text-xs">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
              <span className="font-bold text-emerald-400 font-mono text-sm">M</span> = Montante Final
            </div>
            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
              <span className="font-bold text-emerald-400 font-mono text-sm">C</span> = Capital (Valor Inicial)
            </div>
            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
              <span className="font-bold text-emerald-400 font-mono text-sm">i</span> = Taxa de Juros (decimal)
            </div>
            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
              <span className="font-bold text-emerald-400 font-mono text-sm">t</span> = Tempo (período)
            </div>
          </div>
        </div>

        <div className="p-4 bg-white/[0.02] rounded-xl border border-white/10 text-xs text-white/70 space-y-2">
          <div className="font-bold flex items-center gap-1.5 text-emerald-400">
            <Lightbulb className="w-4 h-4 text-emerald-400 shrink-0" />
            Dica Importante sobre Unidades de Tempo e Taxa:
          </div>
          <p className="leading-relaxed text-white/60">
            Para que a equação funcione perfeitamente, a taxa de juros <strong className="text-white">(i)</strong> e o período <strong className="text-white">(t)</strong> devem estar na mesma unidade de tempo. Se você utilizar uma taxa mensal, o tempo precisa estar em meses (ex: 24 meses em vez de 2 anos). Além disso, converta a taxa percentual em decimal dividindo por 100 (ex: 8% = 0,08).
          </p>
        </div>
      </div>

      {/* 3. Onde os Juros Compostos são aplicados? */}
      <div className="bg-white/[0.03] rounded-2xl p-6 shadow-2xl border border-white/10 space-y-6">
        <div>
          <h3 className="text-xl font-medium text-white flex items-center gap-2">
            <span className="w-2 h-5 bg-emerald-500 rounded-full inline-block shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
            Onde os Juros Compostos São Aplicados?
          </h3>
          <p className="text-xs text-white/40 mt-1">
            Os juros compostos funcionam como uma faca de dois gumes: podem trabalhar a seu favor ou contra você.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 1. Contas em atraso */}
          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="p-2.5 bg-red-500/10 text-red-400 w-fit rounded-xl border border-red-500/20">
                <CreditCard className="w-5 h-5" />
              </div>
              <h4 className="font-semibold text-white text-base">1. Contas em Atraso</h4>
              <p className="text-xs text-white/50 leading-relaxed">
                Empresas e bancos usam juros compostos em faturas e cartão de crédito para desestimular atrasos. Caso o pagamento não ocorra, a dívida cresce exponencialmente como uma bola de neve.
              </p>
            </div>
            <span className="text-[11px] font-medium text-red-400 bg-red-500/10 p-2 rounded-lg border border-red-500/20">
              ⚠️ Desvantajoso para o devedor
            </span>
          </div>

          {/* 2. Financiamentos */}
          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="p-2.5 bg-amber-500/10 text-amber-400 w-fit rounded-xl border border-amber-500/20">
                <Building2 className="w-5 h-5" />
              </div>
              <h4 className="font-semibold text-white text-base">2. Financiamentos</h4>
              <p className="text-xs text-white/50 leading-relaxed">
                Empréstimos imobiliários e de veículos incidem juros compostos sobre o saldo devedor. Isso faz com que o valor total pago ao final do contrato seja consideravelmente maior que o valor financiado.
              </p>
            </div>
            <span className="text-[11px] font-medium text-amber-400 bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
              📊 Exige atenção aos prazos longos
            </span>
          </div>

          {/* 3. Investimentos */}
          <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="p-2.5 bg-emerald-500 text-black font-bold w-fit rounded-xl shadow-[0_0_10px_rgba(16,185,129,0.3)]">
                <Coins className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white text-base">3. Investimentos</h4>
              <p className="text-xs text-white/70 leading-relaxed">
                A aplicação ideal dos juros compostos a seu favor. Ativos de renda fixa (CDBs, Tesouro Direto) e ações com reinvestimento de dividendos aceleram o acúmulo de patrimônio no longo prazo.
              </p>
            </div>
            <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/20 p-2 rounded-lg border border-emerald-500/30">
              🚀 O motor da independência financeira
            </span>
          </div>
        </div>
      </div>

      {/* Quote Box */}
      <div className="bg-gradient-to-r from-emerald-950/80 via-[#0a0a0a] to-[#0a0a0a] text-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-emerald-500/30 relative overflow-hidden flex flex-col sm:flex-row items-center gap-6">
        <Quote className="w-16 h-16 text-emerald-500/20 shrink-0" />
        <div className="space-y-2 text-center sm:text-left">
          <blockquote className="text-base sm:text-lg italic font-serif text-white/90 leading-relaxed">
            "Os juros compostos são a oitava maravilha do mundo. Aquele que os entende, ganha; aquele que não os entende, paga."
          </blockquote>
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            — Albert Einstein
          </div>
        </div>
      </div>
    </div>
  );
};
