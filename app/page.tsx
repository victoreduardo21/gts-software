import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Layers,
  MessageCircle,
  Settings,
  Truck,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Sistemas sob medida para PMEs | GTS Global Tech Software",
  description:
    "A GTS constrói sistemas sob medida para a sua operação sair da planilha e do retrabalho, com entregas em sprints e código-fonte da sua empresa.",
};

const whatsappUrl =
  "https://wa.me/5513996104848?text=Ol%C3%A1%2C%20quero%20uma%20an%C3%A1lise%20do%20meu%20projeto.";

const sinais = [
  "A planilha virou sistema — e só uma pessoa sabe mexer nela.",
  "A informação está espalhada entre planilhas, mensagens e sistemas que não conversam.",
  "O fechamento do mês depende de conferência manual e retrabalho.",
  "O sistema atual obriga sua equipe a trabalhar do jeito dele, não do seu.",
  "A operação cresceu, mas o processo continua preso em remendos.",
];

const servicos = [
  {
    icon: Settings,
    title: "Sistemas exclusivos",
    text: "Suas regras de negócio viram software. Desenhamos o sistema a partir do seu processo real — faturamento, operação, logística, financeiro — em vez de forçar sua equipe a se adaptar a telas genéricas.",
  },
  {
    icon: Layers,
    title: "Plataformas, portais e integrações",
    text: "Aplicações web e integrações via API com as ferramentas que você já usa, para a informação parar de ficar espalhada e o processo andar em um lugar só.",
  },
  {
    icon: Zap,
    title: "Evolução contínua",
    text: "Novos módulos conforme a operação cresce, sem precisar refazer o sistema do zero a cada nova necessidade.",
  },
];

const diferenciais = [
  {
    title: "Você é dono do código",
    text: "O sistema é um ativo da sua empresa, não um aluguel eterno do seu próprio processo.",
  },
  {
    title: "O escopo segue o seu fluxo",
    text: "Sem remendo, sem tela que não serve, sem pagar por recurso que ninguém usa.",
  },
  {
    title: "Você acompanha a construção",
    text: "Entregas em sprints, com link funcional para testar e validar cada módulo.",
  },
  {
    title: "Cresce com a operação",
    text: "Começa pelo gargalo mais caro e evolui por etapas, conforme o retorno aparece.",
  },
];

const sites = [
  {
    title: "Morandi Contabilidade",
    text: "Site de captação para contabilidade, com simulador de regime tributário, assistente virtual e chamada direta para o WhatsApp.",
  },
  {
    title: "DUOS Contabilidade",
    text: "Site institucional em Santos com serviços, metodologia, simulador de economia fiscal e contato direto para transformar visita em conversa.",
  },
  {
    title: "Mecânico",
    text: "Site para oficina mecânica apresentar serviços e facilitar o contato de clientes locais.",
  },
  {
    title: "Barbeiro",
    text: "Site para barbearia apresentar serviços e facilitar contato e agendamento.",
  },
];

const etapas = [
  {
    step: "01",
    title: "Levantamento de escopo",
    text: "Entendemos seu processo e onde ele trava.",
  },
  {
    step: "02",
    title: "Proposta por etapa",
    text: "Você sabe o que entra em cada entrega antes de começar.",
  },
  {
    step: "03",
    title: "Sprints semanais ou quinzenais",
    text: "Link funcional para testar e validar cada módulo.",
  },
  {
    step: "04",
    title: "Entrega com código-fonte seu",
    text: "Mais o suporte e a evolução combinados.",
  },
];

const faq = [
  {
    question: "O código-fonte será da minha empresa?",
    answer:
      "Sim. Após a conclusão e entrega do escopo contratado, a propriedade intelectual e o código-fonte passam integralmente para a sua empresa.",
  },
  {
    question: "Como acompanho a criação do sistema?",
    answer:
      "Trabalhamos com sprints semanais ou quinzenais. Ao fim de cada etapa, você recebe um link funcional para testar e validar os módulos criados.",
  },
  {
    question: "Quanto tempo leva um projeto típico?",
    answer:
      "Depende do tamanho do processo que vamos automatizar. Por isso, o projeto é dividido em etapas: começamos pelo gargalo mais importante, você testa a primeira entrega em sprints semanais ou quinzenais e as próximas etapas são planejadas a partir do que já está funcionando — sem esperar o sistema inteiro ficar pronto para ver resultado.",
  },
  {
    question: "Como é feito o orçamento?",
    answer:
      "Primeiro entendemos seu processo e onde ele trava. A partir desse levantamento, você recebe uma proposta por etapa, sabendo o que entra em cada entrega antes de começar. Assim dá para priorizar o que traz retorno primeiro e evoluir o sistema conforme a operação cresce.",
  },
  {
    question: "Vocês migram os dados das planilhas ou do sistema atual?",
    answer:
      "A migração é avaliada no levantamento de escopo, junto com o formato e a qualidade dos dados que você já tem. A ideia é você não precisar recomeçar do zero: o que pode ser aproveitado entra no plano do projeto, e o que precisa de ajuste é sinalizado antes da construção.",
  },
  {
    question: "Como funciona o suporte depois da entrega?",
    answer:
      "A entrega inclui o código-fonte da sua empresa e o suporte e a evolução combinados em contrato. Como o sistema é seu, a evolução pode continuar por novos módulos, sem refazer tudo do zero a cada nova necessidade.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center bg-white px-4 pb-20 pt-32 text-center overflow-hidden">
      {/* Hero */}
      <section className="mb-20 max-w-4xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-blue-600">
          Sistemas sob medida para PMEs
        </p>
        <h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
          Seu processo não cabe num sistema de prateleira.{" "}
          <span className="text-blue-600">A gente constrói o seu.</span>
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-lg font-medium leading-relaxed text-slate-500 md:text-xl">
          Sistemas sob medida para a sua operação sair da planilha e do
          retrabalho — sem adaptar a empresa ao software, sem mensalidade de
          licença para sempre e com o código-fonte da sua empresa.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white shadow-lg shadow-blue-100 transition-all hover:-translate-y-0.5 hover:bg-blue-700"
          >
            Pedir análise do meu projeto <ArrowRight size={18} />
          </a>
          <Link
            href="/portfolio"
            className="flex items-center justify-center rounded-xl border border-slate-200 px-8 py-4 font-bold text-slate-900 transition-all hover:border-slate-300 hover:bg-slate-50"
          >
            Ver projetos reais
          </Link>
        </div>
        <p className="mt-6 text-sm font-semibold text-slate-400">
          Código 100% seu · Entregas em sprints semanais ou quinzenais · Você
          acompanha e testa cada etapa
        </p>
      </section>

      {/* Sinais */}
      <section className="mb-32 w-full max-w-4xl text-left">
        <h2 className="mb-8 text-center text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
          Você reconhece algum destes sinais?
        </h2>
        <ul className="space-y-4">
          {sinais.map((sinal) => (
            <li
              key={sinal}
              className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-5 font-medium text-slate-600 shadow-sm"
            >
              <CheckCircle size={20} className="mt-0.5 shrink-0 text-blue-600" />
              {sinal}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center font-semibold text-slate-700">
          Quando a empresa cresce, o remendo cobra: erro manual, tempo perdido
          e decisão sem dado confiável.
        </p>
      </section>

      {/* O que construímos */}
      <section className="mb-32 w-full max-w-6xl">
        <h2 className="mb-12 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
          O que construímos
        </h2>
        <div className="grid grid-cols-1 gap-8 text-left md:grid-cols-3">
          {servicos.map((servico) => (
            <div
              key={servico.title}
              className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition-all duration-500 hover:border-blue-100 hover:shadow-xl"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <servico.icon size={24} />
              </div>
              <h3 className="mb-3 text-xl font-bold tracking-tight text-slate-900">
                {servico.title}
              </h3>
              <p className="text-sm font-medium leading-relaxed text-slate-500">
                {servico.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Case principal */}
      <section className="mb-16 w-full max-w-6xl rounded-[3rem] bg-slate-950 p-10 text-left md:p-16">
        <div className="mb-6 flex items-center gap-3 text-blue-400">
          <Truck size={28} />
          <span className="text-sm font-bold uppercase tracking-widest">
            Case real · Logística
          </span>
        </div>
        <h2 className="mb-6 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white md:text-4xl">
          Sistema financeiro com IA para uma transportadora de contêineres
        </h2>
        <p className="mb-6 max-w-3xl font-medium leading-relaxed text-slate-300">
          A DRB movimenta cerca de 2 mil contêineres por mês e precisava
          enxergar o financeiro de cada caminhoneiro a partir da operação
          real. A GTS criou um sistema financeiro com IA que faz a varredura e
          a análise dos dados e gera a análise financeira de cada caminhoneiro
          de acordo com os contêineres carregados, com a parte contábil
          incluída no ecossistema.
        </p>
        <ul className="mb-10 grid grid-cols-1 gap-3 font-semibold text-slate-200 sm:grid-cols-2">
          {[
            "Análise financeira por caminhoneiro",
            "Dados ligados aos contêineres carregados",
            "Varredura e análise de dados com IA",
            "Financeiro, portal do motorista e contabilidade no mesmo ecossistema",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle size={18} className="mt-0.5 shrink-0 text-blue-400" />
              {item}
            </li>
          ))}
        </ul>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white transition-all hover:bg-blue-500"
        >
          <MessageCircle size={18} /> Sua operação também não cabe numa
          planilha?
        </a>
      </section>

      {/* Sites reais */}
      <section className="mb-32 w-full max-w-6xl text-left">
        <h3 className="mb-8 text-center text-2xl font-extrabold tracking-tight text-slate-900">
          Sites reais que construímos para negócios locais e contabilidade
        </h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sites.map((site) => (
            <div
              key={site.title}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <h4 className="mb-2 font-black text-slate-900">{site.title}</h4>
              <p className="text-sm font-medium leading-relaxed text-slate-500">
                {site.text}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center">
          <Link
            href="/portfolio"
            className="font-bold text-blue-600 hover:text-blue-700"
          >
            Ver o portfólio completo →
          </Link>
        </p>
      </section>

      {/* Por que sob medida */}
      <section className="mb-32 w-full max-w-6xl rounded-[3rem] bg-slate-50 p-10 text-left md:p-16">
        <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900">
          Por que sob medida, e não mais uma assinatura?
        </h2>
        <p className="mb-12 max-w-2xl font-medium leading-relaxed text-slate-500">
          Não vendemos licenças de uso mensais. Nós criamos ativos digitais
          proprietários para consolidar o patrimônio tecnológico da sua
          empresa.
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {diferenciais.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <h3 className="mb-2 text-lg font-black text-slate-900">
                {item.title}
              </h3>
              <p className="text-sm font-medium leading-relaxed text-slate-500">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Como funciona */}
      <section className="mb-32 w-full max-w-6xl">
        <h2 className="mb-12 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
          Como funciona
        </h2>
        <div className="grid grid-cols-1 gap-8 text-left md:grid-cols-4">
          {etapas.map((etapa) => (
            <div key={etapa.step}>
              <p className="mb-3 text-4xl font-black text-blue-600">
                {etapa.step}
              </p>
              <h3 className="mb-2 font-bold text-slate-900">{etapa.title}</h3>
              <p className="text-sm font-medium leading-relaxed text-slate-500">
                {etapa.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-32 w-full max-w-4xl text-left">
        <h2 className="mb-10 text-center text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
          Perguntas frequentes
        </h2>
        <div className="space-y-6">
          {faq.map((item) => (
            <div
              key={item.question}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <h3 className="mb-2 font-bold text-slate-900">
                {item.question}
              </h3>
              <p className="font-medium leading-relaxed text-slate-500">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="w-full max-w-4xl">
        <h2 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
          Pronto para tirar o processo da planilha?
        </h2>
        <p className="mb-10 text-lg font-medium text-slate-500">
          Conte onde sua operação trava e receba uma análise do seu projeto.
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white shadow-lg shadow-blue-100 transition-all hover:-translate-y-0.5 hover:bg-blue-700"
        >
          <MessageCircle size={18} /> Falar no WhatsApp — (13) 99610-4848
        </a>
      </section>
    </div>
  );
}
