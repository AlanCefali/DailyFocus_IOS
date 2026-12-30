'use strict';
/* Estado, toques e gravação. O fluxo é sempre o mesmo: a ação muda o estado (S), os dados (D) ou os ajustes (J) e desenhar()
   refaz a tela, trocando só o que mudou. */
const App = (() => {
  const A = Agenda, raiz = document.getElementById('app');
  const instalado = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches; // aberto pelo ícone da Tela de Início
  const S = { tela: 'hoje', dia: A.hoje(), ano: 0, mes: 0, filtro: null, painel: null, icones: null, editar: null, ajustes: false, projeto: null, itens: {}, pergunta: null, aviso: null, guia: !instalado };
  let D, J, visto = A.hoje(), relogio = 0;

  /* ---------- desenhar trocando só o que mudou ---------- */
  const chave = (n) => (n.nodeType === 1 && n.dataset ? n.dataset.k : undefined);
  function igualar(de, para) {
    if (de.nodeType !== 1) { if (de.data !== para.data) de.data = para.data; return; }
    for (const { name } of [...de.attributes]) if (!para.hasAttribute(name)) de.removeAttribute(name);
    for (const { name, value } of [...para.attributes]) if (de.getAttribute(name) !== value) de.setAttribute(name, value);
    filhos(de, para);
    if (de.localName === 'input' && para.hasAttribute('value') && de.value !== para.getAttribute('value')) de.value = para.getAttribute('value');
    if (de.localName === 'textarea' && de.value !== para.value) de.value = para.value;
  }
  function filhos(de, para) {
    const novos = [...para.childNodes], ficam = new Set(novos.map(chave).filter(Boolean)), velhos = new Map();
    for (const n of [...de.childNodes]) { const k = chave(n); if (k) { if (ficam.has(k)) velhos.set(k, n); else n.remove(); } }
    let at = de.firstChild;
    for (const n of novos) {
      const k = chave(n), v = k ? velhos.get(k) : at && !chave(at) ? at : null;
      if (v && v.nodeName === n.nodeName && v.nodeType === n.nodeType) {
        if (v === at) at = at.nextSibling; else de.insertBefore(v, at);
        igualar(v, n);
      } else de.insertBefore(n, at);
    }
    while (at) { const p = at.nextSibling; at.remove(); at = p; }
  }

  const noturno = () => matchMedia('(prefers-color-scheme: dark)').matches;
  const escuro = () => J.tema === 'escuro' || (J.tema === 'celular' && noturno());
  const molde = document.createElement('template');
  let camadas = [], barra = '';
  function desenhar() {
    const noite = escuro(), foco = document.activeElement;
    Lingua.usar(J.lingua);
    document.documentElement.dataset.tema = noite ? 'escuro' : 'claro';
    molde.innerHTML = Telas.tudo({ S, D, J, escuro: noite });
    filhos(raiz, molde.content);
    /* o foco entra na folha que abriu e volta para onde estava quando ela fecha */
    const agora = [...raiz.querySelectorAll('[data-camada]')], nova = agora.find((c) => !camadas.some((x) => x.el === c)), fechou = camadas.filter((x) => !agora.includes(x.el));
    camadas = camadas.filter((x) => agora.includes(x.el));
    if (nova) { camadas.push({ el: nova, foco }); nova.tabIndex = -1; (nova.querySelector('#resposta') || nova).focus({ preventScroll: true }); }
    else if (fechou.length && fechou[0].foco && fechou[0].foco.isConnected) fechou[0].foco.focus({ preventScroll: true });
    const cor = noite ? '#13161b' : '#ffffff';
    if (barra !== cor) { barra = cor; document.querySelector('meta[name="theme-color"]').content = cor; }
    marcarVolta();
  }

  /* ---------- dados ---------- */
  const seguro = (fn) => { try { return fn(); } catch (e) { console.error(e); avisar(T('Não consegui gravar. Tente de novo.')); return null; } };
  function mudar(fn) { const d = seguro(() => Dados.alterar(fn)); if (d) D = d; desenhar(); }
  function ajustar(fn) { const j = seguro(() => Dados.alterarAjustes(fn)); if (j) J = j; desenhar(); }
  const atividade = (d, id) => d.atividades.find((a) => a.id === id);
  const projeto = (d, id) => d.projetos.find((p) => p.id === id);
  const naAtividade = (id, fn) => mudar((d) => { const a = atividade(d, id); if (a) fn(a, d); });
  const noProjeto = (id, fn) => mudar((d) => { const p = projeto(d, id); if (p) fn(p, d); });

  function avisar(texto, desfazer) {
    clearTimeout(relogio);
    S.aviso = { texto, desfazer, n: (S.aviso ? S.aviso.n : 0) + 1 };
    relogio = setTimeout(() => { S.aviso = null; desenhar(); }, desfazer ? 7000 : 4000);
    if (D) desenhar();
  }
  /* tira da lista guardando o lugar, para o Desfazer pôr de volta */
  function tirar(lista, id, texto, depois) {
    const l = D[lista], i = l.findIndex((x) => x.id === id), x = l[i];
    if (!x) return;
    mudar((d) => { d[lista] = d[lista].filter((y) => y.id !== id); if (depois) depois(d); });
    avisar(texto, () => mudar((d) => { if (!d[lista].some((y) => y.id === id)) d[lista].splice(i, 0, x); }));
  }
  function alternar(id, k) {
    if (k > A.hoje()) return;
    naAtividade(id, (a) => { a.feitos = A.feita(a, k) ? a.feitos.filter((x) => x !== k) : [...a.feitos, k].sort(); });
  }

  /* o que foi digitado na folha de editar só é gravado ao sair do campo */
  function guardar() {
    const e = S.editar;
    if (!e || !Object.keys(e.valores).length) return;
    const v = e.valores;
    e.valores = {};
    mudar((d) => {
      const x = Telas.alvo(d, e.id);
      if (!x) return;
      if ((v.nome || '').trim()) x.nome = v.nome.trim();
      if (v.descricao !== undefined) x.descricao = v.descricao.trim();
      for (const i of x.itens || []) { const t = v[`i:${i.id}`]; if ((t || '').trim()) i.texto = t.trim(); }
    });
  }

  function perguntar(p) { S.pergunta = p; desenhar(); }
  function abrirPainel() {
    if (S.painel) return;
    if (S.tela === 'calendario') S.tela = 'hoje';
    S.painel = { nome: '', repete: 'hoje', dias: [A.sem(A.hoje())], icone: null, cor: null, cat: D.categorias.length ? D.categorias[0].id : '' };
    S.dia = A.hoje();
  }
  const limpar = () => { S.painel = null; if (document.activeElement && document.activeElement.id === 'campo') document.activeElement.blur(); };

  /* ---------- toques (data-a) ---------- */
  const Acoes = {
    tema() { const t = escuro() ? 'claro' : 'escuro'; ajustar((j) => { j.tema = t; }); },
    linguaDe({ v }) { ajustar((j) => { j.lingua = v; }); },
    temaDe({ v }) { ajustar((j) => { j.tema = v; }); },
    ajustes({ v }) {
      limpar(); S.ajustes = true; desenhar();
      const s = v && raiz.querySelector(`.ajustes [data-k="${v}"]`);
      if (s) s.scrollIntoView();
    },
    ir({ v }) {
      const h = A.data(A.hoje());
      limpar(); S.tela = v; S.dia = A.hoje(); S.filtro = null; S.ano = h.getFullYear(); S.mes = h.getMonth();
      desenhar();
    },
    dia({ v }) { limpar(); S.tela = 'hoje'; S.dia = v === 'hoje' ? A.hoje() : v; desenhar(); },
    mes({ v }) { const d = new Date(S.ano, S.mes + Number(v), 1); S.ano = d.getFullYear(); S.mes = d.getMonth(); desenhar(); },
    filtro({ v }) { S.filtro = v || null; desenhar(); },
    marcar({ id }) { alternar(id, S.dia); },
    marcarDia({ v }) { alternar(S.filtro, v); },
    verAtividade({ id }) { const d = A.data(S.dia); limpar(); S.tela = 'calendario'; S.filtro = id; S.ano = d.getFullYear(); S.mes = d.getMonth(); desenhar(); },

    escrever() { abrirPainel(); desenhar(); document.getElementById('campo').focus(); },
    cancelar() { limpar(); desenhar(); },
    repete({ v }) { S.painel.repete = v; desenhar(); },
    diaNovo({ v }) { S.painel.dias = trocar(S.painel.dias, Number(v)); desenhar(); },
    iconeNovo({ v }) { S.painel.icone = v; desenhar(); },
    cat({ v }) { S.painel.cat = v; desenhar(); },
    incluir({ id }) { limpar(); naAtividade(id, (a) => { a.extras = [...new Set([...a.extras, A.hoje()])].sort(); }); },

    abrir({ id }, el) {
      S.projeto = S.projeto === id ? null : id; desenhar();
      if (S.projeto) { const c = el.closest('.projeto'); c.scrollIntoView({ block: c.offsetHeight > c.parentNode.parentNode.clientHeight ? 'start' : 'nearest' }); }
    },
    item({ id, v }) { noProjeto(id, (p) => { const i = p.itens.find((x) => x.id === v); if (i) { i.feito = !i.feito; i.feito_em = i.feito ? A.agora() : null; } }); },

    editar({ id }) { limpar(); S.editar = { id, valores: {} }; desenhar(); },
    editarProjeto(d) { Acoes.editar(d); },
    icones({ v }) { S.icones = v; if (document.activeElement) document.activeElement.blur(); desenhar(); },
    icone({ v }) { vestir('icone', v); },
    cor({ v }) { vestir('cor', v); },

    repeteDe({ v }) { naAtividade(S.editar.id, (a) => { if (v === 'so') return; const de = a.so; delete a.so; a.dias = v === 'todo' ? [0, 1, 2, 3, 4, 5, 6] : de ? [A.sem(de)] : [1, 2, 3, 4, 5]; }); },
    diaDe({ v }) { const ds = trocar(atividade(D, S.editar.id).dias, Number(v)); if (ds.length) naAtividade(S.editar.id, (a) => { a.dias = ds; }); else avisar(T('Deixe pelo menos um dia.')); },
    semLembrete({ id }) { naAtividade(id, (a) => { delete a.lembrete; }); },
    mover({ id, v }) { mudar((d) => trocarLugar(d.atividades, atividade(d, id), ((l) => l[l.findIndex((a) => a.id === id) + Number(v)])(A.atuais(d)))); },
    moverProjeto({ id, v }) { mudar((d) => trocarLugar(d.projetos, projeto(d, id), Telas.vizinho(d, projeto(d, id), Number(v)))); },
    tirarDeHoje({ id }) { S.editar = null; naAtividade(id, (a) => { a.extras = a.extras.filter((k) => k !== A.hoje()); }); },
    arquivar({ id }) {
      guardar(); S.editar = null; if (S.filtro === id) S.filtro = null;
      naAtividade(id, (a) => { a.arquivada = true; a.arquivada_em = A.hoje(); });
      avisar(T('Atividade arquivada.'), () => Acoes.desarquivar({ id }));
    },
    desarquivar({ id }) { S.editar = null; naAtividade(id, (a) => { a.arquivada = false; a.arquivada_em = null; }); },
    excluirAtividade({ id }) {
      const a = atividade(D, id), n = a.feitos.length;
      perguntar({
        titulo: T('Excluir “{0}”?', a.nome), texto: n ? Lingua.conta(n, 'A marcação dela também some. Para guardar o histórico, escolha Arquivar.', 'As {0} marcações dela também somem. Para guardar o histórico, escolha Arquivar.') : '', sim: T('Excluir'), perigo: true,
        fazer() { S.editar = null; if (S.filtro === id) S.filtro = null; tirar('atividades', id, T('Atividade excluída.')); },
      });
    },

    catDe({ v }) { noProjeto(S.editar.id, (p) => { p.categoria = v || null; }); },
    statusDe({ v }) { noProjeto(S.editar.id, (p) => { p.status = v; }); },
    semPrazo({ id }) { noProjeto(id, (p) => { p.prazo = null; }); },
    excluirItem({ id, v }) {
      guardar();
      const l = projeto(D, id).itens, i = l.findIndex((x) => x.id === v), x = l[i];
      noProjeto(id, (p) => { p.itens = p.itens.filter((y) => y.id !== v); });
      avisar(T('Item excluído.'), () => noProjeto(id, (p) => { if (!p.itens.some((y) => y.id === v)) p.itens.splice(i, 0, x); }));
    },
    excluirProjeto({ id }) {
      const p = projeto(D, id), n = p.itens.length;
      perguntar({ titulo: T('Excluir “{0}”?', p.nome), texto: n ? Lingua.conta(n, 'O item dele também some.', 'Os {0} itens dele também somem.') : '', sim: T('Excluir'), perigo: true, fazer() { S.editar = null; tirar('projetos', id, T('Projeto excluído.')); } });
    },
    novaCategoria({ v }) {
      perguntar({
        titulo: T('Nova categoria'), campo: { nome: T('Nome'), valor: '' }, sim: T('Criar'),
        fazer(nome) {
          if (!nome) return T('Escreva um nome.');
          const id = Dados.id('c');
          if (v === 'cat') S.painel.cat = id;
          return mudar((d) => { d.categorias.push({ id, nome }); if (v === 'catDe') projeto(d, S.editar.id).categoria = id; });
        },
      });
    },
    categoria({ id }) {
      const c = D.categorias.find((x) => x.id === id);
      perguntar({
        titulo: T('Mudar categoria'), campo: { nome: T('Nome'), valor: c.nome }, sim: T('Salvar'),
        fazer(nome) { return nome ? mudar((d) => { d.categorias.find((x) => x.id === id).nome = nome; }) : T('Escreva um nome.'); },
        outra: {
          nome: T('Excluir'), fazer() {
            const eram = D.projetos.filter((p) => p.categoria === id).map((p) => p.id), i = D.categorias.findIndex((x) => x.id === id);
            mudar((d) => { d.categorias = d.categorias.filter((x) => x.id !== id); for (const p of d.projetos) if (p.categoria === id) p.categoria = null; });
            avisar(T('Categoria excluída. Os projetos dela continuam.'), () => mudar((d) => { d.categorias.splice(i, 0, c); for (const p of d.projetos) if (eram.includes(p.id)) p.categoria = id; }));
          },
        },
      });
    },

    manha() { ajustar((j) => { j.lembretes.manha.ligado = !j.lembretes.manha.ligado; }); },
    noite() { ajustar((j) => { j.lembretes.noite.ligado = !j.lembretes.noite.ligado; }); },
    /* o link leva os lembretes para calendario.html; aqui fica anotado o que foi (depois de o link seguir o caminho dele) */
    calendario({ id }) { const { novos } = Calendario.situacao(D, J, id); setTimeout(() => ajustar((j) => Calendario.anotar(j, D, novos))); },
    porDeNovo() { ajustar((j) => { j.calendario.postos = {}; }); },
    apagados() { ajustar((j) => Calendario.apagados(j, D)); },

    /* a folha de compartilhar do iPhone tem "Salvar em Arquivos" */
    exportar() {
      const copia = new File([JSON.stringify(D, null, 1)], `dailyfocus-${A.hoje()}.json`, { type: 'application/json' });
      if (!navigator.canShare || !navigator.canShare({ files: [copia] })) { baixar(copia); return; }
      navigator.share({ files: [copia] }).then(() => avisar(T('Cópia guardada.')), (e) => { if (e.name !== 'AbortError') baixar(copia); });
    },
    importar() { const f = document.getElementById('arquivo'); f.value = ''; f.click(); },
    ver() { S.guia = false; desenhar(); },

    desfazer() { const f = S.aviso && S.aviso.desfazer; clearTimeout(relogio); S.aviso = null; if (f) f(); desenhar(); },
    outra() { const f = S.pergunta.outra.fazer; S.pergunta = null; f(); desenhar(); },
    voltar() { voltar(); },
  };
  const trocar = (l, x) => (l.includes(x) ? l.filter((y) => y !== x) : [...l, x].sort((a, b) => a - b));
  function trocarLugar(l, x, y) { if (!x || !y) return; const i = l.indexOf(x), j = l.indexOf(y); l[i] = y; l[j] = x; }
  function vestir(campo, v) {
    if (S.icones === 'nova') { S.painel[campo] = v; desenhar(); } else mudar((d) => { Telas.alvo(d, S.icones)[campo] = v; });
  }
  function baixar(arquivo) {
    const l = document.createElement('a');
    l.href = URL.createObjectURL(arquivo); l.download = arquivo.name; l.click();
    setTimeout(() => URL.revokeObjectURL(l.href), 5000);
  }

  /* ---------- formulários, digitação e escolhas ---------- */
  const Envios = {
    nova() {
      if (!S.painel) { Acoes.escrever(); return; }
      const w = S.painel, nome = w.nome.trim(), n = Telas.novo({ S, D }), h = A.hoje(), base = { nome, cor: n.cor, icone: n.icone.id, criado: h };
      if (!nome) { document.getElementById('campo').focus(); return; }
      if (S.tela === 'projetos') {
        const id = Dados.id('p');
        limpar(); S.projeto = id;
        mudar((d) => d.projetos.push({ id, ...base, categoria: w.cat || null, status: 'ativo', prazo: null, descricao: '', itens: [] }));
        raiz.querySelector(`[data-k="${id}"]`).scrollIntoView({ block: 'nearest' });
        return;
      }
      if (w.repete === 'dias' && !w.dias.length) { avisar(T('Escolha pelo menos um dia.')); return; }
      const quando = { hoje: { dias: [A.sem(h)], so: h }, todo: { dias: [0, 1, 2, 3, 4, 5, 6] }, dias: { dias: w.dias } }[w.repete];
      limpar(); S.dia = h;
      mudar((d) => d.atividades.push({ id: Dados.id('a'), ...base, ...quando, feitos: [], extras: [], arquivada: false }));
    },
    item({ id }) {
      const texto = (S.itens[id] || '').trim();
      if (!texto) return;
      S.itens[id] = '';
      noProjeto(id, (p) => p.itens.push({ id: Dados.id('i'), texto, feito: false, feito_em: null }));
    },
    async responder() {
      const p = S.pergunta;
      if (p.nota) return;
      let r = p.fazer(p.campo ? p.campo.valor.trim() : undefined);
      if (r instanceof Promise) { p.nota = p.espera; p.erro = ''; desenhar(); r = await r; p.nota = ''; }
      if (typeof r === 'string') p.erro = r; else if (S.pergunta === p) S.pergunta = null;
      desenhar();
    },
  };
  const Digita = {
    nome(v) { abrirPainel(); S.painel.nome = v; },
    itemNovo(v, { id }) { S.itens[id] = v; },
    campo(v, { campo }) { S.editar.valores[campo] = v; },
    resposta(v) { S.pergunta.campo.valor = v; S.pergunta.erro = ''; },
  };
  const Escolhe = {
    hora(v, { id }) { if (Dados.hora(v)) ajustar((j) => { j.lembretes[id].hora = v; j.lembretes[id].ligado = true; }); },
    lembrete(v, { id }) { naAtividade(id, (a) => { if (Dados.hora(v)) a.lembrete = v; else delete a.lembrete; }); },
    prazo(v, { id }) { noProjeto(id, (p) => { p.prazo = v || null; }); },
  };

  /* ---------- copiar de um arquivo ---------- */
  function trazer(texto) {
    let d;
    try { d = JSON.parse(texto); } catch (e) { d = null; }
    if (!d || !(Array.isArray(d.atividades) || Array.isArray(d.projetos))) { avisar(T('Esse arquivo não é do DailyFocus.')); return; }
    delete d.versao;
    d = Dados.normalizar(d);
    const por = (x) => { const antes = D; mudar((y) => { for (const k of Object.keys(y)) delete y[k]; Object.assign(y, x); }); avisar(T('Cópia trazida.'), () => mudar((y) => { for (const k of Object.keys(y)) delete y[k]; Object.assign(y, antes); })); };
    if (!D.atividades.length && !D.projetos.length) { por(d); return; }
    perguntar({
      titulo: T('Trazer uma cópia'), texto: T('O arquivo tem {0} e {1}. Juntar soma com o que já está aqui; trocar apaga o que está aqui.', Lingua.conta(d.atividades.length, '1 atividade', '{0} atividades'), Lingua.conta(d.projetos.length, '1 projeto', '{0} projetos')), sim: T('Juntar'), fazer: () => por(Juntar(D, d)),
      outra: { nome: T('Trocar'), fazer: () => por(d) },
    });
  }

  /* ---------- voltar ---------- */
  function voltar() {
    if (S.pergunta) S.pergunta = null;
    else if (S.icones) S.icones = null;
    else if (S.editar) { guardar(); S.editar = null; }
    else if (S.ajustes) S.ajustes = false;
    else if (S.painel) limpar();
    else if (S.tela !== 'hoje') { S.tela = 'hoje'; S.dia = A.hoje(); }
    else if (S.dia !== A.hoje()) S.dia = A.hoje();
    else return false;
    desenhar();
    return true;
  }
  /* o gesto de voltar do iPhone também fecha o que estiver aberto */
  const podeVoltar = () => !!(S.pergunta || S.icones || S.editar || S.ajustes || S.painel || S.tela !== 'hoje' || S.dia !== A.hoje());
  function marcarVolta() { if (podeVoltar() && !(history.state && history.state.aberto)) history.pushState({ aberto: true }, ''); }

  /* ---------- começo ---------- */
  function acordar() {
    const h = A.hoje();
    if (h !== visto) { if (S.dia === visto) S.dia = h; visto = h; }
    D = lerDados(); J = Dados.lerAjustes();
    desenhar();
  }
  /* dados ilegíveis são guardados à parte, e o aplicativo recomeça vazio */
  function lerDados() {
    try { return Dados.ler(); } catch (e) {
      const ruim = Cofre.ler('dados');
      Cofre.trocar('dados-ilegivel', Cofre.ler('dados-ilegivel'), ruim);
      Cofre.trocar('dados', ruim, '');
      return Dados.ler();
    }
  }

  raiz.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a]');
    if (!b || b.disabled || segurou) { segurou = false; return; }
    Acoes[b.dataset.a](b.dataset, b);
  });
  raiz.addEventListener('submit', (e) => { e.preventDefault(); Envios[e.target.dataset.f](e.target.dataset); });
  raiz.addEventListener('input', (e) => { const i = e.target.dataset.i; if (i) { Digita[i](e.target.value, e.target.dataset); desenhar(); } });
  raiz.addEventListener('change', (e) => { const t = e.target, c = t.dataset.c; if (c) Escolhe[c](t.value, t.dataset); else if (t.dataset.i === 'campo') guardar(); });
  raiz.addEventListener('focusin', (e) => { if (e.target.dataset.foco === 'escrever' && !S.painel) { abrirPainel(); desenhar(); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') voltar(); });

  /* segurar o dedo numa atividade ou num projeto abre a edição */
  let espera = 0, segurou = false, onde = null;
  const solta = () => { clearTimeout(espera); onde = null; };
  raiz.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('[data-segura]');
    solta(); segurou = false;
    if (!b || e.button) return;
    onde = [e.clientX, e.clientY];
    espera = setTimeout(() => { segurou = true; Acoes[b.dataset.segura](b.dataset, b); }, 550);
  });
  raiz.addEventListener('pointermove', (e) => { if (onde && Math.hypot(e.clientX - onde[0], e.clientY - onde[1]) > 10) solta(); });
  for (const t of ['pointerup', 'pointercancel']) raiz.addEventListener(t, solta);
  raiz.addEventListener('contextmenu', (e) => { if (e.target.closest('[data-segura]')) e.preventDefault(); });

  document.getElementById('arquivo').addEventListener('change', (e) => { const f = e.target.files[0]; if (f) f.text().then(trazer, () => avisar(T('Não consegui abrir esse arquivo.'))); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { guardar(); return; }
    if (nova && !podeVoltar()) { location.reload(); return; }
    acordar();
    if (registro) registro.update().catch(() => {});
  });
  setInterval(() => { if (!document.hidden && A.hoje() !== visto) acordar(); }, 20000);
  window.addEventListener('storage', acordar);
  window.addEventListener('popstate', () => { voltar(); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', desenhar);

  /* o teclado do iPhone cobre a página em vez de encolhê-la: com ele aberto, a tela ocupa só a parte que se vê */
  const vista = window.visualViewport;
  function caber() {
    const alto = document.documentElement, teclado = vista.scale < 1.05 && alto.clientHeight - vista.height > 140, abriu = teclado && !('teclado' in alto.dataset);
    if (teclado) alto.dataset.teclado = ''; else delete alto.dataset.teclado;
    raiz.style.height = teclado ? `${vista.height}px` : '';
    raiz.style.top = teclado ? `${vista.offsetTop}px` : '';
    if (abriu && document.activeElement) document.activeElement.scrollIntoView({ block: 'nearest' });
    if (!teclado && window.scrollY) window.scrollTo(0, 0);
  }
  if (vista) for (const t of ['resize', 'scroll']) vista.addEventListener(t, caber);

  /* sw.js guarda os arquivos para abrir sem internet; uma versão nova entra quando o aplicativo volta para a frente sem nada aberto */
  let nova = false, registro = null;
  if (navigator.serviceWorker) {
    let tinha = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => { nova = tinha; tinha = true; });
    navigator.serviceWorker.register('sw.js').then((r) => { registro = r; }, () => {});
  }
  if (instalado && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); // pede ao iPhone para não apagar os dados

  document.fonts.load('700 20px Ubuntu').then(() => { Telas.remedir(); if (D) desenhar(); });
  const base = A.data(A.hoje());
  S.ano = base.getFullYear(); S.mes = base.getMonth();

  return { trazer, acordar };
})();

App.acordar();
