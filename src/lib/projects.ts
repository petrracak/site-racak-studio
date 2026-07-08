/**
 * Projetos do portfólio — PLACEHOLDERS estruturados.
 * Os projetos reais serão enviados depois. Para publicar um projeto real:
 *   1. Salve as imagens em /public/images/portfolio/<slug>/
 *   2. Preencha os campos abaixo (título, cliente, categoria, contexto, resultado).
 *   3. Aponte `image` para o arquivo real (hoje é null => usa ImagePlaceholder).
 */

export type Category = "Design" | "Webdesign";

export type Project = {
  slug: string;
  client: string;
  title: string;
  category: Category;
  context: string; // placeholder — substituir pelo contexto real do case
  result: string; // placeholder — substituir pelo resultado real
  image: string | null; // caminho da imagem real, ou null p/ placeholder
};

export const projects: Project[] = [
  {
    slug: "projeto-01",
    client: "Nome do Cliente",
    title: "Página de vendas de lançamento",
    category: "Webdesign",
    context: "Contexto do projeto — substituir pelo texto real do case.",
    result: "Resultado percebido — substituir pelo dado real.",
    image: null,
  },
  {
    slug: "projeto-02",
    client: "Nome do Cliente",
    title: "Identidade visual e brandbook",
    category: "Design",
    context: "Contexto do projeto — substituir pelo texto real do case.",
    result: "Resultado percebido — substituir pelo dado real.",
    image: null,
  },
  {
    slug: "projeto-03",
    client: "Nome do Cliente",
    title: "Site institucional",
    category: "Webdesign",
    context: "Contexto do projeto — substituir pelo texto real do case.",
    result: "Resultado percebido — substituir pelo dado real.",
    image: null,
  },
  {
    slug: "projeto-04",
    client: "Nome do Cliente",
    title: "Pack de criativos para tráfego",
    category: "Design",
    context: "Contexto do projeto — substituir pelo texto real do case.",
    result: "Resultado percebido — substituir pelo dado real.",
    image: null,
  },
  {
    slug: "projeto-05",
    client: "Nome do Cliente",
    title: "Funil de captura completo",
    category: "Webdesign",
    context: "Contexto do projeto — substituir pelo texto real do case.",
    result: "Resultado percebido — substituir pelo dado real.",
    image: null,
  },
  {
    slug: "projeto-06",
    client: "Nome do Cliente",
    title: "Materiais de lançamento",
    category: "Design",
    context: "Contexto do projeto — substituir pelo texto real do case.",
    result: "Resultado percebido — substituir pelo dado real.",
    image: null,
  },
];

export const categories: ("Todos" | Category)[] = ["Todos", "Webdesign", "Design"];
