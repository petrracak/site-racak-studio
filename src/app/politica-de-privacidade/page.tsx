import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Política de Privacidade do site da Racak Studio LTDA.",
  robots: { index: false },
};

const sections: LegalSection[] = [
  {
    heading: "Quais dados coletamos",
    paragraphs: [
      "Coletamos os dados que você fornece voluntariamente ao preencher o formulário de contato, como nome, e-mail, WhatsApp, nome do negócio e a mensagem enviada.",
      "Podemos também coletar dados de navegação de forma agregada e anônima, por meio de cookies e ferramentas de análise, para entender o uso do site.",
    ],
  },
  {
    heading: "Como usamos os dados",
    paragraphs: [
      "Os dados de contato são utilizados exclusivamente para responder à sua solicitação, dar andamento ao atendimento comercial e enviar propostas relacionadas aos serviços da Racak Studio.",
      "Não vendemos nem compartilhamos seus dados pessoais com terceiros para fins de marketing.",
    ],
  },
  {
    heading: "Base legal e consentimento",
    paragraphs: [
      "O tratamento dos dados coletados via formulário tem como base o seu consentimento e o interesse legítimo de responder ao contato iniciado por você, nos termos da Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).",
    ],
  },
  {
    heading: "Cookies",
    paragraphs: [
      "Este site pode utilizar cookies para melhorar a experiência de navegação e medir audiência. Você pode configurar o seu navegador para bloquear ou alertar sobre o uso de cookies, ciente de que algumas funcionalidades podem ser afetadas.",
    ],
  },
  {
    heading: "Armazenamento e segurança",
    paragraphs: [
      "Adotamos medidas razoáveis para proteger os dados coletados contra acesso não autorizado, perda ou uso indevido. Os dados são mantidos apenas pelo tempo necessário para as finalidades descritas ou conforme exigido por lei.",
    ],
  },
  {
    heading: "Seus direitos",
    paragraphs: [
      "Você pode solicitar, a qualquer momento, o acesso, a correção, a portabilidade ou a exclusão dos seus dados pessoais, bem como revogar o consentimento, entrando em contato pelos canais informados no site.",
    ],
  },
  {
    heading: "Contato para questões de privacidade",
    paragraphs: [
      "Para exercer seus direitos ou esclarecer dúvidas sobre esta Política de Privacidade, entre em contato com a Racak Studio LTDA pelos canais de atendimento disponíveis no site.",
    ],
  },
];

export default function PrivacidadePage() {
  return <LegalPage eyebrow="Legal" title="Política de Privacidade" sections={sections} />;
}
