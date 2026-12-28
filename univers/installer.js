(function (w, d) {
  'use strict';
  var R = {"cle":"STONE_INSTALLER","visitesMini":2,"declencheurs":{"sceau":true,"pierres":3,"donnees":true},"delaiRefusJours":14,"refusMax":3,"sondageMs":4000,"attenteInvitationMs":3000,"signesSansInvitation":["; wv)","FBAN","FBAV","FB_IAB","Instagram","Firefox","SamsungBrowser","OPR/","EdgA/"],"bureauPx":1000,"hautBureauPx":84,"bureauDans":"header.ep-haut","textes":{"titre":"Installer Stone sur ton téléphone","android":"Ouvre ta Bourse et ton Parcours comme une application, en un geste.","titreBureau":"Installer Stone sur cet ordinateur","bureau":"Ouvre ta Bourse et ton Parcours dans leur propre fenêtre, sans passer par le navigateur.","installer":"Installer","plusTard":"Plus tard","gestesTitre":"Sur Android, en trois gestes","gestes":["Ouvre cette page dans Chrome.","Touche les trois points, en haut.","Choisis « Installer l’application » ou « Ajouter à l’écran d’accueil »."],"iphoneSafari":"Ouvre cette page dans Safari.","dejaInstallee":"Déjà installée ? Cherche l’icône Stone sur ton écran d’accueil.","iphone1":"Touche Partager, en bas de l'écran.","iphone2":"Puis choisis « Sur l'écran d'accueil ».","compris":"Compris"}};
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
  var ios = /iPad|iPhone|iPod/.test(w.navigator.userAgent) && !/CriOS|FxiOS|EdgiOS/.test(w.navigator.userAgent);
  var android = /Android/i.test(w.navigator.userAgent) && (R.signesSansInvitation || []).some(function (x) { return w.navigator.userAgent.indexOf(x) !== -1; }), iosAutre = /iPad|iPhone|iPod/.test(w.navigator.userAgent) && !ios, debut = Date.now();
  w.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); if (carte && !evt) ferme(); evt = e; evalue(); });
  w.addEventListener('appinstalled', function () { var o = lis(); o.i = 1; ecris(o); ferme(); });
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
  function montre() {
    var muet = android && Date.now() - debut >= R.attenteInvitationMs;
    if (carte || (!evt && !ios && !iosAutre && !muet)) return;
    carte = d.createElement('section'); carte.className = 'in-carte'; carte.setAttribute('role', 'dialog'); var bureau = w.innerWidth >= R.bureauPx; if (bureau) carte.className += ' in-bureau'; carte.style.setProperty('--in-haut', R.hautBureauPx + 'px'); carte.setAttribute('aria-label', bureau ? T.titreBureau : T.titre); carte.setAttribute('data-installer', '');
    var t = d.createElement('p'); t.className = 'in-titre'; t.textContent = bureau ? T.titreBureau : T.titre; carte.appendChild(t);
    var corps = d.createElement('div'); corps.className = 'in-corps';
    if (evt) { var a = d.createElement('p'); a.textContent = bureau ? T.bureau : T.android; corps.appendChild(a); }
    else { (ios ? [T.iphone1, T.iphone2] : iosAutre ? [T.iphoneSafari, T.iphone1, T.iphone2] : [T.gestesTitre].concat(T.gestes)).forEach(function (l) { var p = d.createElement('p'); p.textContent = l; corps.appendChild(p); }); }
    carte.appendChild(corps);
    var act = d.createElement('div'); act.className = 'in-actions';
    if (evt) {
      act.appendChild(bouton(T.plusTard, 'in-sec', refuse));
      act.appendChild(bouton(T.installer, 'in-pri', function () {
        var e = evt; evt = null; ferme();
        try { e.prompt(); (e.userChoice || Promise.resolve({})).then(function (c) { var o = lis(); if (c.outcome === 'accepted') o.i = 1; else { o.r = (o.r || 0) + 1; o.t = Date.now(); } ecris(o); }); } catch (x) {  }
      }));
    } else { act.appendChild(bouton(T.compris, 'in-pri', refuse)); }
    carte.appendChild(act);
    var haut = bureau && R.bureauDans ? d.querySelector(R.bureauDans) : null, outils = haut && haut.querySelector('.ep-outils');
    if (haut && outils) { carte.className += ' in-ligne'; haut.insertBefore(carte, outils); } else d.body.appendChild(carte);
  }
  function evalue() { if (!carte && permis() && declenche()) montre(); }
  w.StoneInstaller = { signal: function (nom) { signaux[nom] = true; evalue(); }, evalue: evalue };
  function demarre() { evalue(); if (permis()) setInterval(evalue, R.sondageMs); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', demarre); else demarre();
})(window, document);
