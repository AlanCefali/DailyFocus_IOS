'use strict';
/* Lembretes no iPhone. Um aplicativo da Tela de Início não consegue agendar avisos sozinho, então cada lembrete vira um evento
   com alerta no Calendário do iPhone, que passa a avisar na hora certa.
   Lembrete: [nome, 'HH:MM', dias da semana ([] = todo dia), 'AAAA-MM-DD' (só se for de um dia só) ou null].
   ajustes.calendario = { postos: { id: lembrete }, apagar: [lembrete] }: o que já foi para lá e o que ficou velho lá. */
const Calendario = (() => {
  const A = Agenda, SEMANA = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
  const igual = (a, b) => !!a && !!b && JSON.stringify(a.slice(1)) === JSON.stringify(b.slice(1)); // trocar só o nome não muda o aviso
  const passou = ([, hora, , so]) => !!so && `${so}T${hora}` <= A.agora();
  const quando = ([, hora, dias, so]) => T('{0}, às {1}', A.diasTxt({ so, dias }), hora);

  /* os lembretes escolhidos no aplicativo: { id: lembrete } */
  function escolhidos(D, { lembretes: l }) {
    const r = {};
    if (l.manha.ligado) r.manha = [T('DailyFocus: atividades de hoje'), l.manha.hora, [], null];
    if (l.noite.ligado) r.noite = [T('DailyFocus: falta marcar alguma?'), l.noite.hora, [], null];
    for (const a of A.atuais(D)) {
      if (!a.lembrete) continue;
      const x = [a.nome, a.lembrete, a.so || a.dias.length === 7 ? [] : [...a.dias].sort(), a.so || null];
      if (!passou(x)) r[a.id] = x;
    }
    return r;
  }

  /* o que falta pôr no Calendário e o que ficou lá de antes (com o id só daquela atividade, se vier) */
  function situacao(D, J, id) {
    const r = escolhidos(D, J), { postos, apagar } = J.calendario, meu = (x) => !id || x === id;
    const novos = Object.keys(r).filter((x) => meu(x) && !igual(r[x], postos[x]));
    const mudados = Object.keys(postos).filter((x) => meu(x) && !igual(r[x], postos[x])).map((x) => postos[x]);
    return { r, novos, velhos: [...(id ? [] : apagar), ...mudados].filter((x) => !passou(x)) };
  }

  /* anota o que está indo para o Calendário */
  function anotar(j, D, ids) {
    const r = escolhidos(D, j), c = j.calendario;
    for (const id of ids) {
      if (!r[id]) continue;
      if (c.postos[id] && !igual(r[id], c.postos[id])) c.apagar.push(c.postos[id]);
      c.postos[id] = r[id];
    }
  }
  /* a pessoa já apagou os velhos lá */
  function apagados(j, D) {
    const r = escolhidos(D, j), c = j.calendario;
    c.apagar = [];
    for (const id of Object.keys(c.postos)) if (!igual(r[id], c.postos[id])) delete c.postos[id];
  }

  /* calendario.html fica fora da pasta app/ de propósito: assim o aplicativo instalado abre a página no navegador do iPhone,
     que é onde o Calendário aceita o arquivo. Os lembretes vão depois do #, que não sai do aparelho. */
  const endereco = (lista, velhos, escuro) => `../calendario.html#${encodeURIComponent(JSON.stringify({ l: Lingua.atual, n: escuro ? 1 : 0, i: navigator.standalone ? 1 : 0, a: lista, x: velhos }))}`;
  const validos = (l) => (Array.isArray(l) ? l : []).filter((r) => Array.isArray(r) && typeof r[0] === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(r[1])
    && Array.isArray(r[2]) && r[2].every((w) => SEMANA[w]) && (r[3] === null || /^\d{4}-\d\d-\d\d$/.test(r[3])));

  /* ---------- o arquivo .ics ---------- */
  const texto = (t) => t.replace(/\s+/g, ' ').replace(/[\\;,]/g, '\\$&');
  const junto = (d) => `${A.iso(d)}T${A.dois(d.getHours())}${A.dois(d.getMinutes())}00`.replace(/-/g, '');
  /* cada linha tem no máximo 75 bytes; o que passar continua na linha de baixo, depois de um espaço */
  function dobrar(linha) {
    const conta = new TextEncoder(), partes = [];
    let atual = '', n = 0;
    for (const c of linha) {
      const b = conta.encode(c).length;
      if (n + b > 75) { partes.push(atual); atual = ' '; n = 1; }
      atual += c; n += b;
    }
    return [...partes, atual].join('\r\n');
  }
  /* o primeiro dia, de hoje em diante, em que o lembrete ainda vai tocar */
  function primeiro([, hora, dias, so]) {
    if (so) return so;
    const agora = A.agora();
    let k = A.hoje();
    while ((dias.length && !dias.includes(A.sem(k))) || `${k}T${hora}` <= agora) k = A.soma(k, 1);
    return k;
  }
  function arquivo(lista) {
    const carimbo = new Date().toISOString().replace(/[-:]|\.\d+/g, ''), lote = Date.now().toString(36);
    const l = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DailyFocus//iPhone//PT', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:DailyFocus'];
    lista.filter((r) => !passou(r)).forEach((r, i) => {
      const [nome, hora, dias, so] = r, d = A.data(primeiro(r)), [h, m] = hora.split(':').map(Number);
      const inicio = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m), fim = new Date(inicio.getTime() + 6e5);
      l.push('BEGIN:VEVENT', `UID:${lote}-${i}@dailyfocus`, `DTSTAMP:${carimbo}`, `DTSTART:${junto(inicio)}`, `DTEND:${junto(fim)}`);
      if (!so) l.push(`RRULE:FREQ=${dias.length ? `WEEKLY;BYDAY=${dias.map((w) => SEMANA[w]).join(',')}` : 'DAILY'}`);
      l.push(`SUMMARY:${texto(nome)}`, 'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${texto(nome)}`, 'TRIGGER:PT0S', 'END:VALARM', 'END:VEVENT');
    });
    return `${[...l, 'END:VCALENDAR'].map(dobrar).join('\r\n')}\r\n`;
  }

  return { quando, situacao, anotar, apagados, endereco, validos, arquivo };
})();
