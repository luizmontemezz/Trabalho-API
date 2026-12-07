const API_BASE = "https://proxy.cors.dev/https://api.deezer.com";
const RESULTADOS_POR_PAGINA = 12;

// Chaves do localStorage
const STORAGE_HISTORICO = "somaria_historico";
const STORAGE_ESTADO = "somaria_estado";
const MAX_HISTORICO = 6;

const formulario = document.querySelector("#form-busca");
const campoBusca = document.querySelector("#termo");
const grade = document.querySelector("#resultados");
const statusBusca = document.querySelector("#status");
const paginacao = document.querySelector("#paginacao");
const botaoAnterior = document.querySelector("#anterior");
const botaoProximo = document.querySelector("#proximo");
const paginaAtualTexto = document.querySelector("#pagina-atual");
const ordenarSelect = document.querySelector("#ordenar");
const containerHistorico = document.querySelector("#historico-buscas");

let termoAtual = "";
let paginaAtual = 0;
let totalResultados = 0;
let musicasAtuais = [];
let ordemAtual = "relevance";

// --- Funções de localStorage ---
function carregarHistorico() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_HISTORICO)) || [];
  } catch {
    return [];
  }
}

function salvarNoHistorico(termo) {
  const limpo = termo.trim();
  if (!limpo) return;

  const historico = carregarHistorico().filter(
    (item) => item.toLowerCase() !== limpo.toLowerCase()
  );
  historico.unshift(limpo);
  localStorage.setItem(
    STORAGE_HISTORICO,
    JSON.stringify(historico.slice(0, MAX_HISTORICO))
  );
  renderizarHistorico();
}

function limparHistorico() {
  localStorage.removeItem(STORAGE_HISTORICO);
  renderizarHistorico();
}

function renderizarHistorico() {
  const historico = carregarHistorico();
  containerHistorico.replaceChildren();

  if (!historico.length) {
    containerHistorico.hidden = true;
    return;
  }

  containerHistorico.hidden = false;

  const rotulo = document.createElement("span");
  rotulo.className = "historico-titulo";
  rotulo.textContent = "Recentes:";
  containerHistorico.appendChild(rotulo);

  historico.forEach((termo) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "tag-historico";
    botao.textContent = termo;
    botao.addEventListener("click", () => {
      campoBusca.value = termo;
      buscarMusicas(termo);
    });
    containerHistorico.appendChild(botao);
  });

  const botaoLimpar = document.createElement("button");
  botaoLimpar.type = "button";
  botaoLimpar.className = "limpar-historico";
  botaoLimpar.textContent = "Limpar";
  botaoLimpar.addEventListener("click", limparHistorico);
  containerHistorico.appendChild(botaoLimpar);
}

function salvarEstado() {
  const estado = {
    termo: termoAtual,
    pagina: paginaAtual,
    ordem: ordemAtual,
  };
  localStorage.setItem(STORAGE_ESTADO, JSON.stringify(estado));
}

function restaurarEstado() {
  renderizarHistorico();

  try {
    const estadoSalvo = JSON.parse(localStorage.getItem(STORAGE_ESTADO));
    if (!estadoSalvo || !estadoSalvo.termo) return;

    termoAtual = estadoSalvo.termo;
    paginaAtual = estadoSalvo.pagina || 0;
    ordemAtual = estadoSalvo.ordem || "relevance";

    campoBusca.value = termoAtual;
    ordenarSelect.value = ordemAtual;
    buscarMusicas(termoAtual, false);
  } catch (erro) {
    console.warn("Não foi possível restaurar o estado anterior:", erro);
  }
}
// -------------------------------

function formatarDuracao(segundos) {
  const minutos = Math.floor(segundos / 60);
  const resto = segundos % 60;
  return `${minutos}:${String(resto).padStart(2, "0")}`;
}

function mostrarStatus(mensagem, tipo = "") {
  statusBusca.textContent = mensagem;
  statusBusca.className = `status ${tipo}`;
}

function criarCartao(musica) {
  const artigo = document.createElement("article");
  artigo.className = "cartao";

  const imagem = document.createElement("img");
  imagem.className = "capa";
  imagem.src = musica.album?.cover_medium || "";
  imagem.addEventListener("error", () => {
    imagem.style.visibility = "hidden";
    imagem.alt = "Capa indisponível";
  }, { once: true });
  imagem.alt = `Capa do álbum ${musica.album?.title || "sem título"}`;
  imagem.loading = "lazy";

  const titulo = document.createElement("h3");
  titulo.className = "nome-musica";
  titulo.textContent = musica.title;

  const artista = document.createElement("p");
  artista.className = "artista";
  artista.textContent = musica.artist?.name || "Artista desconhecido";

  const detalhes = document.createElement("div");
  detalhes.className = "detalhes";

  const duracao = document.createElement("span");
  duracao.className = "duracao";
  duracao.textContent = formatarDuracao(musica.duration || 0);

  const link = document.createElement("a");
  link.className = "link-deezer";
  link.href = musica.link;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Ouvir no Deezer ↗";

  detalhes.append(duracao, link);
  artigo.append(imagem, titulo, artista, detalhes);
  return artigo;
}

function renderizarMusicas(musicas) {
  grade.replaceChildren();
  if (!musicas.length) {
    mostrarStatus("Nenhuma música encontrada. Tente outro termo.");
    paginacao.hidden = true;
    return;
  }

  const fragmento = document.createDocumentFragment();
  musicas.forEach((musica) => fragmento.appendChild(criarCartao(musica)));
  grade.appendChild(fragmento);
  mostrarStatus(`${totalResultados.toLocaleString("pt-BR")} resultado(s) encontrado(s).`);
  atualizarPaginacao();
}

function ordenarMusicas(musicas) {
  const copia = [...musicas];
  if (ordemAtual === "title") {
    copia.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
  }
  if (ordemAtual === "artist") {
    copia.sort((a, b) =>
      (a.artist?.name || "").localeCompare(b.artist?.name || "")
    );
  }
  if (ordemAtual === "duration") {
    copia.sort((a, b) => (a.duration || 0) - (b.duration || 0));
  }
  return copia;
}

function atualizarPaginacao() {
  const totalPaginas = Math.max(1, Math.ceil(totalResultados / RESULTADOS_POR_PAGINA));
  paginacao.hidden = totalResultados <= RESULTADOS_POR_PAGINA;
  paginaAtualTexto.textContent = `Página ${paginaAtual + 1} de ${totalPaginas}`;
  botaoAnterior.disabled = paginaAtual === 0;
  botaoProximo.disabled = (paginaAtual + 1) * RESULTADOS_POR_PAGINA >= totalResultados;
}

async function buscarMusicas(termo, novaBusca = true) {
  if (novaBusca) {
    termoAtual = termo.trim();
    paginaAtual = 0;
  }
  if (!termoAtual) return;

  mostrarStatus("Carregando músicas...");
  grade.replaceChildren();
  paginacao.hidden = true;

  const indice = paginaAtual * RESULTADOS_POR_PAGINA;
  const url = `${API_BASE}/search?q=${encodeURIComponent(termoAtual)}&index=${indice}&limit=${RESULTADOS_POR_PAGINA}`;

  try {
    const resposta = await fetch(url);
    if (!resposta.ok) throw new Error(`Erro HTTP: ${resposta.status}`);
    const dados = await resposta.json();

    if (dados.error) throw new Error(dados.error.message || "Não foi possível consultar o Deezer.");

    musicasAtuais = dados.data || [];
    totalResultados = dados.total || 0;

    if (novaBusca) salvarNoHistorico(termoAtual);
    salvarEstado();

    renderizarMusicas(ordenarMusicas(musicasAtuais));
  } catch (erro) {
    console.error("Falha ao buscar músicas:", erro);
    grade.replaceChildren();
    paginacao.hidden = true;
    mostrarStatus("Não foi possível carregar os resultados. Verifique sua conexão ou tente novamente.", "erro");
  }
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const termo = campoBusca.value.trim();
  if (termo) buscarMusicas(termo);
});

botaoAnterior.addEventListener("click", () => {
  if (paginaAtual > 0) {
    paginaAtual--;
    buscarMusicas(termoAtual, false);
  }
});

botaoProximo.addEventListener("click", () => {
  if ((paginaAtual + 1) * RESULTADOS_POR_PAGINA < totalResultados) {
    paginaAtual++;
    buscarMusicas(termoAtual, false);
  }
});

ordenarSelect.addEventListener("change", () => {
  ordemAtual = ordenarSelect.value;
  salvarEstado();
  if (musicasAtuais.length) renderizarMusicas(ordenarMusicas(musicasAtuais));
});

// Inicializa com os dados salvos no navegador
restaurarEstado();