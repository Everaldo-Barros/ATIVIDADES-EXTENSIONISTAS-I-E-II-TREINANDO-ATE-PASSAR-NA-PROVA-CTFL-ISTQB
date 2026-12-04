// Adicione como novo arquivo ao Apps Script do formulário; não substitua Código.gs.
function doGet() {
  const form = FormApp.openById('1xuS98LG5ghZwScs7q7qaheLbUWo2J_etO4mCrC0SAzo');
  const respostas = form.getResponses();
  const escalas = [
    ['Facilidade de utilização','Como você avalia a facilidade de utilização?',1,5],
    ['Qualidade do conteúdo','Como você avalia a qualidade do conteúdo?',1,5],
    ['Aparência visual','Como você avalia a aparência visual?',1,5],
    ['Interatividade','Como você avalia a interatividade?',1,5],
    ['Acessibilidade','Como você avalia a acessibilidade?',1,5],
    ['Contribuição ao aprendizado','Quanto a plataforma contribuiu para seu aprendizado?',1,5],
    ['Conhecimento antes','Qual era seu conhecimento sobre testes de software antes de utilizar a plataforma?',1,5],
    ['Conhecimento depois','Como você avalia seu conhecimento após utilizar a plataforma?',1,5],
    ['Recomendação','Você recomendaria o CTFL Quest?',0,10]
  ];
  const dados = escalas.map(e => ({e:e, valores:[]}));
  respostas.forEach(r => r.getItemResponses().forEach(i => {
    const d = dados.find(x => x.e[1] === i.getItem().getTitle());
    const v = Number(i.getResponse());
    if(d && i.getResponse() !== '' && Number.isInteger(v) && v >= d.e[2] && v <= d.e[3]) d.valores.push(v);
  }));
  const linhas = dados.map(d => {
    const n=d.valores.length;
    if(n<5) return '<section><h2>'+d.e[0]+'</h2><p>Indicador disponível a partir de 5 respostas válidas.</p></section>';
    const media=d.valores.reduce((a,b)=>a+b,0)/n;
    return '<section><h2>'+d.e[0]+'</h2><p>'+media.toFixed(2).replace('.',',')+' / '+d.e[3]+' · '+n+' respostas válidas</p><meter min="'+d.e[2]+'" max="'+d.e[3]+'" value="'+media+'">'+media+'</meter></section>';
  }).join('');
  return HtmlService.createHtmlOutput('<!doctype html><html lang="pt-BR"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font:16px system-ui;background:#101a2e;color:#eef4ff;padding:16px}section{border:1px solid #41536e;border-radius:12px;padding:12px;margin:10px 0}h2{font-size:17px}meter{width:100%;height:22px}</style><h1>Resultados comunitários</h1><p>Total de envios: '+respostas.length+'</p><p>Atualizado em '+Utilities.formatDate(new Date(),'America/Sao_Paulo','dd/MM/yyyy HH:mm')+'</p>'+linhas+'<p>Resultados descritivos, autorrelatados. Não são prova de aprendizagem nem representam participantes únicos. Nenhum comentário ou dado individual é publicado.</p></html>').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
