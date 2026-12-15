import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Novidades e bastidores | GTS Global Tech Software",
  description: "Posts diários da GTS sobre sistemas sob medida, automação, sites para PMEs, cases reais e bastidores da operação.",
};

const posts = [
  {
    date: "15/12/2026",
    category: "Case real",
    title: "2 mil contêineres por mês não se controlam na planilha",
    text: "Para a DRB, a GTS criou um sistema financeiro com IA para analisar dados e gerar a análise de cada caminhoneiro conforme os contêineres carregados.",
  },
  {
    date: "15/12/2026",
    category: "Operação",
    title: "Quando a operação fica perdida no WhatsApp",
    text: "Pedido, retorno e cobrança espalhados em conversa viram retrabalho. O primeiro passo é mapear onde a informação se perde.",
  },
  {
    date: "15/12/2026",
    category: "Site que capta",
    title: "Site de contabilidade precisa gerar conversa",
    text: "Para a DUOS Contabilidade, em Santos, a GTS criou um site de captação com serviços, metodologia, simulador e caminho claro para o WhatsApp.",
  },
];

export default function NovidadesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl bg-[#fbf6f6] px-6 py-16 text-slate-950">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600">Dia a dia da GTS</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">Novidades, bastidores e aprendizados</h1>
      <p className="mt-6 max-w-3xl text-lg text-slate-600">
        Aqui entram os posts diários da GTS: cases reais, dores de PMEs, automação, sites que captam cliente e o que estamos construindo.
      </p>

      <section className="mt-12 grid gap-6 md:grid-cols-3">
        {posts.map((post) => (
          <article key={post.title} className="rounded-3xl border border-slate-200 bg-white p-6 text-slate-950 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{post.date} · {post.category}</p>
            <h2 className="mt-3 text-2xl font-bold leading-tight text-slate-950">{post.title}</h2>
            <p className="mt-4 text-slate-600">{post.text}</p>
          </article>
        ))}
      </section>

      <section className="mt-14 rounded-3xl bg-slate-950 p-8 text-white">
        <h2 className="text-3xl font-bold">Quer tirar um processo do manual?</h2>
        <p className="mt-3 max-w-2xl text-slate-300">Chama a GTS no WhatsApp e pede uma análise do seu processo. A gente olha o gargalo antes de falar de sistema.</p>
        <Link href="https://wa.me/5513996104848" className="mt-6 inline-flex rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950">
          Pedir análise no WhatsApp
        </Link>
      </section>
    </main>
  );
}
