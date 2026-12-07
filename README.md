# Somaria — Catálogo musical

Aplicação web desenvolvida para pesquisar músicas, artistas e álbuns utilizando dados do catálogo do Deezer.

## Integrantes
- Luiz F.
- Vitor

## API utilizada
- **Deezer API** — endpoint de pesquisa: `https://api.deezer.com/search`
- A aplicação consulta a API por meio de um proxy HTTPS para permitir a comunicação pelo navegador.

## Funcionalidades
- Pesquisa por nome de música, artista ou álbum.
- Exibição de capa, título, artista, duração e link para ouvir no Deezer.
- Histórico das últimas seis pesquisas salvo no `localStorage`.
- Restauração da última pesquisa, página e ordenação.
- Ordenação por relevância, nome da música, artista ou duração.
- Paginação com botões de anterior e próximo.
- Mensagens de carregamento, resultados vazios e falhas na consulta.
- Interface responsiva para computador e celular.

## Tecnologias
HTML5 semântico · CSS3 (Flexbox, Grid e Media Queries) · JavaScript (Fetch, async/await e DOM) · localStorage.

## Como executar localmente
1. Baixe ou clone este repositório.
2. Mantenha `index.html`, `style.css` e `script.js` na mesma pasta.
3. Abra a pasta no Visual Studio Code ou editor semelhante.
4. Execute `index.html` com a extensão Live Server ou outro servidor local.
5. Faça uma busca por uma música ou artista.

É necessária conexão com a internet. O proxy público usado pelo projeto pode apresentar instabilidade ou limites próprios.

## Capturas de tela
Adicione aqui prints ou um GIF da aplicação funcionando antes de entregar o repositório, conforme solicitado no enunciado.

## Observação
Os dados e links das músicas são fornecidos pelo Deezer. A aplicação é um projeto acadêmico e não possui vínculo oficial com a plataforma.
