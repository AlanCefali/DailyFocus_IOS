'use strict';
/* Os dados têm o mesmo formato do DailyFocus para Android e do Organizador do computador:
   { categorias: [{id, nome}], projetos: [{id, nome, cor, icone, categoria, status, prazo, descricao, criado, itens: [{id, texto, feito, feito_em}]}],
     atividades: [{id, nome, cor, icone, dias, extras, feitos, so, lembrete, criado, arquivada, arquivada_em}] }
   Ficam no próprio iPhone, no localStorage do aplicativo. */
const Cofre = (() => {
  const chave = (n) => `df-${n}`;
  return {
    ler: (n) => localStorage.getItem(chave(n)) || '',
    /* só grava se ninguém mudou desde a leitura (a página pode estar aberta em duas abas) */
    trocar(n, antes, depois) {
      if ((localStorage.getItem(chave(n)) || '') !== antes) return false;
      localStorage.setItem(chave(n), depois);
      return true;
    },
  };
})();

const Dados = (() => {
  const STATUS = { ativo: 'Em andamento', pausado: 'Pausado', concluido: 'Concluído' };
  const lista = (x) => (Array.isArray(x) ? x.filter((v) => v && typeof v === 'object') : []);
  const dias = (x) => [...new Set((Array.isArray(x) ? x : []).filter((k) => /^\d{4}-\d\d-\d\d$/.test(k)))].sort();
  const hora = (x) => (/^([01]\d|2[0-3]):[0-5]\d$/.test(x || '') ? x : null);
  const id = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  /* completa o que faltar e joga fora o que não serve; campos desconhecidos ficam como estão */
  function normalizar(d) {
    d = d && typeof d === 'object' && !Array.isArray(d) ? d : {};
    const categorias = lista(d.categorias).map((c) => ({ ...c, id: c.id || id('c'), nome: String(c.nome ?? '') }));
    const cats = new Set(categorias.map((c) => c.id));
    return {
      ...d, categorias,
      projetos: lista(d.projetos).map((p) => ({
        ...p, id: p.id || id('p'), nome: String(p.nome ?? ''), descricao: String(p.descricao ?? ''), cor: Cores.valida(p.cor),
        status: STATUS[p.status] ? p.status : 'ativo', prazo: p.prazo || null, criado: p.criado || Agenda.hoje(), categoria: cats.has(p.categoria) ? p.categoria : null,
        itens: lista(p.itens).map((i) => ({ ...i, id: i.id || id('i'), texto: String(i.texto ?? ''), feito: !!i.feito, feito_em: i.feito ? i.feito_em || null : null })),
      })),
      atividades: lista(d.atividades).map((a) => {
        const r = {
          ...a, id: a.id || id('a'), nome: String(a.nome ?? ''), cor: Cores.valida(a.cor), criado: a.criado || Agenda.hoje(), arquivada: !!a.arquivada,
          dias: (Array.isArray(a.dias) ? a.dias : []).filter((w) => Number.isInteger(w) && w >= 0 && w <= 6), feitos: dias(a.feitos), extras: dias(a.extras),
        };
        if (r.lembrete !== undefined && !hora(r.lembrete)) delete r.lembrete;
        if (r.so !== undefined && !/^\d{4}-\d\d-\d\d$/.test(r.so || '')) delete r.so;
        return r;
      }),
    };
  }

  /* lê, aplica a mudança e grava; se alguém gravou no meio, começa de novo */
  function mudar(nome, prepara, fn) {
    for (let i = 0; i < 6; i++) {
      const antes = Cofre.ler(nome), d = prepara(antes ? JSON.parse(antes) : {});
      fn(d);
      const depois = JSON.stringify(d);
      if (depois === antes || Cofre.trocar(nome, antes, depois)) return d;
    }
    throw new Error('Não consegui gravar os dados.');
  }

  const AJUSTES = { lingua: 'pt', tema: 'claro', lembretes: { manha: { ligado: true, hora: '08:00' }, noite: { ligado: true, hora: '20:00' } } };
  function ajustar(a) {
    a = a && typeof a === 'object' ? a : {};
    const l = a.lembretes || {}, k = a.calendario || {}, um = (x, p) => ({ ligado: x && x.ligado !== undefined ? !!x.ligado : p.ligado, hora: hora(x && x.hora) || p.hora });
    return {
      ...a, lingua: Lingua.vale(a.lingua) ? a.lingua : AJUSTES.lingua, tema: ['claro', 'escuro', 'celular'].includes(a.tema) ? a.tema : AJUSTES.tema,
      lembretes: { manha: um(l.manha, AJUSTES.lembretes.manha), noite: um(l.noite, AJUSTES.lembretes.noite) },
      calendario: { postos: { ...k.postos }, apagar: Calendario.validos(k.apagar) },
    };
  }

  return {
    STATUS, id, hora, normalizar,
    ler: () => { const t = Cofre.ler('dados'); return normalizar(t ? JSON.parse(t) : {}); },
    alterar: (fn) => mudar('dados', normalizar, fn),
    lerAjustes: () => { const t = Cofre.ler('ajustes'); return ajustar(t ? JSON.parse(t) : {}); },
    alterarAjustes: (fn) => mudar('ajustes', ajustar, fn),
  };
})();
