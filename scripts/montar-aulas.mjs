// Monta as aulas da Receita a partir dos roteiros em conteudo/aulas/*.txt e grava em src/data/aulas-rfb/.
// Uso: node scripts/montar-aulas.mjs
// Cada linha começa com uma letra: @ assunto|título|subtítulo|desafio; O objetivo; S situação; Z do zero; M entendendo melhor; P na prova;
// A outro jeito; E exemplo; N analogia (situação|conceito|a=b;c=d|limites); D definição; R enunciado|passos; X erro|correção; Q explique; V pergunta|resposta; F fonte: trechos.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { QUESTOES_TREINO as TREINO } from '../src/data/treino/index.js';
import { FONTES } from '../conteudo/aulas/fontes.mjs';

const dir = new URL('../conteudo/aulas/', import.meta.url); const saida = new URL('../src/data/aulas-rfb/', import.meta.url);
const partes = (s) => s.split('|').map((x) => x.trim());
const nomes = [];
const erros = [];
for (const arq of readdirSync(dir).filter((f) => f.endsWith('.txt')).sort()) {
  const aulas = []; let a = null;
  for (const linha of readFileSync(new URL(arq, dir), 'utf8').split('\n')) {
    if (!linha.trim()) continue;
    const c = linha[0]; const r = linha.slice(1).trim();
    if (c === '@') {
      const [topico, titulo, subtitulo, desafioTitulo] = partes(r);
      a = { topico, titulo, subtitulo, desafioTitulo: desafioTitulo || 'Mais uma', zero: [], melhor: [], prova: [], outra: [], ex: [], def: [], err: [], rev: [], refs: [] }; aulas.push(a); continue;
    }
    const lista = { Z: 'zero', M: 'melhor', P: 'prova', A: 'outra', E: 'ex', D: 'def' }[c];
    if (lista) a[lista].push(r);
    else if (c === 'O') a.objetivo = r;
    else if (c === 'S') a.situacao = r;
    else if (c === 'Q') a.explique = r;
    else if (c === 'X') a.err.push(partes(r));
    else if (c === 'V') a.rev.push(partes(r));
    else if (c === 'R') { const [e, ...p] = partes(r); a.res = { enunciado: e, passos: p }; }
    else if (c === 'N') { const [situacao, conceito, pares, limites] = partes(r); a.ana = { situacao, conceito, correspondencias: pares.split(';').map((x) => x.split('=').map((y) => y.trim())), limites }; }
    else if (c === 'F') { const i = r.indexOf(':'); const k = i < 0 ? r : r.slice(0, i); if (!FONTES[k]) erros.push(`${a.topico}: fonte ${k}`); a.refs.push([k, i < 0 ? '' : r.slice(i + 1).trim()]); }
    else erros.push(`${arq}: linha sem letra: ${linha.slice(0, 60)}`);
  }
  const prontas = aulas.map((x) => {
    const falta = [['objetivo', x.objetivo], ['situação', x.situacao], ['zero', x.zero.length >= 2], ['melhor', x.melhor.length >= 4], ['prova', x.prova.length >= 2], ['outra', x.outra.length], ['exemplos', x.ex.length >= 2], ['definição', x.def.length >= 3], ['erros', x.err.length >= 3 && x.err.every((y) => y.length === 2)], ['revisão', x.rev.length >= 3 && x.rev.every((y) => y.length === 2)], ['resolvido', x.res?.passos.length >= 3], ['analogia', x.ana?.correspondencias.length >= 3 && x.ana.correspondencias.every((y) => y.length === 2) && x.ana.limites], ['explique', x.explique], ['fontes', x.refs.length]].filter(([, ok]) => !ok).map(([n]) => n);
    if (falta.length) erros.push(`${x.topico}: falta ${falta.join(', ')}`);
    // Exercícios: três questões do próprio banco, curtas e espalhadas pelo assunto.
    const qs = TREINO.filter((q) => q.topico === x.topico && !/afirmativas|julgue/i.test(q.enunciado));
    if (qs.length < 3) erros.push(`${x.topico}: menos de 3 questões`);
    const ids = [0.1, 0.45, 0.8].map((f) => qs[Math.floor(f * qs.length)]?.id);
    const { topico, titulo, subtitulo, desafioTitulo, objetivo, situacao, zero, melhor, prova, outra, ex, ana, def, res, err, explique, rev, refs } = x;
    const palavras = [...zero, ...melhor, ...prova].join(' ').split(/\s+/).length;
    return { id: `${topico.toLowerCase()}-aula`, disciplina: topico.startsWith('TI-') ? 'DADOS' : topico.split('-')[0], topico, skill: `treino-${topico.toLowerCase()}`, titulo, subtitulo, duracaoMin: Math.max(10, Math.round(palavras / 45) + 5), desafioTitulo, objetivo, situacao, camadas: { zero, melhor, prova }, explicacoesAlternativas: outra, exemplos: ex, analogia: ana, definicao: { titulo: 'Para guardar', itens: def }, exemploResolvido: res, errosFrequentes: err, explique, revisao: rev, refs, exercicioAcompanhado: ids[0], exercicioIndependente: ids[1], exercicioExtra: ids[2] };
  });
  const nome = arq.replace('.txt', '');
  writeFileSync(new URL(`${nome}.js`, saida), `// Gerado por scripts/montar-aulas.mjs a partir de conteudo/aulas/${arq}. Não edite aqui.\nexport default [\n${prontas.map((p) => JSON.stringify(p)).join(',\n')},\n];\n`);
  nomes.push([nome, prontas.length, prontas.map((p) => p.topico)]);
}
const fontesUsadas = `// Gerado por scripts/montar-aulas.mjs. Fontes das aulas da Receita.\nexport const FONTES = ${JSON.stringify(FONTES, null, 1)};\n`;
writeFileSync(new URL('fontes.js', saida), fontesUsadas);
const v = (n) => 'A' + n.replace(/-/g, '_').toUpperCase();
writeFileSync(new URL('index.js', saida), `// Gerado por scripts/montar-aulas.mjs.\nimport { FONTES } from './fontes.js';\n${nomes.map(([n]) => `import ${v(n)} from './${n}.js';`).join('\n')}

const autoria = (topico) => ({ tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, com as fontes citadas', validacaoHumana: null, edital: 'edital-rfb', topico, versao: 1 });
export const AULAS_RFB = [${nomes.map(([n]) => `...${v(n)}`).join(', ')}].map(({ refs, ...a }) => ({ ...a, preRequisitos: [], visual: null, estado: 'em_revisao', autoria: autoria(a.topico), referencias: refs.map(([k, trechos]) => ({ ...FONTES[k], trechos })) }));
`);
const todos = nomes.flatMap(([, , t]) => t); const rep = todos.filter((t, i) => todos.indexOf(t) !== i);
if (rep.length) erros.push(`assunto repetido: ${rep.join(', ')}`);
console.log(nomes.map(([n, k]) => `${n}: ${k}`).join(' | '), '| total', todos.length);
if (erros.length) { console.error(erros.join('\n')); process.exit(1); }
