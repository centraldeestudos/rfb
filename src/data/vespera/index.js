// Resumo de véspera (item 7 do roteiro): uma página por assunto, para ler na véspera da prova.
// Cada assunto: cai (o que mais cai, estilo FGV), numeros (prazos, números e listas), pegadinhas e base (artigos-chave).
// Os artigos citados aqui precisam constar das aulas ou das questões da matéria (tests/vespera.test.js confere).
// Tudo "em revisão": nada foi validado por revisor humano.
import { topico } from '../edital.js';
import { AULAS_RFB } from '../aulas-rfb/index.js';
import { VESPERA_PREV } from './prev.js';
import { VESPERA_TI } from './ti.js';
import { VESPERA_TRIB } from './trib.js';
import { VESPERA_CONT } from './cont.js';
import { VESPERA_PORT } from './port.js';
import { VESPERA_CONST } from './const.js';
import { VESPERA_ADM } from './adm.js';
import { VESPERA_RLM } from './rlm.js';
import { VESPERA_GEST } from './gest.js';
import { VESPERA_EST } from './est.js';

// Aulas novas da Receita: o resumo sai da própria aula, para os dois nunca discordarem.
const maiuscula = (s) => s[0].toUpperCase() + s.slice(1);
const DAS_AULAS = Object.fromEntries(AULAS_RFB.map((a) => [a.topico, {
  cai: [...a.camadas.zero.filter((z) => z.startsWith('**')), ...a.camadas.melhor], numeros: a.definicao.itens,
  pegadinhas: [...a.camadas.prova, ...a.errosFrequentes.map(([e, c]) => `**Erro comum:** ${e[0].toLowerCase()}${e.slice(1)} **Certo:** ${maiuscula(c)}`)],
  base: a.referencias.map((r) => `${r.titulo}${r.trechos ? ` — ${r.trechos}` : ''}`),
}]));

// Só os assuntos do edital da Receita.
export const VESPERA = Object.fromEntries(Object.entries({ ...DAS_AULAS, ...VESPERA_TI, ...VESPERA_TRIB, ...VESPERA_CONT, ...VESPERA_PORT, ...VESPERA_CONST, ...VESPERA_ADM, ...VESPERA_RLM, ...VESPERA_GEST, ...VESPERA_EST , ...VESPERA_PREV }).filter(([id]) => topico(id)));
export const SECOES_VESPERA = [['cai', 'O que mais cai'], ['numeros', 'Números, prazos e listas'], ['pegadinhas', 'Pegadinhas de prova'], ['base', 'Base legal e referências']];
export const vespera = (topicoId) => VESPERA[topicoId] || null;
export const tamanhoVespera = (r) => SECOES_VESPERA.reduce((t, [k]) => t + (r[k] || []).join('').length, 0);
