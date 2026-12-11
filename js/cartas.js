// DETONADO — o que os leitores mandaram e a redação publicou (página Seções).
// Chega pelos formulários do GitHub (.github/ISSUE_TEMPLATE/carta.yml e detonador.yml). Só entra aqui o que
// alguém mandou de verdade e autorizou publicar: nada de carta ou detonador inventado.
//
// Carta:      { nome, cidade, edicao: '<slug do jogo>' ou null (o site em geral), data: 'AAAA-MM-DD', texto, resposta, issue: <número> }
// Detonador:  { nome, jogo: '<slug>', tipo: 'platina' ou '100', data: 'AAAA-MM-DD', recado, prova: '<link>', issue: <número> }
// O mais novo vai primeiro. O primeiro detonador da lista é o "do mês".
window.DETONADO_CARTAS = [];
window.DETONADO_DETONADORES = [];
