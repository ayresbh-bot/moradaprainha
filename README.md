# Morada Prainha

Site estático da Morada Prainha, com páginas de acomodações e o Diário da Morada.

## Estrutura

- `dist/` — arquivos publicados do site, imagens, vídeo, páginas de acomodações e matérias.
- `scripts/generate-blog.mjs` — gera as páginas das matérias e atualiza o sitemap usando `dist/assets/blog-posts.json`.

## Atualizar o blog

1. Edite `dist/assets/blog-posts.json`.
2. Rode `node scripts/generate-blog.mjs`.
3. Publique o conteúdo de `dist/` no servidor web.

O site não precisa de um processo de build para ser servido: a pasta `dist/` contém os arquivos estáticos prontos.
