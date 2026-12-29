(function (w, d) {
  'use strict';
  var R = {"cle":"STONE_INSTALLER","visitesMini":2,"declencheurs":{"sceau":true,"pierres":3,"donnees":true},"delaiRefusJours":14,"refusMax":3,"sondageMs":4000,"attenteInvitationMs":3000,"signesSansInvitation":["; wv)","FBAN","FBAV","FB_IAB","Instagram","Line/","MicroMessenger","Snapchat","TikTok","musical_ly","LinkedInApp","WhatsApp","Firefox","SamsungBrowser","OPR/","EdgA/"],"bureauPx":1000,"hautBureauPx":84,"bureauDans":"header.ep-haut","textes":{"titre":"Installer Stone sur ton téléphone","android":"Stone s’ajoute à ton écran, comme une application.","titreBureau":"Installer Stone sur cet ordinateur","bureau":"Ouvre ta Bourse et ton Parcours dans leur propre fenêtre, sans passer par le navigateur.","installer":"Installer","plusTard":"Plus tard","installerStone":"Installer Stone","attends":"Un instant…","fait":"Geste suivant ›","fermer":"Fermer","etape":"Geste {n} sur {t}","cherche":"Sors de cette page (bouton rond en bas, ou glisse vers le haut) et cherche ce dessin.","installee":"C’est installé. Cherche ce dessin sur l’écran de ton téléphone.","ouvrirStone":"Ouvrir Stone","dejaLa":"Stone est déjà sur cet appareil.","introuvable":"Je ne vois pas Stone sur mon écran","exemple":"Regarde ce dessin, puis fais-le sur ton vrai téléphone.","pasIci":"Pas ici ! Fais-le sur ton vrai téléphone.","jeVois":"Je le vois sur mon écran d’accueil","sansInvitation":"Ce navigateur ne propose pas l’installation. Sur ton téléphone, ouvre stoneinvest.ci/installer.","ouvrirIci":"Ouvrir Stone ici","jeVoisPas":"Je ne le vois pas","dernier":"J’ai fini ›"},"adresse":"/installer/?go=1","paquetChrome":"com.android.chrome","attenteOuvertureMs":2000,"ouvrir":"/invest/","gestes":{"androidMenu":[{"image":"points","phrase":"Sur ton téléphone, touche les trois points, tout en haut."},{"image":"ligne","libelle":"Installer l’application","phrase":"Touche « Installer l’application ».","aussi":"ou « Ajouter à l’écran d’accueil »"},{"image":"bouton","libelle":"Installer","phrase":"Touche « Installer »."}],"androidAilleurs":[{"image":"points","phrase":"Sur ton téléphone, touche les trois points, tout en haut."},{"image":"ligne","libelle":"Ouvrir dans Chrome","phrase":"Touche « Ouvrir dans Chrome », le navigateur de Google."}],"iphone":[{"image":"partage","phrase":"Sur ton téléphone, touche le carré avec la flèche, tout en bas."},{"image":"feuille","libelle":"Sur l’écran d’accueil","phrase":"Fais monter la liste, puis touche « Sur l’écran d’accueil »."},{"image":"coin","libelle":"Ajouter","phrase":"Touche « Ajouter », en haut."}],"iphoneAilleurs":[{"image":"points","phrase":"Sur ton téléphone, touche les trois points."},{"image":"ligne","libelle":"Ouvrir dans Safari","phrase":"Touche « Ouvrir dans Safari », puis « Installer Stone »."}]},"icone":"/icons/apple-touch-icon.png"};
  if (!R) return;
  var T = R.textes;
  function lis() { try { var o = JSON.parse(w.localStorage.getItem(R.cle) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function ecris(o) { try { w.localStorage.setItem(R.cle, JSON.stringify(o)); } catch (e) {  } }
  function installee() {
    try { if (w.matchMedia && (w.matchMedia('(display-mode: standalone)').matches || w.matchMedia('(display-mode: window-controls-overlay)').matches)) return true; } catch (e) {  }
    return w.navigator.standalone === true || lis().i === 1;
  }
  var evt = null, carte = null, signaux = {};
  try { if (w.matchMedia && w.matchMedia('(display-mode: standalone)').matches || w.navigator.standalone === true) { var oi = lis(); if (oi.i !== 1) { oi.i = 1; ecris(oi); } } } catch (e) {  }
  var ua = w.navigator.userAgent, pomme = /iPad|iPhone|iPod/.test(ua) || (w.navigator.platform === 'MacIntel' && w.navigator.maxTouchPoints > 1);
  var dansAutre = (R.signesSansInvitation || []).some(function (x) { return ua.indexOf(x) !== -1; });
  var ios = pomme && !dansAutre && !/CriOS|FxiOS|EdgiOS/.test(ua), iosAutre = pomme && !ios;
  var androidTel = /Android/i.test(ua), android = androidTel && dansAutre;
  var page = false, etatPage = null, debut = Date.now();
  w.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); if (carte && !evt) ferme(); evt = e; var o = lis(); if (o.i && !(w.matchMedia && w.matchMedia('(display-mode: standalone)').matches)) { delete o.i; ecris(o); } if (etatPage) etatPage(); evalue(); });
  w.addEventListener('appinstalled', function () { var o = lis(); o.i = 1; ecris(o); ferme(); fin(T.installee); if (etatPage) etatPage(); });
  try { if (!w.sessionStorage.getItem(R.cle + '_s')) { w.sessionStorage.setItem(R.cle + '_s', '1'); var o0 = lis(); o0.v = (o0.v || 0) + 1; ecris(o0); } } catch (e) {  }
  function etatParcours() { try { var s = JSON.parse(w.localStorage.getItem('stone_parcours_v1') || '{}'); return { faits: Object.keys(s.faits || {}).length, sceau: Object.keys(s.acquis || {}).length > 0 }; } catch (e) { return { faits: 0, sceau: false }; } }
  function declenche() {
    var p = etatParcours(), D = R.declencheurs;
    return (D.sceau && p.sceau) || (D.pierres && p.faits >= D.pierres) || (D.donnees && signaux.donnees === true);
  }
  function permis() {
    var o = lis();
    if (installee() || (o.v || 0) < R.visitesMini) return false;
    if ((o.r || 0) >= R.refusMax) return false;
    if (o.t && Date.now() - o.t < R.delaiRefusJours * 86400000) return false;
    return true;
  }
  function ferme() { if (carte && carte.parentNode) carte.parentNode.removeChild(carte); carte = null; }
  function refuse() { var o = lis(); o.r = (o.r || 0) + 1; o.t = Date.now(); ecris(o); ferme(); }
  function bouton(texte, cls, f) { var b = d.createElement('button'); b.type = 'button'; b.className = 'in-bouton ' + cls; b.textContent = texte; b.addEventListener('click', f); return b; }
  function el(tag, cls, texte) { var x = d.createElement(tag); if (cls) x.className = cls; if (texte) x.textContent = texte; return x; }
  function image(g) {
    var x = function (t) { return String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;'); }, h = '';
    var ligne = function (y, w0) { return '<rect x="' + 34 + '" y="' + y + '" width="' + w0 + '" height="8" rx="4" fill="#d6d9e0"/>'; };
    var choix = function (y) { return '<rect x="30" y="' + y + '" width="180" height="44" rx="10" fill="#fff" stroke="#a8761f" stroke-width="3"/><text x="120" y="' + (y + 27) + '" text-anchor="middle" font-size="' + (String(g.libelle).length > 20 ? 12.5 : 15) + '" font-weight="700" fill="#13161d">' + x(g.libelle) + '</text>'; };
    var doigt = function (cx, cy) { return '<g transform="translate(' + cx + ' ' + cy + ')"><path d="M-6 4c0-8 12-8 12 0v22l16 4c7 2 9 6 8 13l-3 17H-4L-22 36c-4-6 3-11 8-7l8 7z" fill="#f0c9a0" stroke="#5c3d1e" stroke-width="2.5" stroke-linejoin="round"/></g>'; };
    var rond = function (cx, cy) { return '<circle cx="' + cx + '" cy="' + cy + '" r="20" fill="none" stroke="#a8761f" stroke-width="4"/>'; };
    var points = function (cx, cy) { return [-8, 0, 8].map(function (n) { return '<circle cx="' + cx + '" cy="' + (cy + n) + '" r="2.8" fill="#13161d"/>'; }).join(''); };
    var barreHaut = '<rect x="24" y="28" width="156" height="28" rx="14" fill="#eceef2"/>' + points(206, 42);
    if (g.image === 'points') h = barreHaut + ligne(90, 150) + ligne(112, 172) + ligne(134, 120) + rond(206, 42) + doigt(206, 52);
    else if (g.image === 'ligne') h = barreHaut + '<rect x="24" y="66" width="192" height="220" rx="12" fill="#f6f7f9" stroke="#d6d9e0"/>' + ligne(86, 110) + ligne(116, 140) + choix(142) + ligne(212, 96) + ligne(242, 124) + doigt(186, 184);
    else if (g.image === 'bouton') h = '<rect x="12" y="12" width="216" height="356" rx="20" fill="#000" opacity=".12"/><rect x="24" y="110" width="192" height="180" rx="16" fill="#fff" stroke="#d6d9e0"/><rect x="100" y="128" width="40" height="40" rx="10" fill="#a8761f"/>' + ligne(184, 130) + choix(224) + doigt(178, 264);
    else if (g.image === 'partage') { var p = '<g transform="translate(120 296)" fill="none" stroke="#13161d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M-7 -3h-3v15h20v-15h-3"/><path d="M0 4v-18M-6 -9l6-6 6 6"/></g>'; h = barreHaut.replace(/<circle[^>]*>/g, '') + ligne(90, 150) + ligne(112, 172) + '<rect x="14" y="270" width="212" height="52" rx="10" fill="#eceef2"/>' + p + rond(120, 295) + doigt(122, 304); }
    else if (g.image === 'feuille') h = '<rect x="14" y="120" width="212" height="248" rx="18" fill="#f6f7f9" stroke="#d6d9e0"/>' + ligne(148, 120) + ligne(178, 140) + choix(206) + ligne(276, 100) + doigt(186, 248) + '<g fill="none" stroke="#a8761f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M62 340v-48M46 308l16-18 16 18"/></g>';
    else h = '<rect x="24" y="28" width="192" height="330" rx="16" fill="#f6f7f9" stroke="#d6d9e0"/>' + ligne(48, 46) + '<rect x="142" y="36" width="68" height="34" rx="9" fill="#fff" stroke="#a8761f" stroke-width="3"/><text x="176" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#13161d">' + x(g.libelle) + '</text><rect x="100" y="110" width="40" height="40" rx="10" fill="#a8761f"/>' + ligne(176, 140) + doigt(188, 76);
    return '<svg viewBox="0 0 240 380" role="img" aria-hidden="true"><rect x="8" y="8" width="224" height="364" rx="26" fill="#fff" stroke="#8b93a3" stroke-width="3" stroke-dasharray="9 7"/>' + h + '</svg>';
  }
  var voile = null;
  function retire() { if (voile && voile.parentNode) voile.parentNode.removeChild(voile); voile = null; }
  function cadre() {
    retire(); voile = el('div', 'in-voile'); voile.setAttribute('role', 'dialog'); voile.setAttribute('aria-modal', 'true'); voile.setAttribute('data-guide', '');
    var b = el('div', 'in-guide'), x = bouton('×', 'in-fermer', retire); x.setAttribute('aria-label', T.fermer); b.appendChild(x); voile.appendChild(b); d.body.appendChild(voile); return b;
  }
  function guide(cas, n) {
    var L = R.gestes[cas], g = L[n], b = cadre(); voile.setAttribute('data-cas', cas);
    b.appendChild(el('p', 'in-pas', T.etape.replace('{n}', n + 1).replace('{t}', L.length)));
    b.appendChild(el('p', 'in-exemple', T.exemple));
    var ex = b.lastChild, i = el('div', 'in-image'); i.addEventListener('click', function () { ex.textContent = T.pasIci; ex.className = 'in-exemple in-alerte'; }); i.setAttribute('data-image', g.image); i.innerHTML = image(g); b.appendChild(i);
    b.appendChild(el('p', 'in-phrase', g.phrase)); if (g.aussi) b.appendChild(el('p', 'in-aussi', g.aussi));
    b.appendChild(bouton(n + 1 < L.length ? T.fait : T.dernier, 'in-suivant', function () { if (n + 1 < L.length) guide(cas, n + 1); else fin(T.cherche, cas); }));
  }
  function fin(texte, cas) {
    if (!voile && !page) return;
    var b = cadre(), ic = el('img', 'in-icone'); ic.src = R.icone; ic.alt = ''; b.appendChild(ic); b.appendChild(el('p', 'in-phrase', texte));
    if (!cas) return b.appendChild(bouton(T.fermer, 'in-pri', retire));
    b.appendChild(bouton(T.jeVois, 'in-pri', retire)); b.appendChild(bouton(T.jeVoisPas, 'in-suivant', function () { guide(cas, 0); }));
  }
  function versChrome() {
    var u = new URL(R.adresse, w.location.href), repli = new URL(u.href); repli.searchParams.set('sans', 'chrome');
    var cible = 'intent://' + u.host + u.pathname + u.search + '#Intent;scheme=' + u.protocol.replace(':', '') + ';package=' + R.paquetChrome + ';S.browser_fallback_url=' + encodeURIComponent(repli.href) + ';end';
    var parti = false, note = function () { if (d.hidden) parti = true; }; d.addEventListener('visibilitychange', note); w.addEventListener('pagehide', function () { parti = true; });
    setTimeout(function () { d.removeEventListener('visibilitychange', note); if (!parti && !d.hidden) guide('androidAilleurs', 0); }, R.attenteOuvertureMs);
    w.StoneInstaller.aller(cible);
  }
  function invite() {
    var e = evt; evt = null; ferme();
    try { e.prompt(); (e.userChoice || Promise.resolve({})).then(function (c) { var o = lis(); if (c.outcome === 'accepted') { o.i = 1; ecris(o); fin(T.cherche); } else { o.r = (o.r || 0) + 1; o.t = Date.now(); ecris(o); } if (etatPage) etatPage(); }); } catch (x) { fin(T.cherche); }
  }
  function sansInvitation() {
    var b = cadre(); b.appendChild(el('p', 'in-phrase', T.sansInvitation));
    b.appendChild(bouton(T.ouvrirIci, 'in-pri', function () { w.StoneInstaller.aller(R.ouvrir); })); b.appendChild(bouton(T.fermer, 'in-suivant', retire));
  }
  function agir() {
    if (evt) return invite();
    if (android) { if (new URL(w.location.href).searchParams.get('sans') === 'chrome') return guide('androidAilleurs', 0); return versChrome(); }
    if (ios) return guide('iphone', 0);
    if (iosAutre) return guide('iphoneAilleurs', 0);
    var sinon = androidTel ? function () { guide('androidMenu', 0); } : sansInvitation;
    var reste = R.attenteInvitationMs - (Date.now() - debut);
    if (reste <= 0) return sinon();
    var b = cadre(); b.appendChild(el('p', 'in-phrase', T.attends));
    setTimeout(function () { if (!voile) return; if (evt) retire(); else sinon(); }, reste);
  }
  function montre() {
    var muet = android && Date.now() - debut >= R.attenteInvitationMs;
    if (page || carte || (!evt && !ios && !iosAutre && !muet)) return;
    carte = d.createElement('section'); carte.className = 'in-carte'; carte.setAttribute('role', 'dialog'); var bureau = w.innerWidth >= R.bureauPx; if (bureau) carte.className += ' in-bureau'; carte.style.setProperty('--in-haut', R.hautBureauPx + 'px'); carte.setAttribute('aria-label', bureau ? T.titreBureau : T.titre); carte.setAttribute('data-installer', '');
    var t = el('p', 'in-titre', bureau ? T.titreBureau : T.titre); carte.appendChild(t);
    var corps = el('div', 'in-corps'); corps.appendChild(el('p', '', bureau ? T.bureau : T.android)); carte.appendChild(corps);
    var act = el('div', 'in-actions');
    act.appendChild(bouton(T.plusTard, 'in-sec', refuse));
    act.appendChild(bouton(T.installer, 'in-pri', function () { ferme(); agir(); }));
    carte.appendChild(act);
    var haut = bureau && R.bureauDans ? d.querySelector(R.bureauDans) : null, outils = haut && haut.querySelector('.ep-outils');
    if (haut && outils) { carte.className += ' in-ligne'; haut.insertBefore(carte, outils); } else d.body.appendChild(carte);
  }
  function monterPage(o) {
    page = true; ferme();
    var mot = o.mot || T.installerStone, secours = el('button', 'in-lien', T.introuvable); secours.type = 'button'; secours.hidden = true; o.bouton.parentNode.insertBefore(secours, o.bouton.nextSibling);
    var texte = o.bouton.querySelector('span') || o.bouton;
    etatPage = function () {
      var la = installee() && !evt; texte.textContent = la ? T.ouvrirStone : mot; o.note.textContent = la ? T.dejaLa : ''; o.note.hidden = !la; d.body.classList.toggle('in-deja', la); secours.hidden = !la || (w.matchMedia('(display-mode: standalone)').matches);
    };
    secours.addEventListener('click', function () { var x = lis(); delete x.i; ecris(x); etatPage(); agir(); });
    o.bouton.addEventListener('click', function () { if (installee() && !evt) return w.StoneInstaller.aller(o.ouvrir); agir(); });
    etatPage();
  }
  function evalue() { if (!carte && permis() && declenche()) montre(); }
  w.StoneInstaller = { signal: function (nom) { signaux[nom] = true; evalue(); }, evalue: evalue, agir: agir, page: monterPage, aller: function (u) { w.location.href = u; } };
  function demarre() { evalue(); if (permis()) setInterval(evalue, R.sondageMs); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', demarre); else demarre();
})(window, document);
