import Link from "next/link";
import {
  Bell,
  CheckCircle,
  MessageSquare,
  TrendingDown,
  TrendingUp,
  Clock,
  BarChart2,
  Star,
  ArrowRight,
  Phone,
  Mail,
  Calendar,
  Zap,
  Users,
} from "lucide-react";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <Bell className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">
                Lembra<span className="text-green-600">App</span>
              </span>
            </Link>

            {/* Nav links */}
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="#como-funciona"
                className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors"
              >
                Como funciona
              </Link>
              <Link
                href="#precos"
                className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors"
              >
                Preços
              </Link>
              <Link
                href="#faq"
                className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors"
              >
                FAQ
              </Link>
            </nav>

            {/* CTA */}
            <Link
              href="/login"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Entrar
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-emerald-50 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <div className="absolute top-10 right-10 w-72 h-72 bg-green-200 rounded-full blur-3xl" />
            <div className="absolute bottom-10 left-10 w-64 h-64 bg-emerald-200 rounded-full blur-3xl" />
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
                <Zap className="w-4 h-4" />
                Teste grátis por 14 dias — sem cartão de crédito
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight mb-6">
                Reduza faltas.{" "}
                <span className="text-green-600">Confirme consultas</span> no
                WhatsApp.
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl mx-auto">
                O LembraApp envia lembretes automáticos pelo WhatsApp e garante
                que seus pacientes confirmem a consulta com um clique. Menos
                faltas, mais receita, zero trabalho manual.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-base px-8 py-4 rounded-xl shadow-lg shadow-green-200 transition-all hover:scale-105"
                >
                  Começar grátis por 14 dias
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="#como-funciona"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-base px-8 py-4 rounded-xl border border-gray-200 transition-colors"
                >
                  Ver como funciona
                </Link>
              </div>

              {/* Social proof */}
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Mais de 1.200 médicos já usam</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Até 70% menos faltas</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Suporte em português</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="py-20 bg-gray-950 text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
                Quantas consultas você perde{" "}
                <span className="text-green-400">
                  por falta de confirmação?
                </span>
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Clínicas e consultórios brasileiros perdem em média{" "}
                <strong className="text-white">18% do faturamento mensal</strong>{" "}
                com consultas não confirmadas e faltas inesperadas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-800/60 rounded-2xl p-8 text-center border border-gray-700">
                <div className="text-5xl font-black text-red-400 mb-2">
                  1 em 5
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  consultas agendadas resulta em falta ou cancelamento de última
                  hora sem aviso
                </p>
              </div>
              <div className="bg-gray-800/60 rounded-2xl p-8 text-center border border-gray-700">
                <div className="text-5xl font-black text-yellow-400 mb-2">
                  R$4.200
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  é a perda mensal média de um consultório com 80 pacientes que
                  não usa confirmação automática
                </p>
              </div>
              <div className="bg-gray-800/60 rounded-2xl p-8 text-center border border-gray-700">
                <div className="text-5xl font-black text-green-400 mb-2">
                  70%
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  de redução nas faltas é o resultado médio de clientes do
                  LembraApp no primeiro mês de uso
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="como-funciona" className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
                Como funciona
              </h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto">
                Em 3 passos simples, seus pacientes recebem e confirmam consultas
                pelo WhatsApp — tudo automático.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {[
                {
                  step: "1",
                  icon: <Calendar className="w-7 h-7 text-green-600" />,
                  title: "Conecta sua agenda",
                  desc: "Integre com iClinic, Doctoralia, HiDoctor ou Google Agenda em menos de 5 minutos. Sem configurações complexas.",
                },
                {
                  step: "2",
                  icon: <MessageSquare className="w-7 h-7 text-green-600" />,
                  title: "Sistema envia lembrete",
                  desc: "O LembraApp envia mensagens automáticas pelo WhatsApp 48h e 24h antes da consulta, com o texto personalizado da sua clínica.",
                },
                {
                  step: "3",
                  icon: <CheckCircle className="w-7 h-7 text-green-600" />,
                  title: "Paciente confirma por WhatsApp",
                  desc: "O paciente responde confirmando ou cancelando com um toque. Você recebe a atualização em tempo real no seu painel.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="relative flex flex-col items-center text-center p-8 rounded-2xl bg-green-50 border border-green-100"
                >
                  <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-black mb-4 shadow-lg shadow-green-200">
                    {item.step}
                  </div>
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm border border-green-100">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
                Tudo que você precisa para uma agenda sem faltas
              </h2>
              <p className="text-gray-500 text-lg">
                Funcionalidades pensadas para clínicas e consultórios
                brasileiros.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <TrendingDown className="w-6 h-6 text-green-600" />,
                  title: "Menos faltas",
                  desc: "Reduza ausências em até 70% com lembretes automáticos enviados no momento certo.",
                },
                {
                  icon: <TrendingUp className="w-6 h-6 text-green-600" />,
                  title: "Mais confirmações",
                  desc: "Taxa de confirmação média de 87% entre os usuários do LembraApp — bem acima da média do setor.",
                },
                {
                  icon: <Clock className="w-6 h-6 text-green-600" />,
                  title: "Zero trabalho manual",
                  desc: "Nada de ligar um a um. O sistema cuida de tudo, liberando sua equipe para o que realmente importa.",
                },
                {
                  icon: <BarChart2 className="w-6 h-6 text-green-600" />,
                  title: "Relatório diário",
                  desc: "Receba um resumo diário com confirmações, cancelamentos e horários vagos — direto no seu e-mail.",
                },
              ].map((benefit, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-green-200 transition-all"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                    {benefit.icon}
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="precos" className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
                Planos simples e transparentes
              </h2>
              <p className="text-gray-500 text-lg">
                Sem taxas escondidas. Cancele quando quiser.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {[
                {
                  name: "Starter",
                  price: "R$47",
                  period: "/mês",
                  limit: "até 100 lembretes/mês",
                  features: [
                    "1 usuário",
                    "1 agenda integrada",
                    "Lembretes via WhatsApp",
                    "Relatório semanal",
                    "Suporte por e-mail",
                  ],
                  highlight: false,
                  badge: null,
                  cta: "Começar grátis",
                },
                {
                  name: "Pro",
                  price: "R$89",
                  period: "/mês",
                  limit: "até 300 lembretes/mês",
                  features: [
                    "3 usuários",
                    "2 agendas integradas",
                    "Lembretes via WhatsApp",
                    "Relatório diário",
                    "Mensagens personalizadas",
                    "Suporte prioritário",
                  ],
                  highlight: true,
                  badge: "Mais popular",
                  cta: "Começar grátis",
                },
                {
                  name: "Clínica",
                  price: "R$179",
                  period: "/mês",
                  limit: "até 800 lembretes/mês",
                  features: [
                    "10 usuários",
                    "Agendas ilimitadas",
                    "Lembretes via WhatsApp",
                    "Relatório diário",
                    "Lista de espera automática",
                    "Suporte por WhatsApp",
                  ],
                  highlight: false,
                  badge: null,
                  cta: "Começar grátis",
                },
                {
                  name: "Enterprise",
                  price: "R$299",
                  period: "/mês",
                  limit: "Lembretes ilimitados",
                  features: [
                    "Usuários ilimitados",
                    "Agendas ilimitadas",
                    "API personalizada",
                    "Relatório em tempo real",
                    "Lista de espera automática",
                    "Gerente de conta dedicado",
                  ],
                  highlight: false,
                  badge: null,
                  cta: "Falar com vendas",
                },
              ].map((plan, i) => (
                <div
                  key={i}
                  className={`relative flex flex-col rounded-2xl border p-6 ${
                    plan.highlight
                      ? "bg-green-600 border-green-600 text-white shadow-2xl shadow-green-200 scale-105"
                      : "bg-white border-gray-200 text-gray-900"
                  }`}
                >
                  {plan.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                      {plan.badge}
                    </div>
                  )}
                  <div className="mb-4">
                    <h3
                      className={`text-lg font-bold mb-1 ${plan.highlight ? "text-white" : "text-gray-900"}`}
                    >
                      {plan.name}
                    </h3>
                    <div className="flex items-end gap-1 mb-1">
                      <span
                        className={`text-4xl font-extrabold ${plan.highlight ? "text-white" : "text-gray-900"}`}
                      >
                        {plan.price}
                      </span>
                      <span
                        className={`text-sm font-medium pb-1 ${plan.highlight ? "text-green-200" : "text-gray-400"}`}
                      >
                        {plan.period}
                      </span>
                    </div>
                    <p
                      className={`text-xs font-medium ${plan.highlight ? "text-green-200" : "text-gray-400"}`}
                    >
                      {plan.limit}
                    </p>
                  </div>

                  <ul className="space-y-2 mb-8 flex-1">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <CheckCircle
                          className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlight ? "text-green-200" : "text-green-600"}`}
                        />
                        <span
                          className={`text-sm ${plan.highlight ? "text-green-100" : "text-gray-600"}`}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/login"
                    className={`block text-center py-3 rounded-xl font-semibold text-sm transition-all ${
                      plan.highlight
                        ? "bg-white text-green-700 hover:bg-green-50"
                        : "bg-green-600 text-white hover:bg-green-700"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              ))}
            </div>

            <p className="text-center text-sm text-gray-400 mt-8">
              Todos os planos incluem 14 dias grátis. Sem cartão de crédito.
            </p>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-20 bg-green-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
                O que dizem nossos clientes
              </h2>
              <p className="text-gray-500 text-lg">
                Mais de 1.200 profissionais da saúde já confiam no LembraApp.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-green-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <blockquote className="text-gray-700 text-base leading-relaxed mb-6">
                  &ldquo;Minha recepcionista passava o dia todo ligando para confirmar
                  consultas e mesmo assim tínhamos entre 4 e 6 faltas por semana.
                  Com o LembraApp, em dois meses caiu para menos de 1 falta por
                  semana. O sistema é simples, funciona e pagou ele mesmo em menos
                  de 30 dias.&rdquo;
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-200 rounded-full flex items-center justify-center text-green-800 font-bold text-lg">
                    CR
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      Dr. Carlos Ribeiro
                    </p>
                    <p className="text-sm text-gray-500">
                      Cardiologista — Belo Horizonte, MG
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-sm border border-green-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <blockquote className="text-gray-700 text-base leading-relaxed mb-6">
                  &ldquo;Nossa clínica tem 4 médicos e agenda lotada todos os dias.
                  Antes do LembraApp, perdíamos slots preciosos sem aviso. Agora
                  recebo um relatório pela manhã com tudo confirmado ou cancelado,
                  e quando tem cancelamento o sistema já oferece o horário para
                  outro paciente. Economizamos mais de R$6.000 no primeiro mês.&rdquo;
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-200 rounded-full flex items-center justify-center text-emerald-800 font-bold text-lg">
                    AM
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      Dra. Ana Menezes
                    </p>
                    <p className="text-sm text-gray-500">
                      Diretora Clínica — Clínica Saúde Total, São Paulo, SP
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust stats */}
            <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: "1.200+", label: "médicos ativos" },
                { value: "87%", label: "taxa média de confirmação" },
                { value: "70%", label: "redução média de faltas" },
                { value: "4.8/5", label: "avaliação média" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-extrabold text-green-600 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
                Perguntas frequentes
              </h2>
              <p className="text-gray-500 text-lg">
                Ainda tem dúvidas? Veja as perguntas mais comuns.
              </p>
            </div>
            <FAQ />
            <div className="mt-10 text-center">
              <p className="text-gray-500 text-sm">
                Não encontrou o que procurava?{" "}
                <a
                  href="mailto:atendimento@doctsmarketing.com.br"
                  className="text-green-600 font-medium hover:underline"
                >
                  Fale conosco
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-20 bg-green-600">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-green-500/50 text-green-100 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <Users className="w-4 h-4" />
              Junte-se a mais de 1.200 profissionais da saúde
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Comece grátis por 14 dias.
            </h2>
            <p className="text-green-100 text-xl mb-2">
              Sem cartão de crédito.
            </p>
            <p className="text-green-200 text-base mb-10">
              Configure em menos de 5 minutos e veja a diferença na primeira
              semana.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-green-700 hover:bg-green-50 font-bold text-base px-10 py-4 rounded-xl shadow-lg transition-all hover:scale-105"
              >
                Criar conta grátis
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="https://wa.me/552123420010"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 font-semibold text-base px-8 py-4 rounded-xl transition-colors"
              >
                <Phone className="w-5 h-5" />
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-950 text-gray-400">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                  <Bell className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold text-white">
                  Lembra<span className="text-green-400">App</span>
                </span>
              </Link>
              <p className="text-sm leading-relaxed mb-4">
                Automatize lembretes de consultas via WhatsApp e recupere a
                receita perdida com faltas.
              </p>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">
                Produto
              </h4>
              <ul className="space-y-2 text-sm">
                {[
                  { label: "Como funciona", href: "#como-funciona" },
                  { label: "Preços", href: "#precos" },
                  { label: "FAQ", href: "#faq" },
                  { label: "Login", href: "/login" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-green-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Legal</h4>
              <ul className="space-y-2 text-sm">
                {[
                  "Termos de Uso",
                  "Política de Privacidade",
                  "LGPD",
                  "Cookies",
                ].map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="hover:text-green-400 transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">
                Contato
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="https://wa.me/552123420010"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-green-400 transition-colors"
                  >
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    +55 21 2342-0010
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:atendimento@doctsmarketing.com.br"
                    className="flex items-center gap-2 hover:text-green-400 transition-colors"
                  >
                    <Mail className="w-4 h-4 flex-shrink-0" />
                    atendimento@doctsmarketing.com.br
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-xs">
            <p className="mb-4 text-gray-300">
              LembraApp é um produto da Bacamart Gestão Administrativa Ltda.
              CNPJ: 51.320.382/0001-71
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p>
                &copy; {new Date().getFullYear()} LembraApp. Todos os direitos
                reservados.
              </p>
              <div className="flex items-center gap-4">
                <Link
                  href="/termos"
                  className="hover:text-green-400 transition-colors"
                >
                  Termos de Uso
                </Link>
                <Link
                  href="/privacidade"
                  className="hover:text-green-400 transition-colors"
                >
                  Política de Privacidade
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
