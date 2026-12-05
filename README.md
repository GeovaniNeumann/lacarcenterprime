# LA Car Center Prime

Site institucional (single page, estático) — React 18, Vite, TypeScript e Tailwind CSS v3.

## Como rodar
Requer Node.js 18 ou superior (recomendado 20+).

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # produção (pasta dist/)
npm run preview   # testa o build
```

## Imagens (obrigatório)
Copie para `public/`: `lalogo.webp`, `lahero.webp`, `laabout.webp` e `1.webp` a `6.webp`.

## Antes de publicar
- Informe os links reais de Facebook e Instagram em `src/data/siteData.ts`.
- Revise os textos institucionais (`src/sections/About.tsx`) e as descrições dos serviços.
- Em `index.html`, use URL absoluta em `og:image`.
- Confira o ano do copyright em `src/data/siteData.ts`.

## Estrutura
```
src/
  components/  peças reutilizáveis
  sections/    seções da página
  data/        siteData.ts (textos, contatos, listas)
  hooks/       useScrolled, useReveal, useOverlay
```
Cores personalizadas em `tailwind.config.js`.

## Publicação
Envie a pasta `dist/` para Vercel, Netlify ou qualquer hospedagem estática.
O formulário abre o WhatsApp (5541998073755); nenhum dado é armazenado.
