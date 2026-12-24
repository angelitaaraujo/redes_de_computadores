// Validação leve: gera parâmetros a partir da matrícula e um código de conclusão.
// ATENÇÃO: o "SAL" é visível no código-fonte; serve para dificultar cópia casual, não para prova valendo nota.
const SAL = "redes-ifc-videira-fac09c853a514ef4";
function hash32(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return h>>>0;}
function semente(matricula){return hash32("seed|"+matricula.trim()+"|"+SAL);}
function codigoConclusao(matricula,atividade,pontos){
  const h=hash32([matricula.trim(),atividade,pontos,SAL].join("|")).toString(36).toUpperCase().padStart(7,"0");
  return atividade+"-"+pontos+"-"+h;
}
// Aceita espaços, hífens "estranhos" (– —), minúsculas e confusão O/0 e I/1 ao digitar à mão.
function normalizaCodigo(c){
  return String(c).toUpperCase().replace(/[\u2010-\u2015\u2212]/g,"-").replace(/[^A-Z0-9-]/g,"").replace(/O/g,"0").replace(/I/g,"1");
}
function conferir(matricula,codigo){
  const m=String(matricula).replace(/\D/g,"");
  const alvo=normalizaCodigo(codigo);
  const p=String(codigo).toUpperCase().replace(/[\u2010-\u2015\u2212]/g,"-").replace(/[^A-Z0-9-]/g,"").split("-");
  if(p.length!==3||!m) return null;
  const esperado=normalizaCodigo(codigoConclusao(m,p[0],p[1]));
  return esperado===alvo?{atividade:p[0],pontos:p[1]}:null;
}
