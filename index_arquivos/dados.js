// ============================================================
//  CATEGORIAS E VÍDEOS  (é o único arquivo que você precisa editar)
// ============================================================

const VIDEOS_POR_PAGINA = 12;

// "pasta" = nome da pasta dentro de index_arquivos (sem acentos e sem espaços)
const CATEGORIAS = [
  { pasta: "acao", nome: "Ação" },
  { pasta: "adolescente", nome: "Adolescente" },
  { pasta: "animacao", nome: "Animação" },
  { pasta: "anime", nome: "Anime" },
  { pasta: "artes-marciais", nome: "Artes Marciais" },
  { pasta: "aventura", nome: "Aventura" },
  { pasta: "biografia", nome: "Biografia" },
  { pasta: "catastrofe", nome: "Catástrofe" },
  { pasta: "classicos", nome: "Clássicos" },
  { pasta: "clipes", nome: "Clipes" },
  { pasta: "comedia", nome: "Comédia" },
  { pasta: "comedia-romantica", nome: "Comédia Romântica" },
  { pasta: "crime", nome: "Crime" },
  { pasta: "culinaria", nome: "Culinária" },
  { pasta: "curtas", nome: "Curtas" },
  { pasta: "desenhos", nome: "Desenhos" },
  { pasta: "documentario", nome: "Documentário" },
  { pasta: "dorama", nome: "Dorama" },
  { pasta: "drama", nome: "Drama" },
  { pasta: "educativo", nome: "Educativo" },
  { pasta: "epico", nome: "Épico" },
  { pasta: "espionagem", nome: "Espionagem" },
  { pasta: "esportes", nome: "Esportes" },
  { pasta: "familia", nome: "Família" },
  { pasta: "fantasia", nome: "Fantasia" },
  { pasta: "faroeste", nome: "Faroeste" },
  { pasta: "ficcao", nome: "Ficção" },
  { pasta: "filmes", nome: "Filmes" },
  { pasta: "guerra", nome: "Guerra" },
  { pasta: "historia", nome: "História" },
  { pasta: "infantil", nome: "Infantil" },
  { pasta: "jogos", nome: "Jogos" },
  { pasta: "misterio", nome: "Mistério" },
  { pasta: "musica", nome: "Música" },
  { pasta: "musical", nome: "Musical" },
  { pasta: "nacional", nome: "Nacional" },
  { pasta: "natal", nome: "Natal" },
  { pasta: "natureza", nome: "Natureza" },
  { pasta: "noticias", nome: "Notícias" },
  { pasta: "novelas", nome: "Novelas" },
  { pasta: "parodia", nome: "Paródia" },
  { pasta: "podcasts", nome: "Podcasts" },
  { pasta: "policial", nome: "Policial" },
  { pasta: "politica", nome: "Política" },
  { pasta: "reality-show", nome: "Reality Show" },
  { pasta: "religioso", nome: "Religioso" },
  { pasta: "romance", nome: "Romance" },
  { pasta: "series", nome: "Séries" },
  { pasta: "shows", nome: "Shows" },
  { pasta: "sobrenatural", nome: "Sobrenatural" },
  { pasta: "super-herois", nome: "Super-Heróis" },
  { pasta: "suspense", nome: "Suspense" },
  { pasta: "tecnologia", nome: "Tecnologia" },
  { pasta: "terror", nome: "Terror" },
  { pasta: "tutoriais", nome: "Tutoriais" },
  { pasta: "tv", nome: "Tv" },
  { pasta: "viagem", nome: "Viagem" },
  { pasta: "vlogs", nome: "Vlogs" },
  { pasta: "videos", nome: "Videos" },
  { pasta: "exemplos", nome: "Exemplos MP4" },
  { pasta: "tv", nome: "Tv" },





  { pasta: "adulto", nome: "Adulto (+18)" }
];

// Capa (opcional): acrescente , capa: "https://.../imagem.jpg"  na linha do vídeo
// Um vídeo pode estar em várias categorias: categorias: ["animacao", "infantil"]
// Links aceitos: YouTube, Google Drive, Vimeo ou arquivo .mp4 / .webm
// Google Drive: https://drive.google.com/file/d/ID_DO_ARQUIVO/view
//   (compartilhe como "Qualquer pessoa com o link")
const VIDEOS = [
  // Cole o link do filme entre as aspas de link





  { titulo: "ISTV - Tv", capa: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhgY6K89Rag4d21yIpnLwm7W4VpRPrTORboj-KLz5e_T2aYcwustg_TKS9j-PKG-vh1k4nPDD9Y1ZoTPjG7BnQ5ktv6Wth_yw28jCH9tDEHVD4uhgtddukdnMqxd9moSW8tG1Ca8R3JFlFqvcP1TFLxJ-5yc8S6PfIFP7J7yYHa0oITYnDXiHLCMBTOFXw/s200/ISTV.webp", link: "https://video10.logicahost.com.br/redeistv/redeistv/main_stream.m3u8", categorias: ["tv", "filmes"] },

  { titulo: "CARAVANA PLAY - Tv", capa: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjv68xjWCnNLU5yVel0CHnB6HkBuACJ-69dY5VI_COJJQ9slZvWIDmvSAH-e4bVYSmPmnABoO1SIcg5kJGaC4D9kfM3ZXrVuEM_dN3-ifsBnYoeizsyLZwaaUsT9jOKHmjcT9BBta_p36veEuD1sJBGG4kK47N4_p4fiJ5Rp-wy4ewwo13pLU_yELfj9lk/s200/CARAVANA%20PLAY.webp", link: "https://stmv2.voxtvhd.com.br/keynni6990/keynni6990/playlist.m3u8", categorias: ["tv", "filmes"] },

  { titulo: "TV SONATA - Tv", capa: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjPPGZG5AZpYH5fdiW8zJLZ3A2tVyZfguzX4HwLnJEoD12vR4U-Zvz8UyhqkFzOG-RE58d980mLn9d1Al4zzDUwb4CAEpor6v3uAtUusWkvKynl3AiaWxBLPpgrPyQDEiy50DwU9vSduSlfTbzRPF_BJIsh_n-9_kPcmv70IBiRA-NVJPRFfH2cauZzZMg/s200/TV%20SONATA.webp", link: "https://play.tvsonata.com.br/LiveApp/streams/tvsonata.m3u8", categorias: ["tv", "filmes"] },

  { titulo: "CHAMEI JAIANE PARA UMA REVANCHE NA SINUCA | SERÁ QUE GANHO DESSA VEZ?", capa: "IMAGEM", link: "https://youtu.be/wiApFkQVmno", categorias: ["videos"] },

  { titulo: "TV CHANNEL NETWORK - Tv", capa: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjFzqhc8absonaeNnKouHEIwjE68xRPK82CD86X2mf95CycZoEbndgPBZiAj28Pgnhc0wMu7izfZ8JjxYUP8MrVWoDcoVMf-tCIeNaK38cIWlOsDFnBwDR5nse7mWZsFCtlQPbuF7YLr5RYkPP3Wh5sQxoQCoRWVUyAT32dHvs6NzDi9xEO7frVbVCbCIo/w200-h100/TV%20CHANNEL%20NETWORK.webp", link: "https://tvchannel.tvr.ovh/video28392/video28392/chunklist_w1441956170.m3u8", categorias: ["tv", "filmes"] },

  { titulo: "Tolerancia.Zero", link: "https://drive.google.com/file/d/1IbPzGOoT4jNmJ4SJSC4-M3DolDZBGLnC/view?usp=sharing", categorias: ["filmes"] },

  { titulo: "Sem título", capa: "https://m.media-amazon.com/images/I/81mNlSsJTVL._AC_UF1000,1000_QL80_.jpg", link: "https://api.raindrop.io/v2/raindrop/1981007199/file?type=video/mp4", categorias: ["filmes"] },

  { titulo: "NOME⚫", capa: "IMAGEM⚫", link: "https://www.w3schools.com/html/mov_bbb.mp4⚫", categorias: ["exemplos⚫", "infantil⚫"] },







  { titulo: "NOME⚫", capa: "IMAGEM⚫", link: "https://www.w3schools.com/html/mov_bbb.mp4⚫", categorias: ["exemplos⚫", "infantil⚫"] },












  { titulo: "REDE BRASIL - Tv", capa: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhoJqjfminoRXVElIp3h-dhiL5UvBmG54iSv9aMmvPxrqjZ0iIkbnD8qOostLLWhc19LzyPvvC2xN9TFzjt7zMs_Yxclz1EW8Po8CucFTZQRGok1jV0gE2KFNDqm5cYQrQSMOoXj8w0B1X4t-3CgJyGmR32TOCDX7GXHujoCowhDmIWBVQUM04yZpk4GX0/s200/REDE%20BRASIL.webp", link: "https://redebrasil.nuvemplay.live/hls/stream.m3u8", categorias: ["tv", "filmes"] }
];
