// Gerado por scripts/montar-aulas.mjs.
import { FONTES } from './fontes.js';
import A01_ING from './01-ing.js';
import A02_EST from './02-est.js';
import A03_LTRI from './03-ltri.js';
import A04_ADUA from './04-adua.js';
import A05_COMEX from './05-comex.js';
import A06_AUD from './06-aud.js';
import A07_ADP_GEST_FIN from './07-adp-gest-fin.js';
import A08_ECON from './08-econ.js';
import A09_TRIB from './09-trib.js';
import A10_CONST from './10-const.js';
import A11_ADM from './11-adm.js';
import A12_CONT from './12-cont.js';
import A13_DADOS from './13-dados.js';
import A14_PREV from './14-prev.js';

const autoria = (topico) => ({ tipo: 'autoral', autor: 'Claude (assistente de IA)', revisaoTecnica: 'Autor, com as fontes citadas', validacaoHumana: null, edital: 'edital-rfb', topico, versao: 1 });
export const AULAS_RFB = [...A01_ING, ...A02_EST, ...A03_LTRI, ...A04_ADUA, ...A05_COMEX, ...A06_AUD, ...A07_ADP_GEST_FIN, ...A08_ECON, ...A09_TRIB, ...A10_CONST, ...A11_ADM, ...A12_CONT, ...A13_DADOS, ...A14_PREV].map(({ refs, ...a }) => ({ ...a, preRequisitos: [], visual: null, estado: 'em_revisao', autoria: autoria(a.topico), referencias: refs.map(([k, trechos]) => ({ ...FONTES[k], trechos })) }));
