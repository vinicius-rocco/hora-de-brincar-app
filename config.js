// PROTOTYPE - NOT FOR PRODUCTION
// Question: (nenhuma — jogo trazido pronto; valores para afinar a dificuldade e o ritmo para 4 a 6 anos)
// Date: 2026-12-05
// Cada valor de ajuste vive aqui, com value, min, max e step. O jogo lê ao vivo por tune.<nome>.
window.CONFIG = {
  // Dificuldade adaptativa (todos os jogos de pensar)
  adapt_acertos_subir: { value: 3, min: 1, max: 6, step: 1 },     // rodadas boas seguidas para subir de nível
  adapt_erros_bom: { value: 1, min: 0, max: 4, step: 1 },          // até quantos erros a rodada ainda conta como boa
  adapt_erros_ruim: { value: 4, min: 2, max: 10, step: 1 },        // a partir de quantos erros a rodada conta como difícil
  adapt_ruins_descer: { value: 2, min: 1, max: 4, step: 1 },       // rodadas difíceis seguidas para descer de nível
  adapt_tempo_bom: { value: 1, min: 0.5, max: 3, step: 0.1 },      // multiplica o tempo esperado de cada jogo
  // Som e voz
  musica_volume: { value: 0.55, min: 0, max: 1, step: 0.05 },        // volume da música de fundo
  voz_velocidade: { value: 0.98, min: 0.6, max: 1.3, step: 0.02 },   // ritmo da fala do narrador
  // Quebra-cabeça
  quebra_guia: { value: 0.08, min: 0, max: 0.4, step: 0.01 },      // quão visível é a imagem-guia no quadro (era 0.22)
  // Memória
  memoria_entrada: { value: 1.2, min: 0.6, max: 3, step: 0.1 },   // segundos da animação das figuras chegando e misturando
  memoria_ver: { value: 1.2, min: 0.4, max: 5, step: 0.1 },        // segundos com as figuras à mostra antes de virar
  // Cobras
  canos_reset_min: { value: 5, min: 1, max: 60, step: 1 },        // minutos com o app fechado/escondido para os Canos voltarem à fase 1
  canos_erros_sobe: { value: 2, min: 0, max: 6, step: 1 },        // vazamentos+dicas permitidos para subir de nível nos Canos
  frutas_tamanho: { value: 1.35, min: 0.8, max: 2, step: 0.05 },   // tamanho das frutas e bombas
  frutas_bonus_ar: { value: 2, min: 1, max: 5, step: 1 },         // pontos por cortar um pedaço no ar (x2 no segundo corte)
  frutas_bonus_pulo: { value: 260, min: 0, max: 600, step: 20 },   // quanto o pedaço cortado no ar pula para cima
  frutas_aviso_seg: { value: 2.4, min: 1, max: 5, step: 0.2 },      // segundos do aviso grande quando o pedido muda
  frutas_gravidade: { value: 900, min: 500, max: 1600, step: 50 },  // gravidade das frutas (px/s²)
  frutas_velocidade: { value: 0.75, min: 0.4, max: 1.5, step: 0.05 }, // velocidade geral das frutas
  frutas_intervalo: { value: 1.7, min: 0.8, max: 3, step: 0.1 },     // segundos entre levas de frutas
  frutas_bombas: { value: 0.12, min: 0, max: 0.4, step: 0.01 },      // chance de cada objeto ser bomba
  frutas_bomba_lenta: { value: 0.6, min: 0.3, max: 1, step: 0.05 },  // velocidade com bomba na tela (1 = sem câmera lenta)
  frutas_bonus_pavio: { value: 5, min: 1, max: 20, step: 1 },        // pontos por cortar só o pavio da bomba
  frutas_pavio_folga: { value: 34, min: 10, max: 60, step: 2 },      // distância (px) do dedo que ainda vale como pavio
  frutas_regra_seg: { value: 14, min: 6, max: 30, step: 1 },         // segundos até o pedido mudar
  cobras_quantidade: { value: 1, min: 0.25, max: 1.5, step: 0.05 },  // multiplica as cobras de cada fase
  cobras_velocidade: { value: 11, min: 4, max: 20, step: 1 },        // quadradinhos por segundo
  // Passarinhos
  passaros_cores_inicio: { value: 5, min: 3, max: 8, step: 1 },   // galhos cheios (cores) na fase 1
  passaros_cores_max: { value: 8, min: 4, max: 8, step: 1 },      // máximo de cores (8 formatos de passarinho diferentes)
  passaros_galhos_livres_inicio: { value: 1, min: 1, max: 2, step: 1 }, // galhos vazios no começo
  passaros_galhos_livres_max: { value: 2, min: 1, max: 3, step: 1 },    // máximo de galhos vazios
  // Esconde-esconde
  esconde_lupas: { value: 3, min: 1, max: 6, step: 1 },              // tentativas por bicho
  esconde_pista_seg: { value: 5.5, min: 2, max: 15, step: 0.5 },     // segundos até falar a pista
  // Formas
  formas_max: { value: 5, min: 3, max: 6, step: 1 },                 // formas por rodada (máximo)
  // Esportes (estilingue)
  estilingue_forca: { value: 3300, min: 1500, max: 5000, step: 100 }, // força extra do puxão máximo
  estilingue_puxao: { value: 160, min: 100, max: 420, step: 10 },     // quanto precisa puxar para a força máxima (px); a bola fica a essa distância + 60 do fundo
  mira_sensibilidade: { value: 0.5, min: 0.2, max: 1, step: 0.05 },   // quanto o puxão de lado desvia a bola (era 1)
  basquete_angulo: { value: 72, min: 40, max: 80, step: 1 },       // ângulo do arremesso (graus): mais alto = arco mais alto
  basquete_vmin: { value: 1200, min: 600, max: 1400, step: 10 },    // velocidade com puxão mínimo
  basquete_vmax: { value: 1480, min: 1000, max: 1800, step: 10 },  // velocidade com puxão máximo
  basquete_mira: { value: 1, min: 0.4, max: 1.6, step: 0.05 },      // quanto o puxão de lado desvia a bola no basquete
  basquete_lado: { value: 120, min: 60, max: 180, step: 10 },       // distância (px) da bola nas posições esquerda/direita
  basquete_cesta_move: { value: 80, min: 0, max: 150, step: 10 },   // quanto a cesta se move de lado (depois de 3 cestas)
  basquete_folga: { value: 160, min: 120, max: 500, step: 10 },       // quão alto acima do aro ainda vale cesta
  goleiro_alcance: { value: 70, min: 30, max: 160, step: 5 },         // até onde o goleiro se inclina (fica no chão; era 95)
  goleiro_esperteza: { value: 0.35, min: 0, max: 0.9, step: 0.05 },   // chance de adivinhar o lado (era 0.5)
  goleiro_lentidao: { value: 1.5, min: 0.6, max: 3, step: 0.1 },      // tempo do goleiro / tempo da bola (maior = mais devagar; era 0.85)
};
