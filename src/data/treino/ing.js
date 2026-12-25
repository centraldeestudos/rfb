// Inglês reaproveitado: gramática, vocabulário e compreensão, sem os textos de assunto policial. Os assuntos seguem o edital da Receita.
import { LOTE_GERAIS_ING_01 } from './lote-gerais-ing-01.js';
import { LOTE_GERAIS_ING_02 } from './lote-gerais-ing-02.js';
import { LOTE_GERAIS_ING_03 } from './lote-gerais-ing-03.js';
import { LOTE_GERAIS_ING_04 } from './lote-gerais-ing-04.js';
import { LOTE_GERAIS_ING_05 } from './lote-gerais-ing-05.js';
import { LOTE_GERAIS_ING_06 } from './lote-gerais-ing-06.js';

const FORA = /polic|Bahia|Salvador|officer|crime|patrol|soldier|military|PMBA/i;
const assunto = (q) => {
  const e = q.enunciado; const comTexto = e.length > 300;
  if (/infer|impl(y|ies|ied)|suggest/i.test(e)) return 'ING-04';
  if (/main idea|best title|main purpose|purpose of the text/i.test(e)) return 'ING-03';
  if (/refers to|relation|connect|linking/i.test(e) && comTexto) return 'ING-05';
  if (/synonym|antonym|meaning|means|closest|word "|expression/i.test(e)) return 'ING-01';
  return comTexto ? 'ING-04' : 'ING-02';
};
export const TREINO_ING = [...LOTE_GERAIS_ING_01, ...LOTE_GERAIS_ING_02, ...LOTE_GERAIS_ING_03, ...LOTE_GERAIS_ING_04, ...LOTE_GERAIS_ING_05, ...LOTE_GERAIS_ING_06]
  .filter((q) => !FORA.test(JSON.stringify([q.enunciado, q.alternativas]))).map((q) => ({ ...q, topico: assunto(q), skill: `treino-${assunto(q).toLowerCase()}` }));
