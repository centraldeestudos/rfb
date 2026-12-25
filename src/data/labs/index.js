// Junta os exercícios interativos genéricos de cada matéria: { idDaAula: [partes] }.
import { LABS_RLM } from './rlm.js';
import { LABS_CONT } from './cont.js';
import { LABS_EST } from './est.js';
import { LABS_TI_GEST } from './ti-gest.js';
import { LABS_PORT_CONST } from './port-const.js';
import { LABS_ADM_TRIB_IGUAL } from './adm-trib-igual.js';

import { LABS_PREV } from './prev.js';

import { topico } from '../edital.js';

const TODOS = { ...LABS_PREV, ...LABS_RLM, ...LABS_CONT, ...LABS_EST, ...LABS_TI_GEST, ...LABS_PORT_CONST, ...LABS_ADM_TRIB_IGUAL };

// Exercícios de aulas que não estão no edital da Receita ficam de fora.
export const LABS = Object.fromEntries(Object.entries(TODOS).filter(([id]) => topico(id.slice(0, id.indexOf('-', id.indexOf('-') + 1)).toUpperCase().replace('TI-01', 'GEST-13'))));
