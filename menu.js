/* Menu du site (bouton ☰ en haut à droite), FR ou EN selon la langue de la page.
   Pour ajouter ou changer un lien : modifier les listes FR et EN ci-dessous. */
(function () {
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var WA = 'https://wa.me/14388639709';
  var FR = [
    ['Accueil', '/'],
    ['Les prix', '/#offres'],
    ['Toutes les formations', '/formations/', 1],
    ['Extension de cils', '/formation-extension-cils/', 2],
    ['Lash lift', '/formation-lash-lift/', 2],
    ['Lash lift coréen', '/formation-lash-lift-coreen/', 2],
    ['Brow lift', '/formation-brow-lift/', 2],
    ['Volume russe', '/formation-volume-russe/', 2],
    ['Lipocavitation & RF', '/formation-lipocavitation-radiofrequence/', 2],
    ['Butt lift & madérothérapie', '/formation-butt-lift-maderotherapie/', 2],
    ['Pack Laser avancé', '/formation-laser-ipl-carbon-peel/', 2],
    ['Blog', '/blog/'],
    ['Combien tu peux gagner', '/#revenus'],
    ['Qui suis-je', '/#apropos'],
    ['Guide gratuit', '/#guide'],
    ['Pour les pros', '/#noel'],
    ['Questions fréquentes', '/#faq'],
    ['Espace élève', '/app/'],
    ['Contact WhatsApp', WA, 0, 1],
    ['English', '/en/', 0, 0, 'en']
  ];
  var EN_L = [
    ['Home', '/en/'],
    ['Prices', '/en/#pricing'],
    ['All courses', '/en/courses/', 1],
    ['Lash extensions', '/en/lash-extension-course/', 2],
    ['Lash lift', '/en/lash-lift-course/', 2],
    ['Korean lash lift', '/en/korean-lash-lift-course/', 2],
    ['Brow lamination', '/en/brow-lamination-course/', 2],
    ['Russian volume', '/en/russian-volume-lash-course/', 2],
    ['Cavitation & RF', '/en/cavitation-radiofrequency-course/', 2],
    ['Butt lift & wood therapy', '/en/butt-lift-wood-therapy-course/', 2],
    ['Advanced laser pack', '/en/laser-ipl-carbon-peel-course/', 2],
    ['Blog', '/en/blog/'],
    ['About me', '/en/#about'],
    ['Free guide', '/en/#guide'],
    ['FAQ', '/en/#faq'],
    ['Student area', '/app/'],
    ['WhatsApp contact', WA, 0, 1],
    ['Français', '/', 0, 0, 'fr']
  ];
  var items = en ? EN_L : FR;

  var css =
    '.dm-burger{display:inline-flex;align-items:center;justify-content:center;flex-direction:column;gap:5px;width:44px;height:44px;margin-left:6px;padding:0;border:1px solid #d9d4d6;background:transparent;cursor:pointer;flex:none}' +
    '.dm-burger span{display:block;width:20px;height:1.5px;background:#2f2a2b;transition:transform .25s,opacity .2s}' +
    '.dm-open .dm-burger span:nth-child(1){transform:translateY(6.5px) rotate(45deg)}' +
    '.dm-open .dm-burger span:nth-child(2){opacity:0}' +
    '.dm-open .dm-burger span:nth-child(3){transform:translateY(-6.5px) rotate(-45deg)}' +
    '.dm-panel{position:fixed;left:0;right:0;bottom:0;z-index:60;background:#f5f5f3;overflow-y:auto;-webkit-overflow-scrolling:touch;border-top:1px solid #d9d4d6;display:none;padding:8px 0 40px}' +
    '.dm-open .dm-panel{display:block}' +
    '.dm-panel ul{list-style:none;margin:0 auto;padding:0 22px;max-width:560px}' +
    '.dm-panel li a{display:block;padding:14px 0;border-bottom:1px solid #e6e1e3;text-decoration:none;color:#2f2a2b;font-family:Jost,sans-serif;font-size:14px;letter-spacing:.16em;text-transform:uppercase}' +
    '.dm-panel li.dm-h a{font-family:"Bodoni Moda",Georgia,serif;letter-spacing:.06em;font-size:17px}' +
    '.dm-panel li.dm-s a{padding:11px 0 11px 18px;font-size:12.5px;letter-spacing:.12em;color:#6f6668}' +
    '.dm-panel li a:hover,.dm-panel li a:focus{color:#d9579b}' +
    '.dm-panel li.dm-wa a{color:#d9579b}' +
    'body.dm-lock{overflow:hidden}' +
    'header nav{display:flex;align-items:center;flex-wrap:nowrap}' +
    '@media(max-width:760px){header .brand small{display:none}header nav a:not(.btn):not([lang]){display:none}}' +
    '@media(max-width:480px){header nav{gap:8px}header nav .btn.small{padding:10px 12px;letter-spacing:.1em;white-space:nowrap}.dm-burger{margin-left:0}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var header = document.querySelector('header');
  if (!header) return;
  var bar = header.querySelector('nav') || header.querySelector('.wrap') || header;

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'dm-burger';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'dm-panel');
  btn.setAttribute('aria-label', en ? 'Open the menu' : 'Ouvrir le menu');
  btn.innerHTML = '<span></span><span></span><span></span>';
  bar.appendChild(btn);

  var panel = document.createElement('div');
  panel.className = 'dm-panel';
  panel.id = 'dm-panel';
  var ul = document.createElement('ul');
  items.forEach(function (it) {
    var li = document.createElement('li');
    if (it[2] === 1) li.className = 'dm-h';
    if (it[2] === 2) li.className = 'dm-s';
    if (it[3]) li.className = 'dm-wa';
    var a = document.createElement('a');
    a.textContent = it[0];
    a.href = it[1];
    if (it[3]) { a.target = '_blank'; a.rel = 'noopener'; }
    if (it[4]) { a.lang = it[4]; a.hreflang = it[4]; }
    li.appendChild(a);
    ul.appendChild(li);
  });
  panel.appendChild(ul);
  document.body.appendChild(panel);

  function place() {
    panel.style.top = Math.max(0, header.getBoundingClientRect().bottom) + 'px';
  }
  function setOpen(open) {
    document.body.classList.toggle('dm-open', open);
    document.body.classList.toggle('dm-lock', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? (en ? 'Close the menu' : 'Fermer le menu') : (en ? 'Open the menu' : 'Ouvrir le menu'));
    if (open) place();
  }
  btn.addEventListener('click', function () {
    setOpen(!document.body.classList.contains('dm-open'));
  });
  panel.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('dm-open')) { setOpen(false); btn.focus(); }
  });
  window.addEventListener('resize', function () {
    if (document.body.classList.contains('dm-open')) place();
  });
})();
