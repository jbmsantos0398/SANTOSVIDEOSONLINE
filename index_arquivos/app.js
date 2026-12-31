// Funções que montam o menu, a busca, os vídeos e a paginação
const RAIZ = document.body.dataset.raiz || "";
const ATUAL = document.body.dataset.categoria || "";

// Itens criados pelo site ficam guardados no navegador até serem salvos na pasta
const CHAVE = "meusVideos";
let LOCAL = { categorias: [], videos: [] };
try { LOCAL = JSON.parse(localStorage.getItem(CHAVE)) || LOCAL; } catch {}
LOCAL.categorias.forEach(c => { if (!CATEGORIAS.some(x => x.pasta === c.pasta)) CATEGORIAS.push({ ...c, local: true }); });
LOCAL.videos.forEach(v => { if (!VIDEOS.some(x => x.titulo === v.titulo && x.link === v.link)) VIDEOS.push(v); });

function guardar(tipo, item) {
  LOCAL[tipo].push(item);
  try { localStorage.setItem(CHAVE, JSON.stringify(LOCAL)); return true; } catch { return false; }
}

const semAcento = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const nomeCategoria = pasta => (CATEGORIAS.find(c => c.pasta === pasta) || { nome: pasta }).nome;
// categoria ainda sem pasta própria abre pela página categoria.html
const linkCategoria = pasta => RAIZ + "index_arquivos/" +
  (CATEGORIAS.some(c => c.pasta === pasta && c.local) ? "categoria.html?c=" + pasta : pasta + "/index.html");

function criar(tag, props = {}, ...filhos) {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...filhos);
  return el;
}

// Descobre o tipo do link e monta o endereço do player e da capa
function analisar(link) {
  let m;
  if ((m = link.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/)))
    return { tipo: "youtube", player: "https://www.youtube.com/embed/" + m[1] + "?autoplay=1", capa: "https://i.ytimg.com/vi/" + m[1] + "/hqdefault.jpg" };
  if (/(?:drive|docs)(?:\.usercontent)?\.google\.com\//.test(link) &&
      (m = link.match(/(?:\/d\/|[?&]id=)([\w-]+)/)) && !/\/folders\//.test(link)) {
    const chave = link.match(/[?&]resourcekey=([\w-]+)/); // links antigos do Drive exigem esta chave
    const extra = chave ? "&resourcekey=" + chave[1] : "";
    return { tipo: "drive", player: "https://drive.google.com/file/d/" + m[1] + "/preview" + extra.replace("&", "?"), capa: "https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w640" + extra };
  }
  if ((m = link.match(/vimeo\.com\/(?:video\/)?(\d+)/)))
    return { tipo: "vimeo", player: "https://player.vimeo.com/video/" + m[1] + "?autoplay=1" };
  // arquivo de vídeo: endereço na internet ou caminho a partir da pasta do site (ex.: index_arquivos/videos/aula.mp4)
  const src = /^https?:\/\//i.test(link) ? link : RAIZ + encodeURI(link);
  return { tipo: "arquivo", player: src };
}

const janela = criar("dialog");
janela.addEventListener("close", () => janela.replaceChildren()); // para o vídeo ao fechar

function abrir(video) {
  if (!video.link) { alert("O link deste vídeo ainda não foi adicionado."); return; }
  const v = analisar(video.link);
  const fechar = criar("button", { className: "botao", textContent: "Fechar ✕", onclick: () => janela.close() });
  let player;
  if (v.tipo === "youtube" && location.protocol === "file:") {
    // o YouTube recusa o player em páginas abertas direto do computador (erro 153)
    player = criar("div", {},
      criar("p", { textContent: "Para o YouTube tocar aqui dentro, abra o site pelo arquivo index_arquivos/abrir-no-windows.bat ou publique em uma hospedagem." }),
      criar("a", { href: video.link, target: "_blank", rel: "noopener", textContent: "Assistir no YouTube agora" }));
  } else if (v.tipo === "arquivo") {
    player = criar("video", { src: v.player, controls: true, autoplay: true, playsInline: true });
  } else {
    player = criar("iframe", { src: v.player, allow: "autoplay; fullscreen; encrypted-media; picture-in-picture", allowFullscreen: true, referrerPolicy: "strict-origin-when-cross-origin" });
  }
  const tela = criar("div", { className: "tela" }, criar("div", { className: "barra" }, criar("strong", { textContent: video.titulo }), fechar), player);
  janela.replaceChildren(tela);
  janela.showModal();
  // abre em tela cheia (se o navegador não permitir, fica no player normal)
  // no iPhone, que não tem esse modo, o player já cobre a tela toda pelo estilo.css
  if (player.tagName !== "DIV") tela.requestFullscreen?.()
    .then(() => screen.orientation?.lock?.("landscape")).catch(() => {});
}

// Sublinha no título o que foi pesquisado (ignora acentos e maiúsculas)
function sublinhar(texto, termo) {
  const letras = [...texto.normalize("NFC")];
  let simples = "";
  const posicao = []; // letra original de cada caractere sem acento
  letras.forEach((letra, i) => {
    for (const c of semAcento(letra)) { simples += c; posicao.push(i); }
  });
  const partes = [];
  let fim = 0;
  for (let i = simples.indexOf(termo); termo && i >= 0; i = simples.indexOf(termo, i + termo.length)) {
    const de = Math.max(fim, posicao[i]), ate = posicao[i + termo.length - 1] + 1;
    partes.push(letras.slice(fim, de).join(""), criar("mark", { textContent: letras.slice(de, ate).join("") }));
    fim = ate;
  }
  partes.push(letras.slice(fim).join(""));
  return partes;
}

// Capa escolhida pela pessoa: link de imagem, link do Drive ou arquivo do site
function enderecoCapa(link) {
  if (!link) return "";
  const v = analisar(link);
  if (v.tipo === "drive") return v.capa;
  return /^https?:\/\//i.test(link) ? link : RAIZ + encodeURI(link);
}

function cartao(video, termo) {
  const v = analisar(video.link);
  const capa = criar("button", { className: "capa", onclick: () => abrir(video) });
  capa.setAttribute("aria-label", "Assistir " + video.titulo);
  const imagem = enderecoCapa(video.capa) || v.capa;
  if (imagem) {
    const img = criar("img", { src: imagem, alt: "", loading: "lazy" });
    // se a capa escolhida falhar, tenta a capa automática
    img.onerror = () => { if (v.capa && img.getAttribute("src") !== v.capa) img.src = v.capa; else img.remove(); };
    capa.append(img);
  } else if (v.tipo === "arquivo" && video.link) {
    capa.append(criar("video", { src: v.player + "#t=1", preload: "metadata", muted: true }));
  }
  const etiquetas = criar("div", { className: "etiquetas" },
    ...video.categorias.map(c => criar("a", { href: linkCategoria(c), textContent: nomeCategoria(c) })));
  return criar("article", { className: "cartao" }, capa,
    criar("div", { className: "info" }, criar("p", { className: "titulo" }, ...sublinhar(video.titulo, termo)), etiquetas));
}

function montarTopo() {
  const busca = criar("input", { className: "busca", type: "search", placeholder: ATUAL ? "Buscar em " + nomeCategoria(ATUAL) + "..." : "Buscar vídeos..." });
  busca.setAttribute("aria-label", "Buscar");
  const item = (texto, href, ativo) => criar("a", { textContent: texto, href, className: ativo ? "ativo" : "" });
  const menu = criar("nav", {},
    item("Todos", RAIZ + "index.html", !ATUAL),
    item("Criar vídeo", RAIZ + "index_arquivos/adicionar.html#video", false));
  const lista = criar("details", { className: "categorias" },
    criar("summary", { textContent: ATUAL ? "Categoria: " + nomeCategoria(ATUAL) + " ▾" : "Categorias ▾", className: ATUAL ? "ativo" : "" }),
    criar("div", {}, ...CATEGORIAS.map(c => item(c.nome, linkCategoria(c.pasta), c.pasta === ATUAL))));
  menu.children[0].after(lista);
  const topo = criar("header", {},
    criar("div", { className: "topo" }, busca),
    menu);
  document.body.prepend(topo);
  return busca;
}

// Aviso de conteúdo adulto (vale enquanto a aba estiver aberta)
const maiorDeIdade = () => { try { return sessionStorage.getItem("maior18") === "sim"; } catch { return false; } };

function avisoAdulto() {
  const entrar = criar("button", { className: "botao", textContent: "Tenho 18 anos ou mais", onclick: () => {
    try { sessionStorage.setItem("maior18", "sim"); } catch {}
    document.body.replaceChildren();
    iniciarLista(true);
  } });
  const sair = criar("button", { className: "botao", textContent: "Voltar", onclick: () => { location.href = RAIZ + "index.html"; } });
  document.body.append(criar("main", { className: "aviso18" },
    criar("h1", { textContent: "⚠ Conteúdo adulto (+18)" }),
    criar("p", { textContent: "Esta categoria é só para maiores de 18 anos." }),
    entrar, " ", sair));
}

function iniciarLista(confirmado = false) {
  const liberado = confirmado || maiorDeIdade();
  if (ATUAL === "adulto" && !liberado) { avisoAdulto(); return; }
  const busca = montarTopo();
  const titulo = criar("h1", { textContent: ATUAL ? nomeCategoria(ATUAL) : "Todos os vídeos" });
  const aviso = criar("strong", { className: "contagem" });
  aviso.setAttribute("role", "status");
  const grade = criar("div", { className: "grade" });
  const rodape = criar("footer");
  busca.after(aviso); // contagem no topo fixo, ao lado da busca
  document.body.append(criar("main", {}, titulo, grade), rodape, janela);

  // vídeos +18 só aparecem em outras páginas depois da confirmação
  const daCategoria = VIDEOS.filter(v => (!ATUAL || v.categorias.includes(ATUAL)) && (liberado || !v.categorias.includes("adulto")));
  let pagina = Number(location.hash.replace("#pagina=", "")) || 1;

  function mostrar() {
    const termo = semAcento(busca.value.trim());
    const lista = daCategoria.filter(v => semAcento(v.titulo).includes(termo));
    const total = Math.max(1, Math.ceil(lista.length / VIDEOS_POR_PAGINA));
    pagina = Math.min(Math.max(1, pagina), total);
    grade.replaceChildren(...lista.slice((pagina - 1) * VIDEOS_POR_PAGINA, pagina * VIDEOS_POR_PAGINA).map(v => cartao(v, termo)));
    const achados = lista.length === 1 ? "1 vídeo encontrado" : lista.length + " vídeos encontrados";
    aviso.textContent = !lista.length ? "Nenhum vídeo encontrado." : termo ? achados + " para \"" + busca.value.trim() + "\"." : "";

    const botao = (texto, destino, desativado, ativo) => criar("button", {
      textContent: texto, disabled: desativado, className: ativo ? "ativo" : "",
      onclick: () => { pagina = destino; history.replaceState(null, "", "#pagina=" + pagina); mostrar(); scrollTo(0, 0); }
    });
    // mostra no máximo 5 números ao redor da página atual
    const inicio = Math.max(1, Math.min(pagina - 2, total - 4));
    const numeros = [];
    for (let n = inicio; n <= Math.min(total, inicio + 4); n++) numeros.push(botao(n, n, false, n === pagina));
    rodape.replaceChildren(botao("‹ Anterior", pagina - 1, pagina === 1), ...numeros, botao("Próxima ›", pagina + 1, pagina === total));
  }

  busca.addEventListener("input", () => { pagina = 1; mostrar(); });
  mostrar();
}
