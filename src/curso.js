// Configuração do curso. Numa central nova, o que muda está aqui e em src/data/ (edital e conteúdo).
// Não coloque aqui nada que imite o órgão (brasão, logotipo, nome de domínio): o projeto é independente.
// Exceção: o ícone usa o símbolo da Receita, por decisão do dono em 25/12/2026. O aviso "sem vínculo" fica no app.
export const CURSO = {
  id: 'rfb',                         // curto, minúsculo, sem espaço. É o endereço (/rfb/) e a chave do progresso salvo.
  sigla: 'RFB',                   // aparece no topo: "Curso: RFB · cargo"
  cargo: 'Auditor-Fiscal e Analista-Tributário',
  orgao: 'a Receita Federal',                   // usado no aviso "sem vínculo com ..."
  banca: 'FGV',                   // banca de referência do estilo das questões: usada no tutor
  edital: 'Edital nº 1/2026 RFB', // rótulo curto da matriz em uso: sem ano e sem "antigo"
  fuso: 'America/Bahia',                // fuso usado para "hoje" e para a saudação
};

// Cada central tem a própria chave no navegador: as centrais ficam no mesmo site (centraldeestudos.github.io)
// e dividem o mesmo armazenamento. Chaves diferentes impedem que o progresso de uma apague o da outra.
export const CHAVE = `cde-${CURSO.id}`;
