/* Ajustes de visão: daltonismo, alto contraste, tamanho da letra e fonte para dislexia.
   Guarda a escolha no navegador (localStorage). Carregue no <head> com defer. */
(function () {
  'use strict';
  var root = document.documentElement;
  var K = 'ac-visao';
  var padrao = { dalt: 0, contraste: 0, fonte: 0, disl: 0, espaco: 0 };
  var s = Object.assign({}, padrao);
  try { s = Object.assign(s, JSON.parse(localStorage.getItem(K) || '{}')); } catch (e) {}
  function salvar() { try { localStorage.setItem(K, JSON.stringify(s)); } catch (e) {} }
  function aplicar() {
    root.classList.toggle('modo-daltonico', !!s.dalt);
    root.classList.toggle('alto-contraste', !!s.contraste);
    root.classList.toggle('fonte-dislexia', !!s.disl);
    root.classList.toggle('espaco-largo', !!s.espaco);
    root.style.fontSize = (100 + 15 * s.fonte) + '%';
    var b = document.getElementById('btn-visao');
    if (b) b.setAttribute('aria-expanded', document.getElementById('painel-visao') && !document.getElementById('painel-visao').hidden ? 'true' : 'false');
    ['dalt', 'contraste', 'disl', 'espaco'].forEach(function (k) {
      var c = document.getElementById('v-' + k); if (c) c.checked = !!s[k];
    });
    var f = document.getElementById('v-fonte-val'); if (f) f.textContent = (100 + 15 * s.fonte) + '%';
  }
  aplicar();

  function criar() {
    var grupo = document.querySelector('.control-group');
    if (!grupo) return;
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'btn-visao'; b.className = 'btn-icon';
    b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'painel-visao');
    b.title = 'Ajustes de visão: daltonismo, contraste, tamanho da letra';
    b.textContent = '👁 Visão';
    var p = document.createElement('div');
    p.id = 'painel-visao'; p.hidden = true; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Ajustes de visão');
    p.innerHTML =
      '<h2>Ajustes de visão</h2>' +
      '<label><input type="checkbox" id="v-dalt"> <b>Daltonismo</b><small>Troca verde e vermelho por azul e laranja e usa símbolos ✔ ✖.</small></label>' +
      '<label><input type="checkbox" id="v-contraste"> <b>Alto contraste</b><small>Texto e bordas mais fortes.</small></label>' +
      '<label><input type="checkbox" id="v-disl"> <b>Letra para dislexia</b><small>Letras mais abertas e linhas mais separadas.</small></label>' +
      '<label><input type="checkbox" id="v-espaco"> <b>Mais espaço entre linhas</b></label>' +
      '<div class="v-fonte"><b>Tamanho da letra</b> <button type="button" id="v-menos" aria-label="Diminuir a letra">A−</button> <span id="v-fonte-val" aria-live="polite">100%</span> <button type="button" id="v-mais" aria-label="Aumentar a letra">A+</button></div>' +
      '<button type="button" id="v-limpar">Voltar ao padrão</button>';
    document.body.appendChild(p);
    grupo.appendChild(b);
    function abrir(x) { p.hidden = !x; b.setAttribute('aria-expanded', x ? 'true' : 'false'); if (x) p.querySelector('input').focus(); else b.focus(); }
    b.addEventListener('click', function () { abrir(p.hidden); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !p.hidden) abrir(false); });
    document.addEventListener('click', function (e) { if (!p.hidden && !p.contains(e.target) && e.target !== b) { p.hidden = true; b.setAttribute('aria-expanded', 'false'); } });
    ['dalt', 'contraste', 'disl', 'espaco'].forEach(function (k) {
      document.getElementById('v-' + k).addEventListener('change', function (e) { s[k] = e.target.checked ? 1 : 0; salvar(); aplicar(); });
    });
    document.getElementById('v-menos').addEventListener('click', function () { s.fonte = Math.max(-1, s.fonte - 1); salvar(); aplicar(); });
    document.getElementById('v-mais').addEventListener('click', function () { s.fonte = Math.min(4, s.fonte + 1); salvar(); aplicar(); });
    document.getElementById('v-limpar').addEventListener('click', function () { s = Object.assign({}, padrao); salvar(); aplicar(); });
    aplicar();
  }
  document.addEventListener('DOMContentLoaded', criar);
})();
