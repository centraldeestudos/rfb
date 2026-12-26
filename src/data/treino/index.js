// Banco de treino: entra no banco de questões (praticar por matéria e por assunto), não no simulado espelho.
import { aproveitar, semEstadual } from '../filtro.js';
import { TREINO_ADUA_1 } from './adua-1.js';
import { TREINO_ADUA_2 } from './adua-2.js';
import { TREINO_ADUA_3 } from './adua-3.js';
import { TREINO_ADUA_4 } from './adua-4.js';
import { TREINO_ADUA_5 } from './adua-5.js';
import { TREINO_LTRI_1 } from './ltri-1.js';
import { TREINO_LTRI_2 } from './ltri-2.js';
import { TREINO_LTRI_3 } from './ltri-3.js';
import { TREINO_LTRI_4 } from './ltri-4.js';
import { TREINO_PREV_1 } from './prev-1.js';
import { TREINO_PREV_2 } from './prev-2.js';
import { TREINO_PREV_3 } from './prev-3.js';
import { TREINO_PREV_4 } from './prev-4.js';
import { TREINO_ING } from './ing.js';
import { TREINO_TI_1 } from './ti-1.js';
import { TREINO_TI_2 } from './ti-2.js';
import { TREINO_TI_3 } from './ti-3.js';
import { TREINO_TI_4 } from './ti-4.js';
import { TREINO_TRIB_1 } from './trib-1.js';
import { TREINO_TRIB_2 } from './trib-2.js';
import { TREINO_TRIB_3 } from './trib-3.js';
import { TREINO_TRIB_4 } from './trib-4.js';
import { TREINO_CONT_1 } from './cont-1.js';
import { TREINO_CONT_2 } from './cont-2.js';
import { TREINO_CONT_3 } from './cont-3.js';
import { TREINO_PORT_1 } from './port-1.js';
import { TREINO_PORT_2 } from './port-2.js';
import { TREINO_PORT_3 } from './port-3.js';
import { TREINO_PORT_4 } from './port-4.js';
import { TREINO_CONST_1 } from './const-1.js';
import { TREINO_CONST_2 } from './const-2.js';
import { TREINO_CONST_3 } from './const-3.js';
import { TREINO_CONST_4 } from './const-4.js';
import { TREINO_ADM_1 } from './adm-1.js';
import { TREINO_ADM_2 } from './adm-2.js';
import { TREINO_ADM_3 } from './adm-3.js';
import { TREINO_ADM_4 } from './adm-4.js';
import { TREINO_RLM_1 } from './rlm-1.js';
import { TREINO_RLM_2 } from './rlm-2.js';
import { TREINO_RLM_3 } from './rlm-3.js';
import { TREINO_RLM_4 } from './rlm-4.js';
import { TREINO_GEST_1 } from './gest-1.js';
import { TREINO_GEST_2 } from './gest-2.js';
import { TREINO_GEST_3 } from './gest-3.js';
import { TREINO_GEST_4 } from './gest-4.js';
import { TREINO_EST_1 } from './est-1.js';
import { TREINO_EST_2 } from './est-2.js';
import { TREINO_EST_3 } from './est-3.js';
import { TREINO_EST_4 } from './est-4.js';

// Licitações: da matéria de Gestão, só as questões que tratam apenas da Lei nº 14.133/2021.
const LICITACOES = [...TREINO_GEST_1, ...TREINO_GEST_2, ...TREINO_GEST_3, ...TREINO_GEST_4]
  .filter((q) => q.topico === 'GEST-06' && !/8\.666|10\.520/.test(JSON.stringify([q.enunciado, q.alternativas]))).map((q) => ({ ...q, topico: 'ADM-16', skill: 'treino-adm-16' }));

export const QUESTOES_TREINO = semEstadual(aproveitar([...LICITACOES, ...TREINO_ING, ...TREINO_ADUA_1, ...TREINO_ADUA_2, ...TREINO_ADUA_3, ...TREINO_ADUA_4, ...TREINO_ADUA_5, ...TREINO_LTRI_1, ...TREINO_LTRI_2, ...TREINO_LTRI_3, ...TREINO_LTRI_4, ...TREINO_PREV_1, ...TREINO_PREV_2, ...TREINO_PREV_3, ...TREINO_PREV_4, ...TREINO_TI_1, ...TREINO_TI_2, ...TREINO_TI_3, ...TREINO_TI_4, ...TREINO_TRIB_1, ...TREINO_TRIB_2, ...TREINO_TRIB_3, ...TREINO_TRIB_4, ...TREINO_CONT_1, ...TREINO_CONT_2, ...TREINO_CONT_3, ...TREINO_PORT_1, ...TREINO_PORT_2, ...TREINO_PORT_3, ...TREINO_PORT_4, ...TREINO_CONST_1, ...TREINO_CONST_2, ...TREINO_CONST_3, ...TREINO_CONST_4, ...TREINO_ADM_1, ...TREINO_ADM_2, ...TREINO_ADM_3, ...TREINO_ADM_4, ...TREINO_RLM_1, ...TREINO_RLM_2, ...TREINO_RLM_3, ...TREINO_RLM_4, ...TREINO_GEST_1, ...TREINO_GEST_2, ...TREINO_GEST_3, ...TREINO_GEST_4, ...TREINO_EST_1, ...TREINO_EST_2, ...TREINO_EST_3, ...TREINO_EST_4]));
