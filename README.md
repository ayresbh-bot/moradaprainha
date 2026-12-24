# Morada Prainha

Site estático da Morada Prainha, pronto para publicação na Hostinger.

## Publicação

- Os arquivos públicos ficam na raiz do repositório, incluindo o `index.html`.
- Na Hostinger, use o branch `main`, diretório de origem `./` e diretório raiz `public_html`.
- O deploy publica os arquivos do site diretamente em `public_html`.

## Atualizar o blog

1. Edite `assets/blog-posts.json`.
2. Rode `node scripts/generate-blog.mjs`.
3. Envie as alterações para o branch `main` e faça o deploy pela Hostinger.

O site é estático e não precisa de um processo de build na hospedagem.
