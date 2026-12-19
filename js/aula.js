/* Parte comum das aulas 2+: testes rápidos, matrícula, cópia do código e resultado final.
   Cada aula define window.AULA = {cod, total, gerar(S), pronto(S), pontos(S)} */
const $=s=>document.querySelector(s);
function aviso(t){const e=$("#aviso");e.textContent=t;e.hidden=false;e.focus();}
function embaralha(arr,m,sal){return [...arr].sort((a,b)=>hash32(JSON.stringify(a)+m+sal+SAL)-hash32(JSON.stringify(b)+m+sal+SAL));}
document.querySelectorAll('.quiz').forEach(q=>{
  q.querySelectorAll('button[data-o]').forEach(b=>b.addEventListener('click',()=>{
    const ok=b.dataset.o===q.dataset.ok;
    q.querySelectorAll('button[data-o]').forEach(x=>x.classList.remove('certo','errado'));
    b.classList.add(ok?'certo':'errado');
    q.dataset.res=ok?'1':'0';
    q.querySelector('.fb').textContent=(ok?'✔ ':'✖ ')+(ok?q.dataset.msgOk:q.dataset.msgNo);
  }));
});
let S=null;
$('#btnMat').onclick=()=>{
  const m=$('#mat').value.trim();
  if(!/^\d{4,}$/.test(m)){aviso("Digite sua matrícula (somente números).");return;}
  S={m,seed:semente(m)};
  AULA.gerar(S);
  $('#atividade').hidden=false;$('#explicar').hidden=false;
  $('#atividade').scrollIntoView({behavior:'smooth'});
};
$('#btnCopiar').onclick=()=>{const c=$('#codigo').textContent;(navigator.clipboard?navigator.clipboard.writeText(c):Promise.reject()).then(()=>{$('#fbCopiar').textContent='✔ Código copiado.';},()=>{const r=document.createRange();r.selectNodeContents($('#codigo'));const se=getSelection();se.removeAllRanges();se.addRange(r);$('#fbCopiar').textContent='Código selecionado: aperte Ctrl+C.';});};
$('#btnFim').onclick=()=>{
  if(!S){aviso("Gere a sua atividade primeiro, na parte Fazer.");return;}
  const err=AULA.pronto(S); if(err){aviso(err);return;}
  const qs=[...document.querySelectorAll('.quiz.pont')];
  if(qs.some(q=>q.dataset.res===undefined)){aviso("Responda todas as "+qs.length+" perguntas do teste final.");return;}
  const total=AULA.total+qs.length;
  const pts=AULA.pontos(S)+qs.filter(q=>q.dataset.res==='1').length;
  $('#resumo').textContent="Você fez "+pts+" de "+total+" pontos. "+(pts<total?"Releia o que errou: o código vale com o resultado final.":"Perfeito!");
  $('#codigo').textContent=codigoConclusao(S.m,AULA.cod,pts);$('#matUsada').textContent=S.m;$('#final').hidden=false;$('#final').scrollIntoView({behavior:'smooth'});
};
