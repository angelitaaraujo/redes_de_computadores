/* Glossário em balão: marca as primeiras ocorrências de cada termo técnico e mostra
   "O que é" e "Para que serve" ao passar o mouse, focar com o teclado ou tocar.
   Para incluir um termo novo, acrescente um item em TERMOS (nomes = formas que aparecem no texto). */
(function () {
  'use strict';
  var MAX = 5; // quantas vezes por página cada termo é marcado
  var TERMOS = [
    { id: 'camada', nomes: ['camada','camadas'], oque: 'Uma etapa do trabalho de comunicar, com uma tarefa própria.', serve: 'Para dividir o problema e achar onde está o defeito.' },
    { id: 'encapsulamento', nomes: ['encapsulamento'], oque: 'Cada camada acrescenta uma etiqueta (cabeçalho) na mensagem ao enviá-la.', serve: 'Para a mensagem chegar ao destino certo.' },
    { id: 'topologia', nomes: ['topologia','topologias'], oque: 'O desenho de como os aparelhos estão ligados.', serve: 'Para planejar a rede e saber o que acontece se um cabo falhar.' },
    { id: 'rj45', nomes: ['RJ-45'], oque: 'Conector plástico com 8 contatos na ponta do cabo de rede.', serve: 'Para encaixar o cabo na porta do aparelho.' },
    { id: 'crimpar', nomes: ['crimpar','crimpagem'], oque: 'Prender o conector na ponta do cabo apertando com um alicate especial.', serve: 'Para montar um cabo de rede do tamanho que você precisa.' },
    { id: 't568', nomes: ['T568A','T568B'], oque: 'As duas ordens oficiais das cores dos 8 fios do cabo de rede.', serve: 'Para todos montarem os cabos do mesmo jeito.' },
    { id: 'crossover', nomes: ['crossover'], oque: 'Cabo com uma ponta T568A e a outra T568B.', serve: 'Para ligar aparelhos iguais, como dois computadores.' },
    { id: 'latencia', nomes: ['latência'], oque: 'Tempo que um bit leva para ir da origem ao destino.', serve: 'Para saber se a rede responde rápido, importante em jogos e chamadas.' },
    { id: 'largura', nomes: ['largura de banda'], oque: 'A capacidade máxima de um canal, em Mbps ou Gbps.', serve: 'Para saber o quanto de dados a conexão aguenta, no máximo.' },
    { id: 'throughput', nomes: ['throughput','taxa de transferência'], oque: 'A velocidade real que você consegue num momento.', serve: 'Para saber a velocidade de verdade, não só a prometida.' },
    { id: 'bit', nomes: ['bit','bits'], oque: 'A menor unidade de informação: vale 0 ou 1.', serve: 'Para representar tudo o que passa na rede.' },
    { id: 'monomodo', nomes: ['monomodo','multimodo'], oque: 'Os dois tipos de fibra: monomodo vai muito longe, multimodo é para distâncias menores.', serve: 'Para escolher a fibra certa para a distância.' },
    { id: 'atenuacao', nomes: ['atenuação'], oque: 'Perda de força do sinal com a distância ou com sujeira.', serve: 'Entender por que o sinal fica mais fraco longe.' },
    { id: 'tcp', nomes: ['TCP'], oque: 'Protocolo que divide a mensagem em partes, numera e confere se tudo chegou.', serve: 'Para transmissões que não podem perder nada, como páginas e e-mails.' },
    { id: 'udp', nomes: ['UDP'], oque: 'Protocolo que envia rápido, sem conferir se tudo chegou.', serve: 'Para chamadas de vídeo e jogos, onde a velocidade importa mais.' },
    { id: 'porta', nomes: ['porta','portas'], oque: 'Número que diz qual programa do computador recebe a mensagem.', serve: 'Para o computador entregar cada dado ao programa certo.' },
    { id: 'http', nomes: ['HTTP'], oque: 'Protocolo usado para pedir e entregar páginas da web.', serve: 'Para o navegador conversar com os sites.' },
    { id: 'cabecalho', nomes: ['cabeçalho','cabeçalhos'], oque: 'Etiqueta com informações (endereços, números) colocada na frente da mensagem.', serve: 'Para a rede saber de onde veio e para onde vai.' },
    { id: 'testador', nomes: ['testador de cabos'], oque: 'Aparelho que acende luzes numeradas para conferir se os 8 fios do cabo estão certos.', serve: 'Para saber se o cabo funciona antes de instalar.' },
    { id: 'poe', nomes: ['PoE'], oque: 'Energia que passa pelo próprio cabo de rede.', serve: 'Para alimentar câmeras e pontos de Wi-Fi com um só cabo.' },
    { id: 'host', nomes: ['dispositivo final', 'dispositivos finais', 'hosts', 'host'], oque: 'Aparelho que fica na ponta da rede e que as pessoas usam, como celular, notebook, TV ou câmera.', serve: 'Para pedir e receber informações pela rede.' },
    { id: 'rfc', nomes: ['RFC'], oque: 'Documento público que descreve uma regra (protocolo) da internet.', serve: 'Para que todos os fabricantes e programas sigam as mesmas regras.' },
    { id: 'ietf', nomes: ['IETF'], oque: 'Grupo de pessoas e empresas que organiza e escreve as regras da internet.', serve: 'Para manter a internet funcionando igual em qualquer lugar.' },
    { id: 'enlace', nomes: ['enlace', 'enlaces'], oque: 'O caminho por onde o sinal passa entre dois aparelhos: cabo, fibra ou ondas de rádio.', serve: 'Para levar a informação de um ponto ao outro.' },
    { id: 'rede', nomes: ['rede de computadores', 'redes de computadores', 'rede', 'redes'], oque: 'Um grupo de aparelhos ligados entre si.', serve: 'Para trocar informações: mensagens, fotos, vídeos, páginas e jogos.' },
    { id: 'internet', nomes: ['internet'], oque: 'A maior rede do mundo: uma rede que liga milhões de outras redes.', serve: 'Para você acessar sites, vídeos, jogos e aplicativos de qualquer lugar.' },
    { id: 'cliente', nomes: ['cliente', 'clientes'], oque: 'Aparelho que usa a rede, como celular, notebook, TV ou videogame.', serve: 'Ele pede coisas à rede (uma página, um vídeo) e mostra o resultado para você.' },
    { id: 'servidor', nomes: ['servidor', 'servidores'], oque: 'Computador que fica ligado o tempo todo guardando e entregando informações.', serve: 'Para responder aos pedidos dos clientes, como entregar uma página de um site.' },
    { id: 'roteador', nomes: ['roteador', 'roteadores', 'roteador wi-fi'], oque: 'Caixinha que recebe a internet que chega na casa e a reparte entre os aparelhos.', serve: 'Para ligar todos os aparelhos à internet, por cabo ou por Wi-Fi, entregando cada resposta ao aparelho certo.' },
    { id: 'switch', nomes: ['switch', 'switches'], oque: 'Aparelho com várias entradas para cabos de rede.', serve: 'Para ligar vários computadores na mesma rede e levar os dados só até o destino certo.' },
    { id: 'ont', nomes: ['ONT'], oque: 'Caixinha que fica na entrada da casa e recebe a fibra óptica do provedor.', serve: 'Para transformar a luz da fibra em sinal de rede que o roteador entende.' },
    { id: 'modem', nomes: ['modem'], oque: 'Aparelho que converte o sinal que vem do provedor para o formato usado dentro da casa.', serve: 'Para a sua casa conseguir "conversar" com a rede do provedor.' },
    { id: 'provedor', nomes: ['provedor', 'provedores', 'provedor de internet'], oque: 'Empresa que vende o acesso à internet.', serve: 'Para levar a internet até a sua casa e cuidar dos cabos e equipamentos na rua.' },
    { id: 'fibra', nomes: ['fibra óptica', 'fibra optica', 'fibra'], oque: 'Cabo finíssimo de vidro ou plástico que leva dados na forma de luz.', serve: 'Para levar a internet com muita velocidade e por longas distâncias.' },
    { id: 'par-trancado', nomes: ['par trançado'], oque: 'Cabo de rede comum, com fios de cobre trançados de dois em dois.', serve: 'Para ligar computadores, roteadores e switches por cabo.' },
    { id: 'cabo-rede', nomes: ['cabo de rede'], oque: 'Cabo com um conector nas pontas (parecido com o de telefone, mas maior).', serve: 'Para ligar um aparelho ao roteador ou ao switch de forma estável.' },
    { id: 'wifi', nomes: ['Wi-Fi', 'wifi'], oque: 'Jeito de ligar o aparelho à rede sem fio, por ondas de rádio.', serve: 'Para usar a internet sem cabo, andando pela casa.' },
    { id: 'ip', nomes: ['endereço IP', 'endereços IP', 'IP'], oque: 'Número que identifica um aparelho na rede, como 192.168.0.1.', serve: 'Para as respostas chegarem ao aparelho certo, como o endereço de uma casa para o carteiro.' },
    { id: 'mascara', nomes: ['máscara de rede', 'máscara'], oque: 'Número que acompanha o IP e mostra quais endereços pertencem à mesma rede.', serve: 'Para o aparelho saber se o destino está na própria rede ou fora dela.' },
    { id: 'gateway', nomes: ['gateway'], oque: 'O aparelho (normalmente o roteador) por onde a rede sai para a internet.', serve: 'Para os pedidos que não são para dentro de casa saberem por onde sair.' },
    { id: 'dns', nomes: ['DNS'], oque: 'Serviço que traduz nomes de sites (como google.com) em endereços IP.', serve: 'Para você digitar nomes fáceis de lembrar em vez de números.' },
    { id: 'dhcp', nomes: ['DHCP'], oque: 'Serviço que entrega um endereço IP a cada aparelho que entra na rede.', serve: 'Para você não precisar configurar o IP à mão em cada aparelho.' },
    { id: 'ping', nomes: ['ping'], oque: 'Comando que pergunta "você está aí?" a outro aparelho e mede o tempo da resposta.', serve: 'Para descobrir se existe caminho entre dois aparelhos e onde está o defeito.' },
    { id: 'ms', nomes: ['milissegundos', 'ms'], oque: 'Milésimo de segundo (1 ms = 0,001 s).', serve: 'Para medir o tempo que uma resposta leva para voltar. Quanto menor, melhor.' },
    { id: 'ttl', nomes: ['TTL'], oque: 'Número que limita quantos aparelhos uma mensagem pode atravessar.', serve: 'Para a mensagem não ficar rodando para sempre na rede se algo estiver errado.' },
    { id: 'bytes', nomes: ['bytes', 'byte'], oque: 'Unidade que mede o tamanho de uma informação digital.', serve: 'Para saber o tamanho de arquivos e de mensagens enviadas pela rede.' },
    { id: 'pacote', nomes: ['pacote', 'pacotes'], oque: 'Pedacinho de informação enviado pela rede, com origem e destino escritos.', serve: 'Para dividir arquivos grandes em partes pequenas que viajam e se juntam no destino.' },
    { id: 'protocolo', nomes: ['protocolo', 'protocolos'], oque: 'Conjunto de regras para dois aparelhos se entenderem.', serve: 'Para todos os fabricantes e aparelhos "falarem a mesma língua".' },
    { id: 'tcpip', nomes: ['TCP/IP'], oque: 'Conjunto de protocolos que a internet usa.', serve: 'Para organizar como os dados são endereçados, enviados e recebidos.' },
    { id: 'osi', nomes: ['modelo OSI', 'OSI'], oque: 'Um mapa que divide a comunicação em 7 camadas.', serve: 'Para localizar em qual camada está o problema.' },
    { id: 'mac', nomes: ['endereço MAC', 'MAC'], oque: 'Número de identificação gravado de fábrica na placa de rede.', serve: 'Para o switch entregar os dados ao aparelho certo dentro da rede local.' },
    { id: 'ethernet', nomes: ['Ethernet'], oque: 'Tecnologia usada nas redes por cabo.', serve: 'Para definir como os dados trafegam pelos cabos de rede.' },
    { id: 'lan', nomes: ['LAN', 'rede local'], oque: 'Rede pequena, como a de uma casa, escola ou empresa.', serve: 'Para ligar aparelhos próximos e compartilhar internet e arquivos.' },
    { id: 'nat', nomes: ['NAT'], oque: 'Técnica em que o roteador troca os endereços privados pelo endereço público.', serve: 'Para vários aparelhos da casa usarem a internet com um único endereço público.' },
    { id: 'ssid', nomes: ['SSID'], oque: 'O nome da rede Wi-Fi que aparece na lista do celular.', serve: 'Para você reconhecer e escolher a rede certa.' },
    { id: 'wpa', nomes: ['WPA2', 'WPA3'], oque: 'Tipos de proteção por senha para redes Wi-Fi.', serve: 'Para impedir que desconhecidos usem ou espionem a sua rede.' },
    { id: 'firewall', nomes: ['firewall'], oque: 'Programa ou aparelho que filtra o que pode entrar e sair da rede.', serve: 'Para bloquear acessos indesejados e proteger a rede.' },
    { id: 'cabeamento', nomes: ['cabeamento estruturado'], oque: 'Jeito organizado e padronizado de instalar cabos de rede em um prédio.', serve: 'Para a rede ser fácil de montar, conferir e consertar.' },
    { id: 'rack', nomes: ['rack'], oque: 'Armário de metal onde ficam switches, roteadores e painéis de cabos.', serve: 'Para guardar e organizar os equipamentos da rede num só lugar.' },
    { id: 'patch-panel', nomes: ['patch panel'], oque: 'Painel com várias tomadas onde chegam os cabos das salas.', serve: 'Para organizar os cabos e ligar cada ponto ao switch com cabos curtos.' },
    { id: 'packet-tracer', nomes: ['Packet Tracer'], oque: 'Programa gratuito da Cisco que simula redes no computador.', serve: 'Para montar e testar redes sem precisar de equipamentos de verdade.' },
    { id: 'wireshark', nomes: ['Wireshark'], oque: 'Programa que captura e mostra o que passa pela rede.', serve: 'Para ver, mensagem por mensagem, o que está acontecendo.' },
    { id: 'subrede', nomes: ['sub-rede','sub-redes'], oque: 'Uma parte menor de um bloco de endereços, usada por um setor.', serve: 'Para organizar, proteger e separar o tráfego dos setores.' },
    { id: 'prefixo', nomes: ['prefixo','prefixos'], oque: 'O número depois da barra (/26): quantos bits identificam a rede.', serve: 'Para saber o tamanho do bloco de endereços.' },
    { id: 'broadcast', nomes: ['broadcast'], oque: 'O último endereço de um bloco, usado para falar com todos da sub-rede.', serve: 'Para avisar todos de uma vez. Não pode ser IP de computador.' },
    { id: 'socket', nomes: ['socket'], oque: 'A combinação de IP e porta, como 200.5.5.5:80.', serve: 'Para identificar o ponto exato de uma conversa.' },
    { id: 'handshake', nomes: ['handshake'], oque: 'O aperto de mão em três passos com que o TCP abre uma conexão.', serve: 'Para os dois lados combinarem antes de trocar dados.' },
    { id: 'pppoe', nomes: ['PPPoE'], oque: 'Um login (usuário e senha) que o roteador faz no provedor.', serve: 'Para o provedor saber quem é o cliente e entregar o IP.' },
    { id: 'cgnat', nomes: ['CGNAT'], oque: 'NAT feito pelo provedor: vários clientes dividem um mesmo IP público.', serve: 'Para economizar IPs, mas atrapalha quem quer hospedar servidor.' },
    { id: 'demarcacao', nomes: ['ponto de demarcação','demarcação'], oque: 'O lugar onde termina a rede do provedor e começa a do cliente.', serve: 'Para saber de quem é a responsabilidade de cada trecho.' },
    { id: 'ipv6', nomes: ['IPv6'], oque: 'A versão nova do endereço IP, com 128 bits, escrita em hexadecimal.', serve: 'Para haver endereços de sobra para todos os aparelhos do mundo.' },
    { id: 'hexteto', nomes: ['hexteto', 'hextetos'], oque: 'Cada grupo de quatro dígitos hexadecimais de um endereço IPv6.', serve: 'Para dividir o endereço IPv6 em 8 pedaços fáceis de ler.' },
    { id: 'slaac', nomes: ['SLAAC'], oque: 'Jeito de o aparelho montar sozinho o próprio endereço IPv6, a partir do prefixo anunciado pelo roteador.', serve: 'Para configurar IPv6 sem servidor DHCP.' },
    { id: 'linklocal', nomes: ['link-local'], oque: 'Endereço IPv6 que começa com fe80 e só vale dentro da rede local.', serve: 'Para os aparelhos vizinhos conversarem, mesmo sem configuração.' },
    { id: 'dns-registro', nomes: ['registro MX', 'registros MX'], oque: 'Registro do DNS que diz qual servidor recebe o e-mail do domínio.', serve: 'Para o e-mail achar o caminho até a empresa.' },
    { id: 'smtp', nomes: ['SMTP'], oque: 'Protocolo que envia e-mail de um servidor para outro.', serve: 'Para entregar a mensagem ao servidor do destinatário.' },
    { id: 'imap', nomes: ['IMAP', 'POP3'], oque: 'Protocolos para ler o e-mail guardado no servidor.', serve: 'Para abrir sua caixa de entrada no computador.' },
    { id: 'ftp', nomes: ['FTP'], oque: 'Protocolo antigo de transferência de arquivos, sem criptografia.', serve: 'Para enviar e baixar arquivos de um servidor.' },
    { id: 'ssh', nomes: ['SSH'], oque: 'Protocolo de acesso remoto seguro ao terminal de outro computador.', serve: 'Para administrar servidores à distância.' },
    { id: 'redirecionamento', nomes: ['redirecionamento de porta'], oque: 'Regra do roteador que manda o que chega numa porta de fora para um servidor de dentro.', serve: 'Para publicar um serviço da empresa na internet.' },
    { id: 'vlan', nomes: ['VLAN', 'VLANs'], oque: 'Divisão lógica da rede em partes separadas dentro do mesmo equipamento.', serve: 'Para separar funcionários, visitantes e câmeras.' },
    { id: 'radius', nomes: ['RADIUS', '802.1X'], oque: 'Sistema que confere usuário e senha de cada pessoa antes de liberar o Wi-Fi.', serve: 'Para saber quem entrou na rede, sem senha única compartilhada.' },
    { id: 'ap', nomes: ['ponto de acesso'], oque: 'O aparelho que emite o sinal Wi-Fi, ligado à rede por cabo.', serve: 'Para cobrir o escritório com Wi-Fi.' },
    { id: 'roaming', nomes: ['roaming'], oque: 'Quando o aparelho passa de um ponto de acesso para outro sem cair.', serve: 'Para andar pelo prédio sem perder a conexão.' },
    { id: 'telnet', nomes: ['Telnet'], oque: 'Acesso remoto antigo que manda tudo, inclusive a senha, em texto puro.', serve: 'Hoje serve de aviso: use o SSH no lugar dele.' },
    { id: 'criptografia', nomes: ['criptografia', 'cifra', 'cifrada', 'cifrar'], oque: 'Embaralhar uma mensagem com uma chave para que só quem tem a chave consiga ler.', serve: 'Para proteger senhas e dados no caminho pela rede.' },
    { id: 'menor privilegio', nomes: ['menor privilégio'], oque: 'Regra de dar a cada pessoa ou aparelho só o acesso de que precisa.', serve: 'Para limitar o estrago se alguém for invadido.' },
    { id: 'defesa em camadas', nomes: ['defesa em camadas'], oque: 'Usar várias proteções juntas, para que uma cubra a falha da outra.', serve: 'Para que um erro isolado não derrube a segurança toda.' },
    { id: 'dmz', nomes: ['DMZ'], oque: 'Rede separada onde ficam os servidores visíveis da internet.', serve: 'Para que, se um servidor for invadido, o resto da empresa continue protegido.' },
    { id: 'hardening', nomes: ['endurecer', 'hardening'], oque: 'Reduzir os pontos fracos de um equipamento: desligar o que não usa, trocar senhas, atualizar.', serve: 'Para deixar o equipamento mais difícil de atacar.' },
    { id: 'vlsm', nomes: ['VLSM'], oque: 'Dividir um bloco de endereços em fatias de tamanhos diferentes.', serve: 'Para dar a cada setor o tamanho que ele precisa, sem desperdício.' },
    { id: 'banca', nomes: ['banca'], oque: 'As pessoas que ouvem a sua apresentação e fazem perguntas.', serve: 'Para verificar se você entende o que montou.' }
  ];
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'); }
  var mapa = {}, todos = [];
  TERMOS.forEach(function (t) {
    t.nomes.forEach(function (n) { mapa[n.toLowerCase()] = t; todos.push(n); });
  });
  todos.sort(function (a, b) { return b.length - a.length; });
  var re;
  try {
    re = new RegExp('(?<![\\p{L}\\p{N}_.-])(' + todos.map(esc).join('|') + ')(?![\\p{L}\\p{N}_-])', 'giu');
  } catch (e) { return; } // navegador antigo: o site segue funcionando sem balões
  var IGNORAR = 'CODE,PRE,BUTTON,SUMMARY,A,H1,H2,H3,H4,SELECT,OPTION,TEXTAREA,INPUT,SCRIPT,STYLE,LABEL,ABBR,.faixa,.term,.codigo,.tab th';
  var contagem = {};
  function ignorado(no) {
    for (var el = no.parentElement; el; el = el.parentElement) {
      if (el.classList && (el.classList.contains('faixa') || el.classList.contains('codigo'))) return true;
      if (IGNORAR.indexOf(el.tagName) > -1 && el.tagName.length > 0 && /^[A-Z0-9]+$/.test(el.tagName) && ('CODE,PRE,BUTTON,SUMMARY,A,H1,H2,H3,H4,SELECT,OPTION,TEXTAREA,INPUT,SCRIPT,STYLE,LABEL,ABBR').split(',').indexOf(el.tagName) > -1) return true;
    }
    return false;
  }
  function marcar(raiz) {
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, null), nos = [], n;
    while ((n = w.nextNode())) { if (n.nodeValue.trim() && !ignorado(n)) nos.push(n); }
    nos.forEach(function (no) {
      var txt = no.nodeValue, ult = 0, frag = document.createDocumentFragment(), achou = false, m;
      re.lastIndex = 0;
      while ((m = re.exec(txt))) {
        var t = mapa[m[1].toLowerCase()]; if (!t) continue;
        contagem[t.id] = (contagem[t.id] || 0);
        if (contagem[t.id] >= MAX) continue;
        contagem[t.id]++; achou = true;
        frag.appendChild(document.createTextNode(txt.slice(ult, m.index)));
        var s = document.createElement('span');
        s.className = 'termo'; s.tabIndex = 0; s.setAttribute('role', 'button');
        s.setAttribute('data-termo', t.id); s.textContent = m[1];
        frag.appendChild(s); ult = m.index + m[1].length;
      }
      if (achou) { frag.appendChild(document.createTextNode(txt.slice(ult))); no.parentNode.replaceChild(frag, no); }
    });
  }
  var porId = {}; TERMOS.forEach(function (t) { porId[t.id] = t; });
  var tip, atual = null;
  function criarTip() {
    tip = document.createElement('div'); tip.id = 'balao-termo'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
    document.body.appendChild(tip);
  }
  function mostrar(el) {
    var t = porId[el.getAttribute('data-termo')]; if (!t) return;
    atual = el;
    tip.innerHTML = '<strong></strong><p><b>O que é:</b> <span class="a"></span></p><p><b>Para que serve:</b> <span class="b"></span></p>';
    tip.querySelector('strong').textContent = t.nomes[0].charAt(0).toUpperCase() + t.nomes[0].slice(1);
    tip.querySelector('.a').textContent = t.oque; tip.querySelector('.b').textContent = t.serve;
    tip.hidden = false; el.setAttribute('aria-describedby', 'balao-termo');
    var r = el.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    var x = Math.max(8, Math.min(window.innerWidth - tw - 8, r.left + r.width / 2 - tw / 2));
    var y = r.top - th - 10; if (y < 8) y = r.bottom + 10;
    tip.style.left = (x + window.scrollX) + 'px'; tip.style.top = (y + window.scrollY) + 'px';
  }
  function esconder() { if (tip) tip.hidden = true; if (atual) { atual.removeAttribute('aria-describedby'); atual = null; } }
  function iniciar() {
    var raiz = document.querySelector('.aula-corpo'); if (!raiz) return;
    marcar(raiz); criarTip();
    raiz.addEventListener('mouseover', function (e) { var el = e.target.closest && e.target.closest('.termo'); if (el) mostrar(el); });
    raiz.addEventListener('mouseout', function (e) { if (e.target.closest && e.target.closest('.termo')) esconder(); });
    raiz.addEventListener('focusin', function (e) { var el = e.target.closest && e.target.closest('.termo'); if (el) mostrar(el); });
    raiz.addEventListener('focusout', function (e) { if (e.target.closest && e.target.closest('.termo')) esconder(); });
    raiz.addEventListener('click', function (e) { var el = e.target.closest && e.target.closest('.termo'); if (el) { if (atual === el && !tip.hidden) esconder(); else mostrar(el); } });
    raiz.addEventListener('keydown', function (e) { var el = e.target.closest && e.target.closest('.termo'); if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); mostrar(el); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') esconder(); });
    document.addEventListener('click', function (e) { if (!(e.target.closest && e.target.closest('.termo'))) esconder(); });
    window.addEventListener('scroll', esconder, { passive: true });
  }
  window.GLOSSARIO_TERMOS = TERMOS;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
