'use strict';
/* As telas. Cada função recebe o contexto c = { S: estado, D: dados, J: ajustes, escuro } e devolve HTML.
   data-a = o que o toque faz (ver Acoes em app.js); data-i = o que muda ao digitar; data-c = o que muda ao escolher;
   data-f = formulário; data-k = chave que mantém o mesmo elemento de uma tela para a outra (e, com ele, as transições e o foco). */
const Telas = (() => {
  const A = Agenda, I = Icones, B = Icones.BOTOES, ORDEM = 'M4 6h9M4 12h7M4 18h4M17 5v14M14 16l3 3l3-3';
  const esc = (t) => String(t).replace(/[&<>"']/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]));
  const risco = (d, t = 24, g = 2) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const cheio = (d, t) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
  const maiuscula = (t) => t[0].toUpperCase() + t.slice(1);
  const minuscula = (t) => (t.length > 1 && t[1] === t[1].toLowerCase() ? t[0].toLowerCase() + t.slice(1) : t);
  /* largura da maior palavra do nome, em letras (em): com ela a letra do bloco diminui antes de partir a palavra */
  const regua = document.createElement('canvas').getContext('2d'), larguras = new Map(), PEDACO = /[\u3000-\u9fff\uff00-\uffef]|[^\s\u3000-\u9fff\uff00-\uffef]+/g; // em chinês a linha pode quebrar entre dois caracteres quaisquer
  function palavra(nome) {
    if (!larguras.has(nome)) { regua.font = '700 100px Ubuntu, sans-serif'; larguras.set(nome, Math.max(1, ...(nome.match(PEDACO) || []).map((p) => regua.measureText(p).width / 100)).toFixed(2)); }
    return larguras.get(nome);
  }
  const disco = (x, t) => `<span class="disco" style="--cor:${Cores.cor(x.cor)}">${risco(I.de(x).d, t)}</span>`;
  const quando = (k) => { const n = A.distancia(k, A.hoje()); return n === 0 ? T('hoje') : n === 1 ? T('amanhã') : n === -1 ? T('ontem') : T('em {0}', A.extenso(k)); };

  const botoes = (c) => `<div class="botoes"><button type="button" class="redondo" data-a="tema" aria-label="${c.escuro ? T('Mudar para o modo claro') : T('Mudar para o modo escuro')}">${risco(I.por(c.escuro ? 'sol' : 'dormir').d, 22)}</button><button type="button" class="redondo" data-a="ajustes" aria-label="${T('Configurações')}">${risco(B.ajustes, 22)}</button></div>`;

  /* ---------- atividades do dia ---------- */
  function semana({ S, D }) {
    const h = A.hoje();
    return `<div class="semana" role="group" aria-label="${T('Últimos sete dias')}" data-k="semana">${[6, 5, 4, 3, 2, 1, 0].map((n) => {
      const k = A.soma(h, -n), p = A.progresso(D, k);
      return `<button type="button" data-a="dia" data-v="${k}" aria-pressed="${k === S.dia}" aria-label="${T('{0}, {1}, {2} de {3} feitas', A.DIA[A.sem(k)], A.extenso(k), p.f, p.t)}"><small>${A.D3[A.sem(k)]}</small><b>${A.data(k).getDate()}</b><i style="--p:${p.t ? Math.round(100 * p.f / p.t) : 0}%"></i></button>`;
    }).join('')}</div>`;
  }

  function bloco({ S, escuro }, a) {
    const f = A.feita(a, S.dia), n = A.sequencia(a, A.hoje()).atual, v = Cores.tons(a.cor, escuro), cor = Cores.cor(a.cor), id = esc(a.id);
    const cores = f ? `--bloco:${v.feito};--forte:${v.miudo};--miudo:${v.miudo};--cor:${cor}` : `--bloco:${v.bloco};--forte:${v.forte};--miudo:${v.miudo};--risco:${escuro ? v.forte : cor}`;
    return `<li class="bloco${f ? ' feito' : ''}" data-k="${id}" style="${cores}"><button type="button" class="marca" data-a="marcar" data-segura="editar" data-id="${id}" aria-pressed="${f}"><span class="dentro"><span class="icone">${risco(I.de(a).d)}${f ? `<span class="selo">${risco(B.visto, 11, 4.4)}</span>` : ''}</span><span class="texto"><span class="nome${a.nome.length > 18 ? ' longo' : ''}" style="--palavra:${palavra(a.nome)}">${esc(a.nome)}</span>${f ? '' : `<span class="dias">${a.lembrete ? T('{0}, às {1}', A.diasTxt(a), a.lembrete) : A.diasTxt(a)}</span>`}</span></span></button><button type="button" class="fogo${n ? '' : ' zero'}" data-a="verAtividade" data-id="${id}" aria-label="${T('{0}, {1} seguidos, abrir calendário', esc(a.nome), n)}">${cheio(B.chama, 19)}<span>${n}</span></button></li>`;
  }

  function recado({ S, D }, p) {
    const h = A.hoje(), amanha = A.junta(A.lista(D, A.soma(h, 1)).map((a) => esc(a.nome)));
    if (!A.vivas(D).length && !p.t) return `<li class="recado leve" data-k="recado"><b>${T('Comece por aqui')}</b><p>${T('Adicione a primeira atividade: escolha o ícone, a cor e os dias.')}</p><button type="button" class="botao" data-a="escrever">${T('Adicionar atividade')}</button><button type="button" class="botao" data-a="importar">${T('Trazer uma cópia')}</button></li>`;
    if (p.f < p.t) return '';
    if (S.dia !== h) return `<li class="recado${p.t ? '' : ' leve'}" data-k="recado"><b>${p.t ? T('Dia completo') : T('Dia livre')}</b><p>${p.t ? T('Nada ficou para trás neste dia.') : T('Nada na agenda deste dia.')}</p></li>`;
    return `<li class="recado${p.t ? '' : ' leve'}" data-k="recado"><b>${p.t ? T('Dia completo') : T('Dia livre')}</b><p>${amanha ? T('Amanhã: {0}.', amanha) : T('Nada na agenda de amanhã.')}</p></li>`;
  }

  function hoje(c) {
    const { S, D } = c, p = A.progresso(D, S.dia), longe = S.dia !== A.hoje();
    return `<section class="pagina" data-k="hoje"${c.preso}><header class="topo"><div class="cabecalho"><div class="titulo"><h1>${A.DIA[A.sem(S.dia)]}</h1>${botoes(c)}</div><p class="data"><span>${T('{0}, {1}', A.extenso(S.dia), p.t ? T(p.t === 1 ? '{0} de {1} feita' : '{0} de {1} feitas', p.f, p.t) : T('nada na agenda'))}</span>${longe ? `<button type="button" class="elo" data-a="dia" data-v="hoje">${T('Ir para hoje')}</button>` : ''}</p></div>${S.painel ? '' : semana(c)}</header>
<ul class="blocos">${A.lista(D, S.dia).map((a) => bloco(c, a)).join('')}${recado(c, p)}</ul></section>`;
  }

  /* ---------- calendário ---------- */
  function calendario(c) {
    const { S, D, escuro } = c, h = A.hoje(), a = D.atividades.find((x) => x.id === S.filtro), nd = new Date(S.ano, S.mes + 1, 0).getDate();
    const fichas = [`<button type="button" class="ficha" data-a="filtro" data-v="" aria-pressed="${!a}">${T('Todas')}</button>`].concat(A.atuais(D).map((x) => {
      const sel = a === x, cor = Cores.cor(x.cor);
      return `<button type="button" class="ficha comicone" data-a="filtro" data-v="${esc(x.id)}" aria-pressed="${sel}" style="--cor:${cor};--letra:#fff"><span style="color:${sel ? '#fff' : escuro ? Cores.clarear(x.cor) : cor}">${risco(I.de(x).d, 20)}</span>${esc(x.nome)}</button>`;
    })).join('');
    let dias = '';
    for (let i = 1; i <= nd; i++) {
      const k = A.iso(new Date(S.ano, S.mes, i)), fut = k > h, cls = [];
      let rot = A.extenso(k);
      if (k === h) cls.push('hoje');
      if (a) {
        if (A.feita(a, k)) { cls.push('sim'); rot = T('{0}, feito', rot); } else if (!fut && A.ativaEm(a, k) && A.agendada(a, k)) { cls.push('falta'); rot = T('{0}, não feito', rot); }
      } else if (!fut) {
        const p = A.progresso(D, k), q = p.t ? p.f / p.t : -1;
        if (p.t) { cls.push(q === 1 ? 'tudo' : q >= 0.5 ? 'meio' : q > 0 ? 'pouco' : 'falta'); rot = T('{0}, {1} de {2}', rot, p.f, p.t); }
      }
      dias += `<button type="button" class="${cls.join(' ')}" data-a="${a ? 'marcarDia' : 'dia'}" data-v="${k}" aria-label="${rot}"${fut ? ' disabled' : ''}${i === 1 ? ` style="grid-column-start:${A.sem(k) + 1}"` : ''}>${i}</button>`;
    }
    const r = A.resumoMes(D, S.ano, S.mes, a, h), q = a && A.sequencia(a, h);
    const numeros = a ? [[q.atual, T('seguidos agora')], [q.melhor, T('maior sequência')], [r.taxa, T('da agenda')]] : [[r.taxa, T('da agenda')], [r.cheios, r.cheios === 1 ? T('dia completo') : T('dias completos')], [r.marcas, r.marcas === 1 ? T('marcação') : T('marcações')]];
    return `<section class="corpo calendario" data-k="calendario"${c.preso}><div class="titulo"><h1>${T('Calendário')}</h1>${botoes(c)}</div>
<div class="fichas rola" role="group" aria-label="${T('Atividade')}">${fichas}</div>
${a ? `<div class="umaso" data-k="umaso">${disco(a, 26)}<span class="quem"><b>${esc(a.nome)}</b><span>${a.arquivada ? T('{0}, arquivada', maiuscula(A.diasTxt(a))) : maiuscula(A.diasTxt(a))}</span></span><button type="button" class="elo" data-a="editar" data-id="${esc(a.id)}">${T('Editar')}</button></div>` : ''}
<div class="mes" data-k="mes"><h2>${maiuscula(A.mesAno(S.ano, S.mes))}</h2><div><button type="button" data-a="mes" data-v="-1" aria-label="${T('Mês anterior')}">${risco(B.antes, 22, 2.4)}</button><button type="button" data-a="mes" data-v="1" aria-label="${T('Próximo mês')}">${risco(B.depois, 22, 2.4)}</button></div></div>
<div class="grade" data-k="grade-${S.ano}-${S.mes}"${a ? ` style="--cor:${Cores.cor(a.cor)}"` : ''}>${A.D3.map((d) => `<span>${d}</span>`).join('')}${dias}</div>
<div class="numeros" data-k="numeros">${numeros.map(([v, n]) => `<p><b>${v}</b><span>${n}</span></p>`).join('')}</div>
<p class="dica" data-k="dica">${a ? T('Toque num dia para marcar ou desmarcar.') : T('Toque num dia para abrir a lista dele.')}</p></section>`;
  }

  /* ---------- projetos ---------- */
  function prazo(p) {
    if (!p.prazo) return null;
    const n = A.distancia(p.prazo, A.hoje());
    return { perto: n <= 7, texto: n < -1 ? T('Atrasado {0} dias', -n) : n === -1 ? T('Venceu ontem') : n === 0 ? T('Vence hoje') : n === 1 ? T('Vence amanhã') : n <= 7 ? T('Vence em {0} dias', n) : T('Prazo: {0}', A.extenso(p.prazo)) };
  }

  function projeto({ S, escuro }, p) {
    const v = Cores.tons(p.cor, escuro), cor = Cores.cor(p.cor), id = esc(p.id), t = p.itens.length, f = p.itens.filter((i) => i.feito).length;
    const fim = p.status === 'concluido' || (t > 0 && f === t), prox = p.itens.find((i) => !i.feito), pz = fim ? null : prazo(p), aberto = S.projeto === p.id, texto = S.itens[p.id] || '';
    const linha = fim ? T('Concluído') : p.status === 'pausado' ? T('Pausado') : pz && pz.perto ? pz.texto : prox ? T('Próximo: {0}', minuscula(prox.texto)) : T('Sem itens ainda');
    const nota = [pz && !pz.perto ? pz.texto : pz && p.status === 'pausado' ? pz.texto : '', p.descricao].filter(Boolean).join('\n');
    return `<div class="projeto${fim ? ' fim' : ''}" data-k="${id}" style="--itens:${v.itens};--cheio:${v.cheio};--forte:${v.forte};--miudo:${v.miudo};--cor:${cor};--risco:${escuro ? v.forte : cor};--p:${fim ? 100 : t ? Math.round(100 * f / t) : 0}%"><button type="button" class="barra" data-a="abrir" data-segura="editarProjeto" data-id="${id}" aria-expanded="${aberto}"><span class="icone">${risco(I.de(p).d, 32)}${fim ? `<span class="selo">${risco(B.visto, 13, 4.4)}</span>` : ''}</span><span class="texto"><span class="nome${p.nome.length > 21 ? ' longo' : ''}">${esc(p.nome)}</span><span class="sub"><span>${esc(linha)}</span>${t ? `<b>${T('{0} de {1}', f, t)}</b>` : ''}</span></span></button>${aberto ? `<div data-k="dentro">${nota ? `<p class="nota" data-k="nota">${esc(nota)}</p>` : ''}<ul data-k="itens">${p.itens.map((i) => `<li data-k="${esc(i.id)}"><button type="button" class="item" data-a="item" data-id="${id}" data-v="${esc(i.id)}" aria-pressed="${i.feito}"><span class="caixa">${risco(B.visto, 15, 3.8)}</span><span>${esc(i.texto)}</span></button></li>`).join('')}</ul><form class="novoitem" data-k="novo" data-f="item" data-id="${id}">${risco('M12 5.5v13M5.5 12h13', 24, 2.4)}<input type="text" autocomplete="off" maxlength="200" enterkeyhint="done" data-i="itemNovo" data-id="${id}" aria-label="${T('Adicionar item em {0}', esc(p.nome))}" placeholder="${T('Adicionar item')}" value="${esc(texto)}">${texto.trim() ? `<button type="submit" data-k="mais" aria-label="${T('Adicionar item')}">${risco(B.visto, 24, 2.6)}</button>` : `<button type="button" data-k="editar" data-a="editarProjeto" data-id="${id}" aria-label="${T('Editar {0}', esc(p.nome))}">${risco(B.lapis, 23)}</button>`}</form></div>` : ''}</div>`;
  }

  function projetos(c) {
    const { D } = c, doGrupo = (g) => D.projetos.filter((p) => p.status === 'ativo' && p.categoria === g);
    const grupos = D.categorias.map((g) => [g.id, g.nome, doGrupo(g.id)]);
    const temCategoria = grupos.some((g) => g[2].length);
    grupos.push(['_sem', temCategoria ? T('Sem categoria') : '', doGrupo(null)], ['_pausado', T('Pausados'), D.projetos.filter((p) => p.status === 'pausado')], ['_concluido', T('Concluídos'), D.projetos.filter((p) => p.status === 'concluido')]);
    return `<section class="corpo projetos" data-k="projetos"${c.preso}><div class="titulo"><h1>${T('Projetos')}</h1>${botoes(c)}</div>${grupos.filter((g) => g[2].length).map(([id, nome, l]) => `<div class="categoria" data-k="g-${esc(id)}">${nome ? `<h2 data-k="titulo">${esc(nome)}</h2>` : ''}${l.map((p) => projeto(c, p)).join('')}</div>`).join('')}${D.projetos.length ? '' : `<div class="recado leve" data-k="vazio"><b>${T('Nenhum projeto')}</b><p>${T('Escreva embaixo o nome do primeiro. Depois é só abrir e adicionar os itens.')}</p></div>`}</section>`;
  }

  /* ---------- adicionar atividade ou projeto ---------- */
  function painel(c) {
    const { S, D, escuro } = c, proj = S.tela === 'projetos', w = S.painel, dica = proj ? T('Adicionar projeto') : T('Adicionar atividade'), nome = w ? w.nome : '', n = novo(c);
    const campo = `<div class="campo${w ? ' comicone' : ''}" data-k="campo">${w ? `<button type="button" class="qual" data-k="qual" data-a="icones" data-v="nova" aria-label="${T('Ícone: {0}. Escolher ícone e cor', n.icone.nome)}" style="--cor:${n.cor}">${risco(n.icone.d, 26)}</button>` : ''}<input type="text" id="campo" data-k="nome" autocomplete="off" autocapitalize="sentences" maxlength="60" enterkeyhint="done" data-i="nome" data-foco="escrever" aria-label="${proj ? T('Nome do projeto') : T('Nome da atividade')}" placeholder="${dica}" value="${esc(nome)}"><button type="submit" data-k="mais" aria-label="${T('Adicionar')}">${risco(B.mais, 22, 2.6)}</button></div>`;
    if (!w) return `<form class="painel" data-k="painel" data-f="nova"${c.preso}>${campo}</form>`;
    const fora = proj || nome.trim() ? [] : A.fora(D, A.hoje()).filter((a) => !a.so);
    const partes = [`<div class="cabeca" data-k="cabeca"><h2>${proj ? T('Novo projeto') : T('Nova atividade')}</h2><button type="button" class="elo" data-a="cancelar">${T('Cancelar')}</button></div>`];
    if (fora.length) partes.push(`<div class="grupo" data-k="fora"><p>${T('Fora da agenda hoje')}</p><div class="fichas rola">${fora.map((a) => { const v = Cores.tons(a.cor, escuro); return `<button type="button" class="ficha fora" data-a="incluir" data-id="${esc(a.id)}" aria-label="${T('Adicionar {0} hoje', esc(a.nome))}" style="--bloco:${v.bloco};--forte:${v.forte}">${risco(I.de(a).d, 22)}${esc(a.nome)}${risco(B.mais, 16, 2.6)}</button>`; }).join('')}</div></div>`);
    if (proj) partes.push(`<div class="fichas rola" data-k="cats" role="group" aria-label="${T('Categoria')}">${categorias(D, w.cat, 'cat')}</div>`);
    else {
      partes.push(segmentos('repete', w.repete, [['hoje', T('Só hoje')], ['todo', T('Todo dia')], ['dias', T('Escolher')]], T('Quando repete')));
      if (w.repete === 'dias') partes.push(sete('diaNovo', w.dias));
    }
    partes.push(`<div class="linhaicones" data-k="icones" role="group" aria-label="${T('Ícone')}">${n.linha.map((x) => `<button type="button" class="bola" data-k="${x.id}" data-a="iconeNovo" data-v="${x.id}" aria-pressed="${x === n.icone}" aria-label="${x.nome}" style="--cor:${n.cor}">${risco(x.d, 26)}</button>`).join('')}<button type="button" class="elo" data-k="todos" data-a="icones" data-v="nova">${T('Ver todos')}</button></div>`);
    return `<form class="painel aberto" data-k="painel" data-f="nova"${c.preso}>${partes.join('')}${campo}</form>`;
  }
  /* o ícone e a cor que a novidade vai ter, com as sugestões pelo nome */
  function novo({ S, D }) {
    const w = S.painel || {}, sug = I.sugere(w.nome || '', true), icone = w.icone ? I.por(w.icone) : sug.certo || I.por('estrela'), perto = sug.lista.slice(0, 5);
    return { icone, cor: w.cor || Cores.livre(S.tela === 'projetos' ? D.projetos : A.atuais(D)), linha: perto.includes(icone) ? perto : [icone, ...perto.slice(0, 4)] };
  }
  const segmentos = (a, valor, opcoes, nome) => `<div class="segmentos" data-k="${a}" role="group" aria-label="${nome}">${opcoes.map(([v, n]) => `<button type="button" data-a="${a}" data-v="${v}" aria-pressed="${v === valor}">${n}</button>`).join('')}</div>`;
  const sete = (a, dias) => `<div class="sete" data-k="${a}" role="group" aria-label="${T('Dias da semana')}">${A.D3.map((n, w) => `<button type="button" data-a="${a}" data-v="${w}" aria-pressed="${dias.includes(w)}" aria-label="${A.DIA[w]}">${n}</button>`).join('')}</div>`;
  const categorias = (D, sel, a) => [...D.categorias.map((g) => [g.id, g.nome]), ['', T('Sem categoria')]].map(([v, n]) => `<button type="button" class="ficha" data-k="c-${esc(v)}" data-a="${a}" data-v="${esc(v)}" aria-pressed="${(sel || '') === v}">${esc(n)}</button>`).join('') + `<button type="button" class="ficha" data-k="c-nova" data-a="novaCategoria" data-v="${a}">${risco(B.mais, 18, 2.6)}${T('Nova')}</button>`;

  /* ---------- ícone e cor ---------- */
  function icones(c) {
    const { S, D } = c, n = S.icones === 'nova' ? novo(c) : null, x = n ? null : alvo(D, S.icones);
    const icone = n ? n.icone : I.de(x), cor = n ? n.cor : Cores.cor(x.cor), nome = n ? S.painel.nome.trim() || (S.tela === 'projetos' ? T('Novo projeto') : T('Nova atividade')) : x.nome;
    return `<div class="veu" data-k="icones" data-camada${S.pergunta ? ' inert' : ''}><button type="button" class="sai" data-a="voltar" aria-label="${T('Fechar')}" tabindex="-1"></button><div class="folha" role="dialog" aria-modal="true" aria-label="${T('Ícone e cor')}"><div class="cabeca"><span class="disco" style="--cor:${cor}">${risco(icone.d, 30)}</span><span class="quem"><b>${esc(nome)}</b><span>${T('Ícone: {0}', icone.nome)}</span></span><button type="button" class="botao" data-a="voltar">${T('Pronto')}</button></div>
<div class="doze" role="group" aria-label="${T('Cor')}">${Cores.PALETA.map((p) => `<button type="button" data-a="cor" data-v="${p.cor}" aria-pressed="${p.cor === cor}" aria-label="${T(p.nome)}"><span style="--cor:${p.cor}"></span></button>`).join('')}</div>
<div class="corpo catalogo">${I.GRUPOS.map((g) => `<div role="group" aria-label="${T(g.nome)}"><h3>${T(g.nome)}</h3><div class="seis">${g.icones.map((i) => `<button type="button" class="bola" data-a="icone" data-v="${i.id}" aria-pressed="${i === icone}" aria-label="${i.nome}" style="--cor:${cor}">${risco(i.d, 26)}</button>`).join('')}</div></div>`).join('')}</div></div></div>`;
  }
  const alvo = (D, id) => D.atividades.find((a) => a.id === id) || D.projetos.find((p) => p.id === id);

  /* ---------- linhas de ajuste ---------- */
  const linha = (o) => {
    const dentro = `${o.antes || (o.icone ? risco(o.icone, 24) : '')}<span class="diz"><b>${o.nome}</b>${o.sub ? `<span>${o.sub}</span>` : ''}</span>${o.depois || ''}`, k = o.k ? ` data-k="${o.k}"` : '', cls = `linha${o.perigo ? ' perigo' : ''}${o.apagada ? ' desligado' : ''}`;
    return o.a ? `<button type="button" class="${cls}"${k} data-a="${o.a}"${o.id ? ` data-id="${esc(o.id)}"` : ''}${o.v !== undefined ? ` data-v="${esc(o.v)}"` : ''}>${dentro}</button>` : `<div class="${cls}"${k}>${dentro}</div>`;
  };
  const chave = (a, ligado, nome) => `<button type="button" class="chave" role="switch" aria-checked="${ligado}" data-a="${a}" aria-label="${nome}"><i></i></button>`;
  const hora = (c, valor, nome, id = '', vazio = T('Definir')) => `<label class="hora${valor ? '' : ' vazia'}"><span aria-hidden="true">${valor || vazio}</span><input type="time" data-c="${c}" data-id="${esc(id)}" aria-label="${nome}" value="${valor || ''}"></label>`;
  const tira = (a, id, nome) => `<button type="button" data-a="${a}" data-id="${esc(id)}" aria-label="${nome}">${risco(B.fechar, 20, 2.2)}</button>`;

  /* ---------- editar ---------- */
  function editar(c) {
    const { S, D } = c, e = S.editar, x = alvo(D, e.id), at = D.atividades.includes(x);
    return `<div class="veu" data-k="editar" data-camada${S.pergunta || S.icones ? ' inert' : ''}><button type="button" class="sai" data-a="voltar" aria-label="${T('Fechar')}" tabindex="-1"></button><div class="folha" role="dialog" aria-modal="true" aria-label="${T('Editar {0}', esc(x.nome))}"><div class="cabeca"><button type="button" data-a="icones" data-v="${esc(x.id)}" aria-label="${T('Ícone: {0}. Trocar ícone e cor', I.de(x).nome)}">${disco(x, 30)}</button><input type="text" autocomplete="off" autocapitalize="sentences" maxlength="${at ? 60 : 80}" enterkeyhint="done" data-i="campo" data-campo="nome" aria-label="${T('Nome')}" value="${esc(e.valores.nome ?? x.nome)}"><button type="button" class="botao" data-a="voltar">${T('Pronto')}</button></div>
<div class="corpo grupos">${at ? editarAtividade(c, x) : editarProjeto(c, x)}</div></div></div>`;
  }

  function editarAtividade(c, a) {
    const { D, J } = c, repete = a.so ? 'so' : !a.dias.length || a.dias.length === 7 ? 'todo' : 'dias', vivas = A.atuais(D), i = vivas.indexOf(a), h = A.hoje(), id = esc(a.id);
    const partes = [`<section data-k="ico"><div class="cartao">${linha({ icone: B.paleta, nome: T('Trocar ícone e cor'), a: 'icones', v: a.id, depois: risco(B.depois, 20) })}</div></section>`];
    partes.push(`<section data-k="dias"><h2>${T('Dias')}</h2>${segmentos('repeteDe', repete, [...(a.so ? [['so', T('Só {0}', quando(a.so))]] : []), ['todo', T('Todo dia')], ['dias', T('Escolher')]], T('Quando repete'))}${repete === 'dias' ? sete('diaDe', a.dias) : ''}</section>`);
    if (!a.arquivada) {
      const falta = Calendario.situacao(D, J, a.id).novos.length, posto = J.calendario.postos[a.id];
      const sub = !a.lembrete ? T('Escolha um horário para avisar') : falta ? T('Falta pôr no Calendário') : posto ? T('O Calendário avisa nos dias dela') : T('Esse horário já passou');
      partes.push(`<section data-k="lembrete"><h2>${T('Lembrete')}</h2><div class="cartao">${linha({ k: 'hora', icone: B.sino, nome: a.lembrete ? T('Avisar às') : T('Sem lembrete'), sub, depois: hora('lembrete', a.lembrete, T('Horário do lembrete de {0}', esc(a.nome)), a.id) + (a.lembrete ? `<span class="par">${tira('semLembrete', a.id, T('Tirar o lembrete'))}</span>` : '') })}${falta ? aoCalendario(c, a.id) : ''}</div></section>`);
    }
    partes.push(`<section data-k="mais"><div class="cartao">${i < 0 ? '' : linha({ k: 'ordem', icone: ORDEM, nome: T('Posição na lista'), sub: T('{0}ª de {1}', i + 1, vivas.length), depois: `<span class="par"><button type="button" data-a="mover" data-id="${id}" data-v="-1" aria-label="${T('Subir')}"${i ? '' : ' disabled'}>${risco(B.subir, 24, 2.4)}</button><button type="button" data-a="mover" data-id="${id}" data-v="1" aria-label="${T('Descer')}"${i < vivas.length - 1 ? '' : ' disabled'}>${risco(B.descer, 24, 2.4)}</button></span>` })}${A.ehExtra(a, h) && !A.feita(a, h) ? linha({ k: 'hoje', icone: B.fechar, nome: T('Tirar de hoje'), sub: T('Hoje ela está fora dos dias dela'), a: 'tirarDeHoje', id: a.id }) : ''}${a.arquivada ? linha({ k: 'arquivar', icone: B.restaurar, nome: T('Voltar para a lista'), a: 'desarquivar', id: a.id }) : linha({ k: 'arquivar', icone: B.arquivar, nome: T('Arquivar'), sub: T('Sai da lista e guarda o histórico'), a: 'arquivar', id: a.id })}${linha({ k: 'excluir', icone: B.lixeira, nome: T('Excluir'), sub: T('Apaga também as marcações dela'), a: 'excluirAtividade', id: a.id, perigo: true })}</div></section>`);
    return partes.join('');
  }

  function editarProjeto({ S, D }, p) {
    const e = S.editar, texto = S.itens[p.id] || '';
    return `<section data-k="ico"><div class="cartao">${linha({ icone: B.paleta, nome: T('Trocar ícone e cor'), a: 'icones', v: p.id, depois: risco(B.depois, 20) })}</div></section>
<section data-k="itens"><h2>${T('Itens')}</h2><div class="cartao">${p.itens.map((i) => `<div class="editaitem" data-k="${esc(i.id)}"><input type="text" autocomplete="off" maxlength="200" data-i="campo" data-campo="i:${esc(i.id)}" aria-label="${T('Item')}" value="${esc(e.valores[`i:${i.id}`] ?? i.texto)}"><button type="button" data-a="excluirItem" data-id="${esc(p.id)}" data-v="${esc(i.id)}" aria-label="${T('Excluir {0}', esc(i.texto))}">${risco(B.fechar, 20, 2.2)}</button></div>`).join('')}<form class="editaitem" data-k="novo" data-f="item" data-id="${esc(p.id)}"><input type="text" autocomplete="off" maxlength="200" enterkeyhint="done" data-i="itemNovo" data-id="${esc(p.id)}" aria-label="${T('Adicionar item')}" placeholder="${T('Adicionar item')}" value="${esc(texto)}"><button type="submit" aria-label="${T('Adicionar item')}">${risco(B.mais, 22, 2.4)}</button></form></div></section>
<section data-k="cat"><h2>${T('Categoria')}</h2><div class="fichas rola solta" role="group" aria-label="${T('Categoria')}">${categorias(D, p.categoria, 'catDe')}</div></section>
<section data-k="status"><h2>${T('Situação')}</h2>${segmentos('statusDe', p.status, Object.entries(Dados.STATUS).map(([v, n]) => [v, T(n)]), T('Situação'))}</section>
<section data-k="prazo"><h2>${T('Prazo')}</h2><div class="cartao">${linha({ icone: B.calendario, nome: !p.prazo ? T('Sem prazo') : prazo(p).perto ? prazo(p).texto : T('Prazo'), depois: `<label class="hora${p.prazo ? '' : ' vazia'}"><span aria-hidden="true">${p.prazo ? A.curta(p.prazo) : T('Definir')}</span><input type="date" data-c="prazo" data-id="${esc(p.id)}" aria-label="${T('Prazo')}" value="${p.prazo || ''}"></label>${p.prazo ? `<span class="par">${tira('semPrazo', p.id, T('Tirar o prazo'))}</span>` : ''}` })}</div></section>
<section data-k="desc"><h2>${T('Descrição')}</h2><textarea class="escrita" rows="3" maxlength="2000" autocapitalize="sentences" data-i="campo" data-campo="descricao" aria-label="${T('Descrição')}" placeholder="${T('Anotações do projeto')}">${esc(e.valores.descricao ?? p.descricao)}</textarea></section>
<section data-k="mais"><div class="cartao">${linha({ k: 'ordem', icone: ORDEM, nome: T('Posição na categoria'), depois: `<span class="par"><button type="button" data-a="moverProjeto" data-id="${esc(p.id)}" data-v="-1" aria-label="${T('Subir')}"${vizinho(D, p, -1) ? '' : ' disabled'}>${risco(B.subir, 24, 2.4)}</button><button type="button" data-a="moverProjeto" data-id="${esc(p.id)}" data-v="1" aria-label="${T('Descer')}"${vizinho(D, p, 1) ? '' : ' disabled'}>${risco(B.descer, 24, 2.4)}</button></span>` })}${linha({ k: 'excluir', icone: B.lixeira, nome: T('Excluir projeto'), sub: p.itens.length ? T('Apaga também os itens dele') : '', a: 'excluirProjeto', id: p.id, perigo: true })}</div></section>`;
  }
  /* o projeto que aparece logo antes (-1) ou logo depois (1) no mesmo grupo */
  function vizinho(D, p, n) {
    const l = D.projetos.filter((x) => x.status === p.status && (p.status !== 'ativo' || x.categoria === p.categoria));
    return l[l.indexOf(p) + n];
  }

  /* ---------- configurações ---------- */
  function ajustes(c) {
    const { S, D, J } = c, arq = D.atividades.filter((a) => a.arquivada);
    return `<section class="ajustes" data-k="ajustes" data-camada role="dialog" aria-modal="true" aria-label="${T('Configurações')}"${S.pergunta || S.editar ? ' inert' : ''}><header class="topo"><button type="button" class="redondo" data-a="voltar" aria-label="${T('Voltar')}">${risco(B.voltar, 24)}</button><h1>${T('Configurações')}</h1></header>
<div class="corpo grupos">${lembretes(c)}
<section data-k="aparencia"><h2>${T('Aparência')}</h2>${segmentos('temaDe', J.tema, [['claro', T('Claro')], ['escuro', T('Escuro')], ['celular', T('Do aparelho')]], T('Aparência'))}</section>
<section data-k="idioma"><h2>${T('Idioma')}</h2>${segmentos('linguaDe', J.lingua, Lingua.TODAS, T('Idioma'))}</section>
<section data-k="dados"><h2>${T('Seus dados')}</h2><div class="cartao">${linha({ icone: B.baixar, nome: T('Guardar uma cópia'), sub: T('Um arquivo com todos os seus dados'), a: 'exportar' })}${linha({ icone: B.enviar, nome: T('Trazer uma cópia'), sub: T('Do iPhone, do Android ou o dados.json do computador'), a: 'importar' })}</div></section>
<section data-k="cats"><h2>${T('Categorias dos projetos')}</h2><div class="cartao">${D.categorias.map((g) => linha({ k: `c-${esc(g.id)}`, nome: esc(g.nome), sub: Lingua.conta(D.projetos.filter((p) => p.categoria === g.id).length, '1 projeto', '{0} projetos'), a: 'categoria', id: g.id, depois: risco(B.lapis, 20) })).join('')}${linha({ k: 'nova', icone: B.mais, nome: T('Nova categoria'), a: 'novaCategoria', v: '' })}</div></section>
${arq.length ? `<section data-k="arquivadas"><h2>${T('Atividades arquivadas')}</h2><div class="cartao">${arq.map((a) => linha({ k: esc(a.id), antes: disco(a, 23), nome: esc(a.nome), sub: Lingua.conta(a.feitos.length, '1 marcação', '{0} marcações'), a: 'editar', id: a.id, depois: risco(B.depois, 20) })).join('')}</div></section>` : ''}
<section data-k="sobre"><h2>${T('Sobre')}</h2><p class="dica">${T('DailyFocus para iPhone. Tudo fica guardado neste aparelho.')}</p><p class="dica">${T('Fonte Ubuntu (UFL 1.0), ícones Tabler (MIT) e Lucide (ISC).')}</p></section></div></section>`;
  }

  /* a linha que leva para o Calendário do iPhone o que ainda falta (de uma atividade só, se vier o id) */
  function aoCalendario({ D, J, escuro }, id) {
    const { r, novos, velhos } = Calendario.situacao(D, J, id);
    return `<a class="linha" data-k="por" data-a="calendario"${id ? ` data-id="${esc(id)}"` : ''} href="${esc(Calendario.endereco(novos.map((x) => r[x]), velhos, escuro))}" target="_blank" rel="noopener">${risco(B.calendario)}<span class="diz"><b>${T('Pôr no Calendário')}</b>${id ? '' : `<span>${Lingua.conta(novos.length, '1 lembrete esperando', '{0} lembretes esperando')}</span>`}</span>${risco(B.depois, 20)}</a>`;
  }

  function lembretes(c) {
    const { D, J } = c, L = J.lembretes, { r, novos, velhos } = Calendario.situacao(D, J), vivas = A.atuais(D);
    const resumo = (k, icone, nome, sub) => linha({ k, icone, nome, sub, depois: hora('hora', L[k].hora, T('Horário, {0}', nome.toLowerCase()), k) + chave(k, L[k].ligado, nome) });
    const elo = (a, nome) => `<button type="button" class="elo" data-a="${a}">${nome}</button>`;
    const partes = [`<p class="dica" data-k="oque">${T('No iPhone, quem avisa é o Calendário. Escolha os horários e ponha os lembretes lá.')}</p>`,
      `<div class="cartao" data-k="resumos">${resumo('manha', B.manha, T('De manhã'), T('Ver as atividades do dia'))}${resumo('noite', B.noite, T('À noite'), T('Ver se falta alguma'))}</div>`];
    if (vivas.length) partes.push(`<h2 data-k="t">${T('Horário de cada atividade')}</h2><div class="cartao" data-k="cada">${vivas.map((a) => linha({ k: esc(a.id), antes: disco(a, 23), nome: esc(a.nome), sub: maiuscula(A.diasTxt(a)), depois: hora('lembrete', a.lembrete, T('Horário de {0}', esc(a.nome)), a.id) + (a.lembrete ? `<span class="par">${tira('semLembrete', a.id, T('Tirar o horário de {0}', esc(a.nome)))}</span>` : '') })).join('')}</div>`);
    partes.push(`<div class="cartao" data-k="calendario">${novos.length ? aoCalendario(c) : Object.keys(r).length ? linha({ k: 'posto', icone: B.visto, nome: T('Já está no Calendário'), sub: T('Se um horário mudar, ele aparece aqui'), depois: elo('porDeNovo', T('Pôr de novo')) }) : linha({ k: 'nada', icone: B.calendario, nome: T('Nenhum lembrete escolhido') })}${velhos.length ? linha({ k: 'velhos', icone: B.lixeira, nome: T('Apague no Calendário'), sub: velhos.map((x) => `${esc(x[0])} (${Calendario.quando(x)})`).join('; '), depois: elo('apagados', T('Já apaguei')) }) : ''}</div>`);
    return `<section data-k="lembretes"><h2>${T('Lembretes')}</h2>${partes.join('')}</section>`;
  }

  /* ---------- como instalar: aparece no navegador, antes do aplicativo ---------- */
  const COMPARTILHAR = 'M12 15V3.500M8 7l4-4l4 4M8.500 10.500H7a2 2 0 0 0-2 2V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6.500a2 2 0 0 0-2-2h-1.500', NA_TELA = 'M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3M12 8.500v7M8.500 12h7';
  function guia({ J }) {
    const passo = (icone, nome, sub) => `<li>${linha({ icone, nome, sub })}</li>`;
    return `<section class="ajustes guia" data-k="guia" data-camada role="dialog" aria-modal="true" aria-label="${T('Instalar no iPhone')}"><div class="corpo"><div class="marca"><img src="img/icone.svg" alt="" width="64" height="64"><h1>DailyFocus</h1></div>
<p>${T('As atividades do dia, o calendário e os projetos no iPhone. Sem conta e sem anúncio.')}</p>
<h2>${T('Para instalar, no Safari do iPhone:')}</h2>
<ol class="cartao">${passo(COMPARTILHAR, T('Toque em Compartilhar'), T('Se não estiver à vista, fica no botão de três pontos'))}${passo(NA_TELA, T('Escolha Adicionar à Tela de Início'), T('Fica mais para baixo na lista'))}${passo(B.visto, T('Toque em Adicionar'), T('Depois, abra sempre pelo ícone do DailyFocus'))}</ol>
<p class="dica">${T('O que for anotado aqui no navegador não passa para o aplicativo instalado.')}</p>
<button type="button" class="botao leve" data-a="ver">${T('Só ver aqui no navegador')}</button>
${segmentos('linguaDe', J.lingua, Lingua.TODAS, T('Idioma'))}</div></section>`;
  }

  /* ---------- pergunta, recado rápido e abas ---------- */
  const pergunta = ({ S: { pergunta: p } }) => `<div class="pergunta" data-k="pergunta" data-camada><div role="dialog" aria-modal="true" aria-label="${esc(p.titulo)}"><h2>${esc(p.titulo)}</h2>${p.texto ? `<p>${esc(p.texto)}</p>` : ''}<form data-f="responder" class="grupo" data-k="form">${p.campo ? `<input type="text" id="resposta" autocomplete="off" autocapitalize="${p.campo.maiusculas ? 'characters' : 'sentences'}" maxlength="${p.campo.max || 40}" enterkeyhint="done" data-i="resposta" aria-label="${esc(p.campo.nome)}" placeholder="${esc(p.campo.nome)}" value="${esc(p.campo.valor)}">` : ''}${p.erro || p.nota ? `<p class="${p.erro ? 'erro' : 'nota'}" role="alert">${esc(p.erro || p.nota)}</p>` : ''}<div class="par">${p.outra ? `<button type="button" class="botao leve" data-a="outra">${esc(p.outra.nome)}</button>` : ''}<button type="button" class="botao leve" data-a="voltar">${esc(p.nao || T('Cancelar'))}</button><button type="submit" class="botao${p.perigo ? ' perigo' : ''}">${esc(p.sim)}</button></div></form></div></div>`;
  const aviso = ({ S }) => `<div class="aviso${S.editar || S.ajustes || S.icones ? ' baixo' : S.tela === 'calendario' ? ' meio' : ''}" data-k="aviso-${S.aviso.n}" role="status"><span>${esc(S.aviso.texto)}</span>${S.aviso.desfazer ? `<button type="button" data-a="desfazer">${T('Desfazer')}</button>` : ''}</div>`;
  const abas = (c) => `<nav class="abas" data-k="abas" aria-label="${T('Seções')}"${c.preso}>${[['hoje', T('Atividades'), B.hoje], ['calendario', T('Calendário'), B.calendario], ['projetos', T('Projetos'), B.projetos]].map(([t, n, d]) => `<button type="button" data-a="ir" data-v="${t}"${c.S.tela === t ? ' aria-current="page"' : ''}>${risco(d)}<span>${n}</span></button>`).join('')}</nav>`;

  function tudo(c) {
    const { S } = c;
    c.preso = S.icones || S.editar || S.ajustes || S.pergunta || S.guia ? ' inert' : '';
    return [
      { hoje, calendario, projetos }[S.tela](c), S.tela === 'calendario' ? '' : painel(c), S.painel ? '' : abas(c),
      S.ajustes ? ajustes(c) : '', S.editar ? editar(c) : '', S.icones ? icones(c) : '', S.pergunta ? pergunta(c) : '', S.aviso ? aviso(c) : '', S.guia ? guia(c) : '',
    ].join('');
  }

  return { tudo, novo, remedir: () => larguras.clear(), alvo, vizinho };
})();
