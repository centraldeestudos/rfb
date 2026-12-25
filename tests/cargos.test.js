// Os dois cargos da Receita seguem o quadro 9.6.4 do edital e não misturam assuntos.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRILHAS, trilhaPorId, disciplinasDaTrilha, totalDe } from '../src/data/trilhas.js';
import { DISCIPLINAS, topico } from '../src/data/edital.js';
import { AULAS, QUESTOES_AULAS } from '../src/data/aulas.js';
import { QUESTOES_TREINO } from '../src/data/treino/index.js';
import { estadoInicial } from '../src/logic/state.js';

const QUADRO = {
  auditor: { PORT: 10, ING: 6, RLE: 6, CONST: 8, ADM: 8, ECFP: 6, AGP: 6, DADOS: 10, CONT: 12, AUD: 10, TRIB: 12, PREV: 10, LTRI: 12, COMEX: 12, ADUA: 12 },
  analista: { PORT: 10, ING: 8, RLE: 8, CONST: 8, ADM: 8, AGP: 8, DADOS: 10, CONT: 16, DTP: 20, LTRI: 22, ADUA: 22 },
};
test('quadro de provas: 60 + 80 questões e 220 pontos em cada cargo', () => {
  assert.deepEqual(TRILHAS.map((t) => t.id), ['auditor', 'analista']);
  for (const t of TRILHAS) {
    assert.deepEqual(Object.fromEntries(t.disciplinas.map((d) => [d.id, d.questoes])), QUADRO[t.id]);
    const soma = (g) => t.disciplinas.filter((d) => d.grupo === g).reduce((s, d) => s + d.questoes, 0);
    assert.equal(soma('Gerais'), 60); assert.equal(soma('Específicos'), 80); assert.equal(totalDe(t.id), 140);
    assert.equal(t.disciplinas.reduce((s, d) => s + d.questoes * d.peso, 0), 220);
    const ids = t.disciplinas.flatMap((d) => d.topicos.map((x) => x.id)); assert.equal(new Set(ids).size, ids.length, `${t.id}: assunto repetido`);
  }
});
test('o Analista não recebe matéria que só o Auditor cobra', () => {
  const ids = new Set(disciplinasDaTrilha('analista').flatMap((d) => d.topicos.map((x) => x.id)));
  for (const d of ['COMEX', 'AUD', 'ECON']) assert.ok(![...ids].some((i) => i.startsWith(d)), d);
  for (const i of ['CONT-17', 'CONT-21', 'TRIB-16', 'EST-09']) assert.ok(!ids.has(i), i);
  assert.ok(ids.has('GEST-13') && ids.has('ADP-06'));
});
test('começa no Auditor e aceita trilha desconhecida sem quebrar', () => {
  assert.equal(estadoInicial().trilhaAtiva, 'auditor'); assert.equal(trilhaPorId('soldado').id, 'auditor');
});
test('conteúdo: só assunto do edital, nada estadual, ids únicos, 5 alternativas no banco', () => {
  const todas = [...QUESTOES_AULAS, ...QUESTOES_TREINO];
  assert.equal(new Set(todas.map((q) => q.id)).size, todas.length);
  for (const x of [...AULAS, ...todas]) { assert.ok(topico(x.topico), x.id); assert.ok(DISCIPLINAS.some((d) => d.id === x.disciplina), `${x.id} ${x.disciplina}`); }
  for (const q of QUESTOES_TREINO) { assert.equal(q.alternativas.length, 5, q.id); assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id); }
  for (const q of todas) assert.ok(!/SEFAZ|SAEB|baian[ao] nº|Constituição (do Estado )?da Bahia|(6\.677|12\.209|9\.433)\/|Estatuto.{0,20}Bahia/i.test(JSON.stringify([q.enunciado, q.alternativas])), `norma estadual em ${q.id}`);
});
