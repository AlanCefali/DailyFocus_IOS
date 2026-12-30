'use strict';
/* Soma a cópia trazida de um arquivo (dele) com o que já está aqui (meu), sem perder nada. O que tem o mesmo id ou o mesmo nome
   é a mesma coisa: as marcações e os itens se juntam e, no resto, vale o que está no arquivo. */
const Juntar = (() => {
  const limpa = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
  const datas = (a, b) => [...new Set([...a, ...b])].sort();

  /* os daqui continuam na ordem daqui; os que só existem no arquivo entram no fim */
  function lista(meus, deles, nome, funde) {
    const livres = new Set(deles), par = new Map(), casa = (x, y) => { if (y) { par.set(x, y); livres.delete(y); } };
    for (const x of meus) casa(x, deles.find((y) => y.id === x.id));
    for (const x of meus) if (!par.has(x)) casa(x, [...livres].find((y) => nome(y) === nome(x)));
    return [...meus.map((x) => (par.has(x) ? { ...x, ...funde(x, par.get(x)), id: x.id } : x)), ...livres];
  }
  /* uma atividade de um dia só não é a mesma que outra de mesmo nome em outro dia */
  const nomeDe = (x) => limpa(x.nome), atividadeDe = (a) => `${limpa(a.nome)}|${a.so || ''}`, itemDe = (i) => limpa(i.texto);

  return (meu, dele) => {
    const cats = new Map();
    const categorias = lista(meu.categorias, dele.categorias, nomeDe, (x, y) => { cats.set(y.id, x.id); return y; });
    const atividades = lista(meu.atividades, dele.atividades, atividadeDe, (x, y) => ({
      ...y, criado: x.criado < y.criado ? x.criado : y.criado, feitos: datas(x.feitos, y.feitos), extras: datas(x.extras, y.extras),
    }));
    const projetos = lista(meu.projetos, dele.projetos.map((p) => ({ ...p, categoria: cats.get(p.categoria) || p.categoria })), nomeDe, (x, y) => ({
      ...y, criado: x.criado < y.criado ? x.criado : y.criado, categoria: y.categoria || x.categoria, prazo: y.prazo || x.prazo, descricao: y.descricao || x.descricao,
      itens: lista(x.itens, y.itens, itemDe, (i, j) => ({ ...j, feito: i.feito || j.feito, feito_em: j.feito_em || i.feito_em })),
    }));
    return Dados.normalizar({ ...meu, categorias, projetos, atividades });
  };
})();
