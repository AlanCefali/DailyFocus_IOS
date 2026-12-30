'use strict';
/* Datas, agenda e contas. As regras são as mesmas do Organizador do computador:
   - a atividade aparece nos dias da semana dela (a.dias; lista vazia = todo dia) e nas exceções (a.extras);
   - a.so = 'AAAA-MM-DD' marca uma atividade de um dia só;
   - dia de folga não quebra a sequência, e hoje ainda por fazer também não. */
const Agenda = (() => {
  /* nomes e jeito de escrever as datas em cada língua: d = dia, m = nome do mês, a = ano */
  const ESCRITA = {
    pt: {
      D3: ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'],
      DIA: ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'],
      MES: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
      extenso: (d, m, a) => `${d} de ${m}${a ? ` de ${a}` : ''}`, curta: (d, m, a) => `${d} ${m.slice(0, 3)} ${a}`, mesAno: (m, a) => `${m} de ${a}`,
      junta: (l, u) => `${l.join(', ')} e ${u}`,
    },
    en: {
      D3: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      DIA: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      MES: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      extenso: (d, m, a) => `${m} ${d}${a ? `, ${a}` : ''}`, curta: (d, m, a) => `${m.slice(0, 3)} ${d}, ${a}`, mesAno: (m, a) => `${m} ${a}`,
      junta: (l, u) => `${l.join(', ')} and ${u}`,
    },
    zh: {
      D3: ['日', '一', '二', '三', '四', '五', '六'],
      DIA: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
      MES: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
      extenso: (d, m, a) => `${a ? `${a}年` : ''}${m}${d}日`, curta: (d, m, a) => `${a}年${m}${d}日`, mesAno: (m, a) => `${a}年${m}`,
      junta: (l, u) => `${l.join('、')}和${u}`,
    },
  };
  const E = () => ESCRITA[Lingua.atual];
  const dois = (n) => String(n).padStart(2, '0');

  /* datas sempre no fuso do aparelho, escritas como 'AAAA-MM-DD' */
  const iso = (d) => `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`;
  const data = (k) => { const [a, m, d] = k.slice(0, 10).split('-').map(Number); return new Date(a, m - 1, d); };
  const hoje = () => iso(new Date());
  const agora = () => { const d = new Date(); return `${iso(d)}T${dois(d.getHours())}:${dois(d.getMinutes())}:${dois(d.getSeconds())}`; };
  const soma = (k, n) => { const d = data(k); return iso(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)); };
  const sem = (k) => data(k).getDay();
  const distancia = (a, b) => Math.round((data(a) - data(b)) / 864e5);
  const extenso = (k) => { const d = data(k), a = d.getFullYear(); return E().extenso(d.getDate(), E().MES[d.getMonth()], a === new Date().getFullYear() ? '' : a); };
  const curta = (k) => { const d = data(k); return E().curta(d.getDate(), E().MES[d.getMonth()], d.getFullYear()); };
  const mesAno = (ano, mes) => E().mesAno(E().MES[mes], ano);
  const junta = (l) => (l.length < 2 ? l.join('') : E().junta(l.slice(0, -1), l[l.length - 1]));

  /* agenda */
  const daSemana = (a, k) => (a.so ? a.so === k : !a.dias.length || a.dias.length === 7 || a.dias.includes(sem(k)));
  const agendada = (a, k) => daSemana(a, k) || a.extras.includes(k);
  const ehExtra = (a, k) => a.extras.includes(k) && !daSemana(a, k);
  const inicio = (a) => (a.feitos.length && a.feitos[0] < a.criado ? a.feitos[0] : a.criado);
  const ativaEm = (a, k) => k >= inicio(a) && !(a.arquivada && a.arquivada_em && k >= a.arquivada_em);
  const feita = (a, k) => a.feitos.includes(k);
  const vivas = (d) => d.atividades.filter((a) => !a.arquivada);
  /* sem as de um dia só que já passaram */
  const atuais = (d) => vivas(d).filter((a) => !a.so || a.so >= hoje());
  /* o que aparece num dia: as da agenda e as que foram feitas nele */
  const lista = (d, k) => d.atividades.filter((a) => feita(a, k) || (!a.arquivada && ativaEm(a, k) && agendada(a, k)));
  /* as que podem entrar hoje como exceção (as de um dia só, já passadas, ficam de fora) */
  const fora = (d, k) => { const l = lista(d, k); return vivas(d).filter((a) => !l.includes(a) && !(a.so && a.so < k)); };
  const progresso = (d, k) => { const l = lista(d, k); return { t: l.length, f: l.filter((a) => feita(a, k)).length }; };

  function diasTxt(a) {
    if (a.so) return a.so === hoje() ? T('só hoje') : T('só em {0}', extenso(a.so));
    if (!a.dias.length || a.dias.length === 7) return T('todo dia');
    const ds = [...a.dias].sort((x, y) => x - y), s = ds.join('');
    if (s === '12345') return T('seg a sex');
    if (s === '06') return T('sáb e dom');
    return Lingua.atual === 'zh' ? `每周${ds.map((w) => E().D3[w]).join('、')}` : junta(ds.map((w) => E().D3[w]));
  }

  /* sequência atual e recorde: dias seguidos com a atividade feita */
  function sequencia(a, h) {
    const fs = new Set(a.feitos), ini = inicio(a);
    let atual = 0, melhor = 0, corrida = 0;
    for (let k = fs.has(h) ? h : soma(h, -1); k >= ini; k = soma(k, -1)) {
      if (fs.has(k)) atual++; else if (agendada(a, k)) break;
    }
    for (let k = ini; k <= h; k = soma(k, 1)) {
      if (fs.has(k)) melhor = Math.max(melhor, ++corrida); else if (agendada(a, k) && k !== h) corrida = 0;
    }
    return { atual, melhor };
  }

  /* números do mês, de todas as atividades ou de uma só */
  function resumoMes(d, ano, mes, a, h) {
    const nd = new Date(ano, mes + 1, 0).getDate();
    let ag = 0, ok = 0, marcas = 0, cheios = 0;
    for (let i = 1; i <= nd; i++) {
      const k = iso(new Date(ano, mes, i));
      if (k > h) break;
      if (a) {
        const f = feita(a, k);
        if (f) marcas++;
        if (agendada(a, k) && ativaEm(a, k) && (k < h || f)) { ag++; if (f) ok++; }
        continue;
      }
      const esperadas = vivas(d).filter((x) => ativaEm(x, k) && agendada(x, k)), f = esperadas.filter((x) => feita(x, k)).length;
      marcas += d.atividades.filter((x) => feita(x, k)).length;
      ok += f;
      ag += k === h && f < esperadas.length ? f : esperadas.length;
      if (esperadas.length && f === esperadas.length) cheios++;
    }
    return { taxa: ag ? `${Math.round(100 * ok / ag)}%` : '–', marcas, cheios };
  }

  return { get D3() { return E().D3; }, get DIA() { return E().DIA; }, dois, iso, data, hoje, agora, soma, sem, distancia, extenso, curta, mesAno, junta, daSemana, agendada, ehExtra, inicio, ativaEm, feita, vivas, atuais, lista, fora, progresso, diasTxt, sequencia, resumoMes };
})();
