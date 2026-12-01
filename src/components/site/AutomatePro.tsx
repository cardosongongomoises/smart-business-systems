import { useState, useEffect } from "react";
import { Reveal } from "./Reveal";
import { TiltCard } from "./TiltCard";
import { CTA } from "@/lib/site-config";
import {
  ArrowRight,
  Globe,
  Cpu,
  MessageSquare,
  Filter,
  Database,
  CalendarCheck,
  Repeat,
  Users,
  UserCheck,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Layers,
} from "lucide-react";

const existingAssets = [
  "Website ativo e funcional",
  "WhatsApp para contacto",
  "Tráfego e visitantes",
  "Base de clientes",
  "Atendimento manual pela equipa",
];

const solvedProblems = [
  "Demora para responder aos pedidos",
  "Leads perdidos fora do horário",
  "Perguntas repetitivas todos os dias",
  "Falta de follow-up estruturado",
  "Ausência de registo em CRM",
  "Agendamento manual na agenda",
];

const automateFlow = [
  {
    id: "website",
    label: "Website",
    icon: Globe,
    summary: "Aproveita o tráfego e os visitantes que o seu website atual já recebe.",
  },
  {
    id: "ia",
    label: "IA",
    icon: Cpu,
    summary: "Adiciona uma camada de inteligência ligada ao negócio sem reconstruir o site.",
  },
  {
    id: "atendimento",
    label: "Atendimento",
    icon: MessageSquare,
    summary: "Responde rapidamente no WhatsApp com a informação autorizada pela empresa.",
  },
  {
    id: "qualificacao",
    label: "Qualificação",
    icon: Filter,
    summary: "Identifica o serviço pretendido, a urgência e os dados essenciais do pedido.",
  },
  {
    id: "crm",
    label: "CRM",
    icon: Database,
    summary: "Regista o contacto e o histórico da conversa para não perder oportunidades.",
  },
  {
    id: "agendamento",
    label: "Agendamento",
    icon: CalendarCheck,
    summary: "Consulta horários disponíveis e regista a marcação diretamente na agenda.",
  },
  {
    id: "follow-up",
    label: "Follow-up",
    icon: Repeat,
    summary: "Envia confirmações e acompanhamentos organizados antes do atendimento.",
  },
  {
    id: "equipa",
    label: "Equipa",
    icon: Users,
    summary: "Encaminha casos específicos ou complexos para atendimento humano imediato.",
  },
  {
    id: "cliente",
    label: "Cliente",
    icon: UserCheck,
    summary: "Experiência contínua, clara e rápida desde a visita ao site até à confirmação.",
  },
];

export function AutomatePro() {
  const [activeStage, setActiveStage] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % automateFlow.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [paused]);

  const currentStage = automateFlow[activeStage];

  return (
    <section
      id="automate-pro"
      className="py-14 sm:py-20 lg:py-28 bg-[#F5F3EE] text-[#101D35] border-t border-[#E7E3D9] scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-[1.15fr_0.85fr] md:items-end">
            <div className="min-w-0">
              <p className="lume-eyebrow text-[#D9531C]">
                07 · Automate Pro · Para quem já tem website
              </p>
              <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-extrabold text-[#101D35] tracking-[-0.02em] text-balance">
                Seu website já existe. Agora faça ele trabalhar para o seu negócio.
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#5B6B8C] leading-[1.65]">
              Não reconstruímos o que já funciona. Adicionamos inteligência, qualificação, CRM e
              agendamento ao website que a sua empresa já tem.
            </p>
          </div>
        </Reveal>

        {/* Main Split: Offer + Investment Card vs Fit & Problems Ledger */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch">
          {/* Swiss Navy Investment & Offer Card */}
          <Reveal delay={60} variant="scale" className="min-w-0 w-full flex">
            <TiltCard className="flex">
              <div className="flex w-full flex-col justify-between rounded-[16px] border border-[#2A3D63] bg-[#101D35] p-6 sm:p-8 text-[#F5F3EE] shadow-[0_20px_50px_-15px_rgba(16,29,53,0.28)]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-[8px] border border-[#2A3D63] bg-[#1A2A4A] px-3 py-1.5 font-heading text-xs font-bold tracking-[0.04em] text-[#F4C542]">
                      <Layers className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>Automate Pro</span>
                    </span>
                    <span className="font-heading text-xs font-semibold text-[#B8C0D0]">
                      Camada de inteligência
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-2xl font-extrabold text-[#F5F3EE] leading-snug">
                    Inteligência aplicada ao site e ao WhatsApp atuais.
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#B8C0D0] leading-relaxed">
                    Ideal para empresas com site publicado e fluxo de visitantes, mas cujo
                    atendimento ainda depende de respostas manuais, sem CRM nem follow-up.
                  </p>

                  {/* Pricing Readout */}
                  <div className="mt-7 grid grid-cols-1 gap-4 rounded-[12px] border border-[#2A3D63] bg-[#1A2A4A] p-5 sm:grid-cols-2">
                    <div className="min-w-0">
                      <p className="font-heading text-xs font-semibold text-[#B8C0D0]">
                        Implementação
                      </p>
                      <p className="mt-1.5 font-heading text-2xl sm:text-[28px] font-extrabold text-[#F5F3EE] tabular-nums tracking-tight">
                        300.000 Kz
                      </p>
                      <p className="mt-1 text-xs text-[#B8C0D0]">Ligação, fluxo, CRM e testes</p>
                    </div>
                    <div className="min-w-0 border-t border-[#2A3D63] pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                      <p className="font-heading text-xs font-semibold text-[#B8C0D0]">Operação</p>
                      <p className="mt-1.5 font-heading text-2xl sm:text-[28px] font-extrabold text-[#F4C542] tabular-nums tracking-tight">
                        65.000 Kz
                        <span className="text-sm font-semibold text-[#B8C0D0]">/mês</span>
                      </p>
                      <p className="mt-1 text-xs text-[#B8C0D0]">Acompanhamento e ajustes</p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 space-y-3">
                  <a
                    href={CTA.automatePro}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group lume-btn-primary inline-flex w-full items-center justify-center gap-2 text-sm sm:whitespace-nowrap"
                  >
                    <span>Solicitar Automate Pro para o meu site</span>
                    <ArrowRight
                      className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href="#demonstracao-final"
                    className="lume-btn-secondary-dark inline-flex w-full items-center justify-center text-sm sm:whitespace-nowrap"
                  >
                    Ver demonstração prática de atendimento
                  </a>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* Editorial Two-Column Ledger: What you have vs What it solves */}
          <Reveal delay={110} className="min-w-0 w-full flex">
            <div className="flex w-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#E7E3D9] bg-[#FFFFFF]">
              <div className="grid grid-cols-1 divide-y divide-[#E7E3D9] sm:grid-cols-2 sm:divide-x sm:divide-y-0 flex-1">
                <div className="min-w-0 p-5 sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-[8px] bg-[#101D35] text-[#2E9E6B] shrink-0">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-base font-bold text-[#101D35]">
                      O que a empresa já possui
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs text-[#5B6B8C] leading-relaxed">
                    Partimos da base digital que já funciona no seu negócio hoje:
                  </p>
                  <ul className="mt-5 space-y-3 text-sm text-[#101D35]">
                    {existingAssets.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="size-4 mt-0.5 shrink-0 text-[#2E9E6B]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="min-w-0 bg-[#FFFFFF] p-5 sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-[8px] bg-[#FDE3D6] text-[#D9531C] shrink-0">
                      <AlertCircle className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-base font-bold text-[#101D35]">
                      Gargalos que resolve
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs text-[#5B6B8C] leading-relaxed">
                    Ligamos cada visita e mensagem a um fluxo organizado de resposta:
                  </p>
                  <ul className="mt-5 space-y-3 text-sm text-[#101D35]">
                    {solvedProblems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 rounded-full bg-[#D9531C] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Scope Transparency Footer */}
              <div className="border-t border-[#E7E3D9] bg-[#F5F3EE]/65 p-5 sm:px-7 sm:py-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="size-4 mt-0.5 shrink-0 text-[#101D35]"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed text-[#5B6B8C]">
                    <strong className="font-semibold text-[#101D35]">
                      Compromisso sem promessas irreais:
                    </strong>{" "}
                    não garantimos quantidade fixa de clientes, vendas, faturação, conversão
                    específica ou primeira posição no Google. A continuidade depende também da
                    disponibilidade das plataformas externas integradas (custos externos à parte).
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Interactive 9-Stage Automate Pro Flow */}
        <Reveal delay={150}>
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            className="mt-8 rounded-[16px] border border-[#E7E3D9] bg-[#FFFFFF] p-5 sm:p-7 lg:p-8"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="lume-eyebrow text-[#D9531C]">Fluxo operacional Automate Pro</p>
                <h3 className="mt-1 font-heading text-lg sm:text-xl font-bold text-[#101D35]">
                  Do visitante no website até ao acompanhamento pela equipa
                </h3>
              </div>
              <span className="font-heading text-xs font-bold text-[#5B6B8C] tabular-nums">
                Etapa 0{activeStage + 1} / 0{automateFlow.length}
              </span>
            </div>

            <div
              className="mt-6 grid grid-cols-3 gap-2.5 lg:grid-cols-9"
              role="tablist"
              aria-label="Etapas do fluxo Automate Pro"
            >
              {automateFlow.map((stage, idx) => {
                const isActive = idx === activeStage;
                const Icon = stage.icon;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStage(idx)}
                    className={`group relative flex flex-col items-center justify-center gap-2 rounded-[12px] border p-3 text-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B32] ${
                      isActive
                        ? "border-[#101D35] bg-[#101D35] text-[#F5F3EE] shadow-[0_8px_20px_-8px_rgba(16,29,53,0.35)]"
                        : "border-[#E7E3D9] bg-[#F5F3EE]/60 text-[#101D35] hover:border-[#101D35]/40 hover:bg-[#F5F3EE]"
                    }`}
                  >
                    <span
                      className={`font-heading text-[10px] font-bold tabular-nums ${
                        isActive ? "text-[#F4C542]" : "text-[#5B6B8C]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <Icon
                      className={`size-4 shrink-0 ${
                        isActive ? "text-[#F36B32]" : "text-[#101D35]"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-heading text-[11px] font-bold leading-tight break-words">
                      {stage.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Detail Strip */}
            {currentStage && (
              <div
                key={currentStage.id}
                className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[12px] border border-[#E7E3D9] bg-[#F5F3EE] px-4 py-3.5 sm:px-5 animate-[lume-slide-up_220ms_cubic-bezier(0.22,1,0.36,1)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex size-8 items-center justify-center rounded-[8px] bg-[#101D35] text-[#F4C542] shrink-0">
                    <currentStage.icon className="size-4" aria-hidden="true" />
                  </span>
                  <p className="text-xs sm:text-sm text-[#101D35] leading-relaxed">
                    <strong className="font-heading font-bold">{currentStage.label}:</strong>{" "}
                    {currentStage.summary}
                  </p>
                </div>
                <span className="shrink-0 font-heading text-xs font-semibold text-[#D9531C]">
                  Ligado ao site existente
                </span>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
