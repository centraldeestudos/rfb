// Os dois cursos da Receita, separados: Auditor-Fiscal e Analista-Tributário (quadro do item 9.6.4 do edital).
// O que é comum fica escrito uma vez só; cada cargo recebe apenas os assuntos do próprio conteúdo programático.
import { DISCIPLINAS } from './edital.js';

const base = (id) => DISCIPLINAS.find((d) => d.id === id);
const sem = (id, ...fora) => base(id).topicos.filter((t) => !fora.includes(t.id));
const juntar = (id, sigla, nome, grupo, questoes, peso, partes, notas = []) => ({ id, sigla, nome, grupo, questoes, peso, topicos: partes.flat(), fontesDisc: [...new Set(partes.flat().map((t) => t.id.split('-')[0]))], notas });
const so = (id, questoes, topicos = base(id).topicos, nome = base(id).nome) => ({ ...base(id), nome, questoes, topicos, fontesDisc: [id] });

const RESUMO = '60 questões de Conhecimentos Básicos (peso 1) + 80 de Conhecimentos Específicos (peso 2) = 220 pontos. É preciso acertar 50% em cada módulo e não zerar nenhuma matéria.';
const ed = (extra) => ({ titulo: 'Edital nº 1/2026 RFB', banca: 'Fundação Getulio Vargas (FGV)', publicacao: '2026-12-18', resumoProva: `${RESUMO} ${extra}`, fonte: 'DOU de 18/12/2026, Seção 3, p. 139 a 153' });

// Assuntos que só o Auditor-Fiscal cobra dentro das matérias comuns.
const SO_AUDITOR = {
  CONT: ['CONT-16', 'CONT-17', 'CONT-18', 'CONT-19', 'CONT-20', 'CONT-21'],
  TRIB: ['TRIB-16', 'TRIB-17', 'TRIB-09'],
};

export const TRILHAS = [
  {
    id: 'auditor', nome: 'Auditor-Fiscal', cargo: 'Auditor-Fiscal da Receita Federal', subtitulo: 'Auditor-Fiscal da Receita Federal do Brasil (AFRFB)',
    publico: 'Nível superior em qualquer área · 30 vagas', avisoEntrada: null, avisoCobertura: null,
    edital: ed('Discursiva: 2 questões (Direito Tributário e Legislação Aduaneira), 30 pontos cada.'),
    disciplinas: [
      so('PORT', 10), so('ING', 6),
      juntar('RLE', 'RE', 'Raciocínio Lógico-Matemático e Estatística', 'Gerais', 6, 1, [base('RLM').topicos, base('EST').topicos]),
      so('CONST', 8), so('ADM', 8),
      juntar('ECFP', 'EF', 'Economia e Finanças Públicas', 'Gerais', 6, 1, [base('ECON').topicos, base('FIN').topicos]),
      juntar('AGP', 'AP', 'Administração Geral e Pública', 'Gerais', 6, 1, [sem('GEST', 'GEST-13'), sem('ADP', 'ADP-06')]),
      so('DADOS', 10),
      so('CONT', 12, base('CONT').topicos, 'Contabilidade Geral e Avançada'), so('AUD', 10), so('TRIB', 12), so('PREV', 10), so('LTRI', 12), so('COMEX', 12), so('ADUA', 12),
    ],
  },
  {
    id: 'analista', nome: 'Analista-Tributário', cargo: 'Analista-Tributário da Receita Federal', subtitulo: 'Analista-Tributário da Receita Federal do Brasil (ATRFB)',
    publico: 'Nível superior em qualquer área · 116 vagas', avisoEntrada: null, avisoCobertura: null,
    edital: ed('Discursiva: 1 questão de Direito Tributário e Previdenciário, 30 pontos.'),
    disciplinas: [
      so('PORT', 10), so('ING', 8),
      juntar('RLE', 'RE', 'Raciocínio Lógico-Matemático e Estatística', 'Gerais', 8, 1, [base('RLM').topicos, sem('EST', 'EST-09')]),
      so('CONST', 8), so('ADM', 8),
      juntar('AGP', 'AP', 'Administração Geral e Pública e Finanças Públicas', 'Gerais', 8, 1, [base('GEST').topicos, base('ADP').topicos, base('FIN').topicos]),
      so('DADOS', 10),
      so('CONT', 16, sem('CONT', ...SO_AUDITOR.CONT), 'Contabilidade Geral'),
      juntar('DTP', 'TP', 'Direito Tributário e Previdenciário', 'Específicos', 20, 2, [sem('TRIB', ...SO_AUDITOR.TRIB), base('PREV').topicos]),
      so('LTRI', 22), so('ADUA', 22),
    ],
  },
];

export const trilhaPorId = (id) => TRILHAS.find((t) => t.id === id) || TRILHAS[0];
export const disciplinasDaTrilha = (id) => trilhaPorId(id).disciplinas;
export const totalDe = (id) => disciplinasDaTrilha(id).reduce((s, d) => s + d.questoes, 0);
