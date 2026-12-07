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
Site quando aberto pela primeira vez:
<img width="1916" height="916" alt="image" src="https://github.com/user-attachments/assets/488978e6-19d3-40fc-8229-2a5e2c01ced5" />

Resultado de uma pesquisa:
<img width="1917" height="915" alt="image" src="https://github.com/user-attachments/assets/4e3f67d6-ca93-4c6f-897f-1a33c5df8983" />

Opções de ordenação:
<img width="1912" height="916" alt="image" src="https://github.com/user-attachments/assets/c7d04f72-a0b8-4fc1-a995-a84893612f4b" />

O site salva suas pesquisas:
<img width="1917" height="920" alt="image" src="https://github.com/user-attachments/assets/5c954e09-75cd-4115-bc11-c1561440ca55" />

## Observação
Os dados e links das músicas são fornecidos pelo Deezer. A aplicação é um projeto acadêmico e não possui vínculo oficial com a plataforma.
