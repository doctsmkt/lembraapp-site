"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Como o LembraApp se conecta com minha agenda?",
    answer:
      "O LembraApp oferece integração nativa com os principais sistemas de gestão de clínicas e consultórios do Brasil, como iClinic, Doctoralia, HiDoctor e Google Agenda. A configuração leva menos de 5 minutos e não requer nenhum conhecimento técnico. Nosso suporte acompanha você em cada etapa.",
  },
  {
    question: "Os pacientes precisam instalar algum aplicativo?",
    answer:
      "Não. Os lembretes chegam diretamente pelo WhatsApp que o paciente já usa no dia a dia. Basta ter o número de celular cadastrado na sua agenda. O paciente confirma ou cancela a consulta com uma resposta simples na conversa.",
  },
  {
    question: "O que acontece quando um paciente cancela?",
    answer:
      "Quando um paciente cancela via WhatsApp, você recebe uma notificação imediata no seu painel. O horário é automaticamente marcado como disponível, e você pode oferecer a vaga para outro paciente em lista de espera — tudo de forma automática.",
  },
  {
    question: "Posso personalizar o texto dos lembretes?",
    answer:
      "Sim! Você pode personalizar completamente as mensagens — texto, horários de envio, quantas vezes o lembrete é disparado antes da consulta e até o nome da clínica. Oferecemos modelos prontos para você começar rapidamente.",
  },
  {
    question: "Como funciona o período de teste gratuito?",
    answer:
      "Você tem 14 dias para testar todas as funcionalidades do plano Pro sem pagar nada e sem precisar cadastrar cartão de crédito. Se ao final do período você decidir não continuar, simplesmente não há cobrança. Caso queira seguir, basta escolher o plano ideal para a sua clínica.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-3">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-200 hover:border-green-300"
        >
          <button
            onClick={() => toggle(index)}
            className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-green-50 transition-colors duration-150"
            aria-expanded={openIndex === index}
          >
            <span className="font-semibold text-gray-900 pr-4 text-base leading-snug">
              {faq.question}
            </span>
            <ChevronDown
              className={`flex-shrink-0 w-5 h-5 text-green-600 transition-transform duration-200 ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ${
              openIndex === index ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="px-6 pb-5 pt-0">
              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
