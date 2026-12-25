// O que veio das outras centrais passa por aqui: só fica o que está no edital da Receita e não é norma estadual.
import { topico } from './edital.js';

// Assunto igual com outro código na central de origem.
const TROCA = { 'TI-01': 'GEST-13' };
const ESTADUAL = /Bahia|baian|SEFAZ|SAEB|COTEB|CONQUALI/i;
const texto = (q) => JSON.stringify([q.enunciado, q.simples, q.pistas, q.alternativas]);
export const doEdital = (x) => { const t = TROCA[x.topico] || x.topico; return topico(t) ? { ...x, topico: t, disciplina: t.split('-')[0] === 'TI' ? 'DADOS' : t.split('-')[0], ...(x.autoria ? { autoria: { ...x.autoria, edital: 'edital-rfb' } } : {}) } : null; };
export const aproveitar = (lista) => lista.map(doEdital).filter(Boolean);
export const semEstadual = (lista) => lista.filter((q) => !ESTADUAL.test(texto(q)));
