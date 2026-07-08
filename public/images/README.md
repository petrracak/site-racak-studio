# Assets do site — onde colocar cada imagem

Quando as imagens e a logo reais chegarem, basta salvá-las nas pastas abaixo com
os nomes indicados. Nenhuma lógica de componente precisa mudar — só troque/adicione
o arquivo e aponte o componente para ele (os pontos de troca estão comentados no código).

## logo/
As duas versões da logo enviadas:
- `logo-full-dark.png`  → wordmark com texto escuro (uso sobre fundo claro — padrão do site)
- `logo-full-light.png` → wordmark com texto branco (uso sobre fundo escuro / overlays)

Ponto de troca: `src/components/brand/Logo.tsx` (instruções no topo do arquivo).
Hoje a logo é renderizada em SVG/texto pelo componente `<Logo />` + `<BrandMark />`.

## hero/
- Imagem/vídeo principal da Home. Ponto de uso: `src/components/home/Hero.tsx`
  (substituir o `<ImagePlaceholder label="Imagem / vídeo: Hero Home" />`).

## sobre/
- `petr-racak.jpg` → foto do fundador. Usada em:
  - `src/components/home/FounderTeaser.tsx`
  - `src/app/sobre/page.tsx`

## portfolio/
- Uma subpasta por projeto: `portfolio/<slug>/capa.jpg`, etc.
- Preencha os dados em `src/lib/projects.ts` e aponte o campo `image` para o arquivo real.
  (Enquanto `image` for `null`, o card usa o placeholder automático.)

> Regra geral: todo espaço de imagem hoje usa o componente `<ImagePlaceholder />`,
> com um label discreto dizendo exatamente o que deve entrar ali.
