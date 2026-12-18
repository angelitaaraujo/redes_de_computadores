// Validação leve: gera parâmetros a partir da matrícula e um código de conclusão.
// ATENÇÃO: o "SAL" é visível no código-fonte; serve para dificultar cópia casual, não para prova valendo nota.
const SAL = "redes-tecnico-2027-troque-este-sal";
function hash32(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return h>>>0;}
function semente(matricula){return hash32("seed|"+matricula.trim()+"|"+SAL);}
function codigoConclusao(matricula,atividade,pontos){
  const h=hash32([matricula.trim(),atividade,pontos,SAL].join("|")).toString(36).toUpperCase().padStart(7,"0");
  return atividade+"-"+pontos+"-"+h;
}
function conferir(matricula,codigo){
  const p=codigo.trim().toUpperCase().split("-");
  if(p.length!==3) return null;
  const ok=codigoConclusao(matricula,p[0],p[1]).toUpperCase()===codigo.trim().toUpperCase();
  return ok?{atividade:p[0],pontos:p[1]}:null;
}
