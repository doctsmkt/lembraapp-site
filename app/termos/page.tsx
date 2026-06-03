import Link from "next/link";

export const metadata = {
  title: "Termos de Uso | LembraApp",
  description: "Leia os Termos de Uso do LembraApp.",
};

export default function TermosPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900">
              Lembra<span className="text-green-600">App</span>
            </span>
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors"
          >
            ← Voltar
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
          Termos de Uso
        </h1>
        <p className="text-sm text-gray-500 mb-8">
          Última atualização: abril de 2026
        </p>

        <div className="prose prose-gray max-w-none space-y-8 text-gray-700">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              1. Aceitação dos Termos
            </h2>
            <p>
              Ao acessar ou utilizar o LembraApp, você concorda com estes
              Termos de Uso e com a nossa{" "}
              <Link href="/privacidade" className="text-green-600 hover:underline">
                Política de Privacidade
              </Link>
              . Se você não concordar com qualquer parte destes termos, não
              utilize nosso serviço.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              2. Descrição do Serviço
            </h2>
            <p>
              O LembraApp é um serviço de automação de lembretes de consultas
              médicas via WhatsApp. Oferecemos uma plataforma que permite que
              clínicas e consultórios enviem mensagens automáticas de lembrete
              e confirmação de consultas aos seus pacientes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              3. Cadastro e Conta
            </h2>
            <p>
              Para utilizar o LembraApp, você precisará criar uma conta com
              informações verdadeiras e atualizadas. Você é responsável por
              manter a confidencialidade de suas credenciais e por todas as
              atividades realizadas em sua conta.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              4. Uso Permitido
            </h2>
            <p>Você se compromete a utilizar o serviço apenas para:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                Enviar lembretes de consultas aos seus próprios pacientes;
              </li>
              <li>Finalidades legítimas de comunicação médica;</li>
              <li>
                Cumprimento das regulamentações de saúde aplicáveis no Brasil.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              5. Uso Proibido
            </h2>
            <p>É expressamente proibido:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Enviar mensagens de spam ou conteúdo não solicitado;</li>
              <li>Utilizar o serviço para fins ilegais;</li>
              <li>Violar a privacidade de terceiros;</li>
              <li>Tentar acessar sistemas ou dados de outros usuários;</li>
              <li>Revender ou sublicenciar o acesso ao serviço.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              6. Planos e Pagamentos
            </h2>
            <p>
              O LembraApp oferece diferentes planos de assinatura. Os valores e
              condições estão disponíveis em nossa página de preços. Cobranças
              são processadas mensalmente e os planos podem ser cancelados a
              qualquer momento, com vigência até o final do período pago.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              7. Período de Teste Gratuito
            </h2>
            <p>
              Novos usuários têm direito a 14 dias de teste gratuito sem
              necessidade de cartão de crédito. Ao término do período de teste,
              será necessário assinar um plano para continuar utilizando o
              serviço.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              8. Limitação de Responsabilidade
            </h2>
            <p>
              O LembraApp não se responsabiliza por falhas de entrega de
              mensagens causadas por fatores externos, como instabilidade na
              plataforma do WhatsApp, problemas de conectividade ou números de
              telefone incorretos fornecidos pelo usuário.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              9. Modificações
            </h2>
            <p>
              Reservamos o direito de modificar estes Termos a qualquer
              momento. Alterações substanciais serão comunicadas com pelo menos
              30 dias de antecedência. O uso continuado do serviço após as
              alterações constitui aceitação dos novos termos.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              10. Contato
            </h2>
            <p>
              Em caso de dúvidas sobre estes Termos de Uso, entre em contato
              conosco pelo e-mail{" "}
              <a
                href="mailto:atendimento@doctsmarketing.com.br"
                className="text-green-600 hover:underline"
              >
                atendimento@doctsmarketing.com.br
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <footer className="bg-gray-950 text-gray-400 text-center py-6 mt-16 text-xs">
        <p>
          LembraApp é um produto da Bacamart Gestão Administrativa Ltda.
          CNPJ: 51.320.382/0001-71
        </p>
      </footer>
    </div>
  );
}
