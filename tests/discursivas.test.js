// Discursivas da Receita: formato do edital (30 pontos, 20 a 30 linhas), um conjunto por cargo.
import test from 'node:test';
import assert from 'node:assert/strict';
import { DISCURSIVAS_RFB, discursivasDaTrilha, linhasManuscritas } from '../src/data/discursivas-rfb.js';
import { TRILHAS } from '../src/data/trilhas.js';

test('cada discursiva vale 30 pontos e a resposta-modelo cabe em 20 a 30 linhas', () => {
  assert.equal(new Set(DISCURSIVAS_RFB.map((d) => d.id)).size, DISCURSIVAS_RFB.length);
  for (const d of DISCURSIVAS_RFB) {
    assert.equal(d.rubrica.reduce((s, c) => s + c.max, 0), 30, d.id);
    const n = linhasManuscritas(d.modelo);
    assert.ok(n >= 20 && n <= 30, `${d.id}: ${n} linhas`);
    assert.ok(/a\).+b\).+c\)/s.test(d.enunciado), d.id);
    assert.equal(d.autoria.validacaoHumana, null);
  }
});

test('cada cargo treina só o que a prova dele cobra', () => {
  for (const t of TRILHAS) {
    const ids = new Set(t.disciplinas.flatMap((x) => x.topicos.map((y) => y.id)));
    for (const d of discursivasDaTrilha(t.id)) assert.ok(ids.has(d.topico), `${t.id}: ${d.id}`);
  }
  assert.ok(discursivasDaTrilha('auditor').filter((d) => d.materia === 'Legislação Aduaneira').length >= 5);
  assert.ok(!discursivasDaTrilha('analista').some((d) => d.materia === 'Legislação Aduaneira'));
  assert.ok(discursivasDaTrilha('analista').length >= 10);
});
