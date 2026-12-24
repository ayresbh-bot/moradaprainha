# Morada Prainha — site onepage

Protótipo estático responsivo para a Morada Prainha, inspirado na direção visual da Pousada3D e construído com o material enviado pela proprietária.

## Estrutura

- index.html: homepage onepage em português, inglês, francês e espanhol.
- acomodacoes/: páginas individuais das cinco cabanas e dos quatro studios com página oficial ativa; Cabana 2 fica fora da navegação porque a página oficial está indisponível.
- assets/styles.css: sistema visual, responsividade e animações.
- assets/site.js: idioma, navegação mobile, cards, páginas de acomodação e encaminhamento de reservas.
- assets/fotos/: fotografias enviadas para o projeto e imagens reais das galerias oficiais de cada acomodação. As fotos das acomodações foram clareadas e ajustadas em cor, contraste e nitidez sem alterar o conteúdo ou os móveis dos ambientes.
- assets/nascer-do-sol.mp4: vídeo completo de 55 segundos, convertido para 1080p, sem áudio e otimizado para carregamento web.

## Busca e reservas HSystem

O formulário abre os resultados do motor HBook em uma nova aba. Ele monta a URL de `hbook.hsystem.com.br/booking` com o identificador da Morada, as datas no formato `DD/MM/AAAA`, o número de adultos, o número de crianças, uma idade por criança e o idioma selecionado no site. A busca, a escolha da acomodação e a continuação da reserva acontecem no HSystem.

Esse encaminhamento usa os parâmetros de URL do motor de reservas; não depende de uma API de reservas nem de um script incorporado do HSystem.

## Antes de publicar

- Revisar os dados de contato do rodapé e o texto nos quatro idiomas.
- Substituir o símbolo visual provisório pelo logotipo oficial, caso exista uma versão vetorial.
- Confirmar com HSystem se o `companyId` e os códigos de idioma usados pelo site estão corretos para a conta da Morada.
- Confirmar com HSystem a configuração de pagamento aplicada ao fluxo final de reserva.
