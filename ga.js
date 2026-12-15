/* alto · métricas do site (Google Analytics 4) com aviso de cookies (LGPD)
   O GA4 só carrega depois que o visitante aceita. A escolha fica salva neste navegador.
   Para incluir numa página: <script src="/ga.js" defer></script> antes do </head>. */
(function(){
  var GA_ID = 'G-XT71GKD829';
  var KEY = 'alto.cookies';

  function lerEscolha(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
  function salvar(v){ try{ localStorage.setItem(KEY, v); }catch(e){} }

  function carregarGA(){
    if (window.__altoGA) return; window.__altoGA = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA_ID, {anonymize_ip: true});
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function aviso(){
    var css = document.createElement('style');
    css.textContent =
      '.alto-ck{position:fixed;left:16px;bottom:16px;z-index:9999;max-width:360px;padding:18px 20px 16px;' +
      'background:linear-gradient(135deg,rgba(255,102,0,.10),rgba(255,255,255,.96) 55%),#fff;' +
      'border:1px solid rgba(255,102,0,.28);border-radius:16px;box-shadow:0 12px 32px rgba(33,27,22,.12);' +
      'font-family:var(--sans,"Glora",system-ui,sans-serif);color:var(--ink,#211B16);font-size:14px;line-height:1.5;' +
      'opacity:0;transform:translateY(10px);transition:opacity .35s ease,transform .35s ease}' +
      '.alto-ck.on{opacity:1;transform:none}' +
      '.alto-ck b{display:block;font-weight:600;font-size:15px;margin-bottom:4px;color:#FF6600}' +
      '.alto-ck p{margin:0 0 14px}' +
      '.alto-ck .bt{display:flex;gap:8px}' +
      '.alto-ck button{font:inherit;font-weight:500;font-size:13px;padding:8px 16px;border-radius:999px;cursor:pointer;transition:background .2s,color .2s}' +
      '.alto-ck .ok{background:#FF6600;color:#fff;border:1px solid #FF6600}' +
      '.alto-ck .ok:hover{background:#CC5200;border-color:#CC5200}' +
      '.alto-ck .no{background:transparent;color:#FF6600;border:1px solid rgba(255,102,0,.45)}' +
      '.alto-ck .no:hover{background:rgba(255,102,0,.08)}' +
      '@media (max-width:480px){.alto-ck{left:12px;right:12px;bottom:12px;max-width:none}}';
    document.head.appendChild(css);

    var box = document.createElement('div');
    box.className = 'alto-ck'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Aviso de cookies');
    box.innerHTML = '<b>cookies</b><p>Usamos cookies do Google Analytics para entender como as pessoas visitam o site da alto. Nenhum dado é usado para anúncios.</p>' +
      '<div class="bt"><button class="ok" type="button">Aceitar</button><button class="no" type="button">Recusar</button></div>';
    document.body.appendChild(box);
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ box.classList.add('on'); }); });

    function fechar(){ box.classList.remove('on'); setTimeout(function(){ box.remove(); }, 400); }
    box.querySelector('.ok').onclick = function(){ salvar('sim'); carregarGA(); fechar(); };
    box.querySelector('.no').onclick = function(){ salvar('nao'); fechar(); };
  }

  var escolha = lerEscolha();
  if (escolha === 'sim') carregarGA();
  else if (escolha !== 'nao'){
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', aviso); else aviso();
  }
})();
