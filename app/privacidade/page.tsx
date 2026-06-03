import Link from "next/link";

export const metadata = {
  title: "Política de Privacidade | LembraApp",
  description: "Saiba como o LembraApp coleta, usa e protege seus dados.",
};

export default function PrivacidadePage() {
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
          Política de Privacidade
        </h1>
        <p className="text-sm text-gray-500 mb-8">
          Última atualização: abril de 2026
        </p>

        <div className="prose prose-gray max-w-none space-y-8 text-gray-700">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              1. Quem somos
            </h2>
            <p>
              O LembraApp é um serviço operado pela BACAMART (CNPJ
              51.320.382/0001-71). Esta Política de Privacidade descreve como
              coletamos, usamos e protegemos seus dados pessoais em
              conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº
              13.709/2018).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              2. Dados que coletamos
            </h2>
            <p>Coletamos as seguintes categorias de dados:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                <strong>Dados de cadastro:</strong> nome, e-mail, telefone e
                dados da clínica/consultório;
              </li>
              <li>
                <strong>Dados dos pacientes:</strong> nome e número de WhatsApp
                fornecidos pelo profissional de saúde para envio de lembretes;
              </li>
              <li>
                <strong>Dados de uso:</strong> logs de acesso, confirmações e
                cancelamentos de consultas;
              </li>
              <li>
                <strong>Dados financeiros:</strong> informações de pagamento
                processadas via gateway seguro (não armazenamos dados de
                cartão).
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              3. Como usamos seus dados
            </h2>
            <p>Utilizamos seus dados para:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Prestar o serviço de lembretes automáticos via WhatsApp;</li>
              <li>Processar pagamentos e emitir faturas;</li>
              <li>Enviar comunicações sobre o serviço (atualizações, suporte);</li>
              <li>Cumprir obrigações legais e regulatórias.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              4. Base legal
            </h2>
            <p>
              O tratamento dos seus dados é realizado com base nas seguintes
              hipóteses legais previstas na LGPD: execução de contrato (art. 7º,
              V), legítimo interesse (art. 7º, IX) e cumprimento de obrigação
              legal (art. 7º, II).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              5. Compartilhamento de dados
            </h2>
            <p>
              Não vendemos seus dados. Compartilhamos informações apenas com
              parceiros essenciais para a operação do serviço (como plataforma
              de mensagens WhatsApp Business API, processadores de pagamento e
              provedores de infraestrutura em nuvem), todos sob acordo de
              confidencialidade.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              6. Retenção de dados
            </h2>
            <p>
              Mantemos seus dados pelo período necessário para a prestação dos
              serviços contratados e pelo prazo exigido por lei. Após o
              cancelamento da conta, os dados são excluídos em até 90 dias,
              salvo obrigação legal de retenção.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              7. Seus direitos (LGPD)
            </h2>
            <p>Como titular de dados, você tem direito a:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Confirmar a existência de tratamento de seus dados;</li>
              <li>Acessar seus dados;</li>
              <li>Corrigir dados incompletos ou desatualizados;</li>
              <li>Solicitar a eliminação de dados desnecessários;</li>
              <li>Portabilidade dos dados;</li>
              <li>Revogar o consentimento quando aplicável.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              8. Segurança
            </h2>
            <p>
              Adotamos medidas técnicas e administrativas para proteger seus
              dados contra acesso não autorizado, perda ou divulgação
              indevida. Utilizamos criptografia em trânsito (HTTPS) e em
              repouso para dados sensíveis.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              9. Cookies
            </h2>
            <p>
              Utilizamos cookies essenciais para o funcionamento do serviço e
              cookies analíticos para entender como o serviço é utilizado.
              Você pode configurar seu navegador para bloquear cookies, mas
              isso pode afetar a funcionalidade do serviço.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              10. Contato e DPO
            </h2>
            <p>
              Para exercer seus direitos ou esclarecer dúvidas sobre esta
              Política, entre em contato com nosso responsável pela proteção de
              dados pelo e-mail:{" "}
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
