'use strict';
/* Paleta de 12 cores. Cada linha: nome, cor escolhida e doze tons tirados dela (mesma matiz):
   seis para o modo claro e os mesmos seis para o escuro, nesta ordem:
   bloco por fazer, bloco feito, letra forte, letra miúda, barra cheia do projeto, itens do projeto. */
const Cores = (() => {
  const PALETA = [
    ['Roxo', '#5b5bd6', '#d7d6fe #eeeefe #2b2b6c #40438d #bebcff #eaeafe #37345f #201f34 #e3e3fe #c6c5f7 #4e478c #24233d'],
    ['Violeta', '#9340c9', '#ebcdfe #f7ebff #46215f #60377e #dfacff #f4e5ff #492c59 #291b31 #f1defd #dcbcf0 #693a83 #2f1e39'],
    ['Rosa', '#c22e8b', '#fec8ea #fee9f6 #5a1640 #792c59 #ffa0de #fee3f3 #562847 #301928 #fcdbef #eeb7da #7d3266 #371b2e'],
    ['Vermelho', '#cf3434', '#fecdcd #feebeb #621514 #822c28 #feaaac #fee5e5 #5c282b #33191a #fedddd #f7b8b9 #86323a #3b1c1d'],
    ['Laranja', '#c2500c', '#fecfb6 #ffece2 #5b2000 #803103 #ffaf81 #ffe6d9 #553019 #2f1c12 #fbe0d2 #ecc0a7 #7c401a #372013'],
    ['Mostarda', '#8f6400', '#e9dab3 #f6f0e0 #483001 #664600 #dbc282 #f4ebd7 #44391e #262114 #ede6d4 #d6caac #625023 #2c2616'],
    ['Oliva', '#647a12', '#d7e1b4 #eff3e0 #2f3b00 #445503 #bfcd83 #eaefd7 #393e1f #212314 #e4e9d5 #c8cfac #505824 #252916'],
    ['Verde', '#237f35', '#bbe8c5 #e3f6e7 #024212 #0c5d20 #8ed9a1 #dbf3e0 #23432c #16261a #d8ecdc #b2d5ba #2a5f3a #192c1d'],
    ['Turquesa', '#0b7a86', '#bbe4e7 #e3f4f5 #033d44 #045861 #8dd2d8 #dbf1f3 #234043 #162426 #d8eaec #b2d2d4 #2a5b5f #192a2b'],
    ['Azul', '#2470cc', '#c1deff #e7f1fe #01346c #184c8d #9ac8fe #dfeefe #203c5b #152332 #d6e8fe #afcef2 #275486 #17283a'],
    ['Marrom', '#85603f', '#ebd7c5 #f7eee7 #4e2c09 #674423 #ddbea1 #f5eae0 #45382c #27201a #eee4dc #d7c7ba #634e3b #2d251e'],
    ['Cinza', '#5b6b82', '#d4dbe8 #edf0f6 #28364b #3f4e64 #bac4da #e8ecf3 #363b43 #1f2226 #e3e6ec #c5cbd5 #4c5361 #24262c']
  ].map(([nome, cor, tons]) => ({ nome, cor, tons: tons.split(' ') }));
  /* cores usadas no computador → a equivalente daqui (só na hora de mostrar; os dados não mudam) */
  const IGUAIS = { '#2a78d6': '#2470cc', '#0e8f9c': '#0b7a86', '#2f9e44': '#237f35', '#7f9a1c': '#647a12', '#c98a06': '#8f6400', '#e0661b': '#c2500c', '#e5484d': '#cf3434', '#d6409f': '#c22e8b', '#9c5bd6': '#9340c9', '#8a6a4a': '#85603f', '#64748b': '#5b6b82' };
  const porCor = new Map(PALETA.map((p) => [p.cor, p]));
  const canais = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const valida = (c) => (/^#[0-9a-f]{6}$/i.test(c || '') ? c.toLowerCase() : PALETA[0].cor);
  function achar(c) {
    c = valida(c);
    const p = porCor.get(IGUAIS[c] || c);
    if (p) return p;
    const v = canais(c), longe = (x) => canais(x.cor).reduce((s, n, i) => s + (n - v[i]) ** 2, 0);
    return PALETA.reduce((a, b) => (longe(b) < longe(a) ? b : a));
  }
  const NOMES = ['bloco', 'feito', 'forte', 'miudo', 'cheio', 'itens'];
  return {
    PALETA, valida,
    cor: (c) => achar(c).cor,
    tons(c, escuro) { const t = achar(c).tons.slice(escuro ? 6 : 0); return Object.fromEntries(NOMES.map((n, i) => [n, t[i]])); },
    /* uma cor que ainda não apareceu na lista */
    livre(lista) { const u = new Set(lista.map((x) => achar(x.cor).cor)); return (PALETA.find((p) => !u.has(p.cor)) || PALETA[lista.length % PALETA.length]).cor; },
    clarear: (c) => `#${canais(achar(c).cor).map((v) => Math.round(v * 0.62 + 255 * 0.38).toString(16).padStart(2, '0')).join('')}`,
  };
})();
