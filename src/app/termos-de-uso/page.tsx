import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos de Uso do site da Racak Studio LTDA.",
  robots: { index: false },
};

const sections: LegalSection[] = [
  {
    heading: "Aceitação dos termos",
    paragraphs: [
      "Ao acessar e utilizar o site da Racak Studio LTDA, você concorda com estes Termos de Uso. Caso não concorde com qualquer disposição aqui prevista, recomendamos que não utilize o site.",
      "Estes termos podem ser atualizados periodicamente. A versão vigente é sempre a publicada nesta página.",
    ],
  },
  {
    heading: "Escopo do site",
    paragraphs: [
      "Este site tem caráter institucional e informativo, apresentando os serviços de design e webdesign oferecidos pela Racak Studio. As informações aqui disponibilizadas não constituem, por si só, proposta comercial vinculante.",
      "Qualquer contratação de serviços é formalizada por meio de proposta e contrato específicos, acordados diretamente com o estúdio.",
    ],
  },
  {
    heading: "Propriedade intelectual",
    paragraphs: [
      "Todo o conteúdo deste site, incluindo textos, layout, identidade visual, marca, logotipos, ilustrações e demais elementos gráficos, é de titularidade da Racak Studio LTDA ou de seus licenciadores, e é protegido pela legislação de propriedade intelectual.",
      "É vedada a reprodução, distribuição ou uso do conteúdo sem autorização prévia e por escrito, salvo nos casos permitidos por lei.",
    ],
  },
  {
    heading: "Responsabilidades",
    paragraphs: [
      "A Racak Studio empenha-se para manter as informações do site corretas e atualizadas, mas não garante que estejam livres de erros ou permanentemente disponíveis.",
      "O uso do site é de responsabilidade do usuário. A Racak Studio não se responsabiliza por eventuais danos decorrentes do uso ou da impossibilidade de uso do site.",
    ],
  },
  {
    heading: "Links para terceiros",
    paragraphs: [
      "O site pode conter links para páginas de terceiros, como redes sociais e canais de contato. A Racak Studio não se responsabiliza pelo conteúdo, pelas políticas ou pelas práticas desses sites externos.",
    ],
  },
  {
    heading: "Contato",
    paragraphs: [
      "Dúvidas sobre estes Termos de Uso podem ser encaminhadas pelos canais de contato informados no site.",
    ],
  },
];

export default function TermosPage() {
  return <LegalPage eyebrow="Legal" title="Termos de Uso" sections={sections} />;
}
