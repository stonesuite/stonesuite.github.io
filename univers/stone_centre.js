(function (w, d) {
  'use strict';
  if (w.StoneCentre) return;
  var C = {"taille":{"socle":false,"barrePx":26,"railPx":56,"perchePx":128,"salutPx":136,"titrePx":13},"delaiAppuiMs":120,"appuiMaxMs":3000,"bulle":{"mot":"Touche-moi quand tu ne sais pas quoi faire.","pasSurLesPages":"[data-article],.acn","cle":"stone_centre_bulle_v1","delaiMs":1400,"dureeMs":7000,"reposMs":250,"margePx":4,"ecartPx":12,"textePx":13.5,"largeurPx":214},"animation":{"panneauMs":340,"voileMs":220,"sautMs":520,"cligneMs":5200,"noteMs":2600,"sansAnimation":["portefeuille","marche"]},"maxActions":4,"glisserPx":80,"cles":{"membre":"STONE_PWA_MEMBRE","parcours":"stone_parcours_v1","situation":"stone_situation_v1"},"adresses":{"test":"/formation/test/","parcours":"/formation/","blog":"/blog/","flux":"/blog/feed.xml","progressionJs":"/univers/progression.js","progressionJson":"/formation/progression.json","operation":"/invest/?u=invest&go=ajouter"},"textes":{"stoneAria":"{mot} : que faire maintenant ?","stoneAriaPoint":"{mot} : que faire maintenant ? Quelque chose t'attend.","panneauAria":"{mot}, que faire maintenant","titrePanneau":"Aujourd'hui","fermer":"Fermer","horsLigne":"Pas de réseau : cette action a besoin d'internet.","chargement":"Un instant…","salutAria":"{mot}"},"actions":{"test":{"icone":"bloc","titre":"Faire le test","sous":"Pour trouver ton point de départ","adresse":"test"},"reprendre":{"icone":"assise","titre":"Reprendre : {titre}","sous":"Là où tu t'es arrêté","adresse":"parcours","suite":true},"direct":{"icone":"assise","titre":"Commencer directement","sous":"{titre}","adresse":"parcours","suite":true},"pierre":{"icone":"assise","titre":"{titre}","sous":"Ta prochaine pierre","adresse":"parcours","suite":true},"question":{"icone":"question","titre":"La question du jour","sous":"30 secondes","adresse":"parcours","ancre":"#fo-jour"},"article":{"icone":"blog","titre":"Le dernier article","sous":"{titre}","adresse":"blog","dernierArticle":true},"portefeuille":{"icone":"portefeuille","titre":"Mon portefeuille","sous":"Voir où il en est","adresse":"portefeuille","reseau":true},"marche":{"icone":"marche","titre":"Le marché en 1 minute","sous":"À la dernière séance","adresse":"marche","reseau":true},"operation":{"icone":"plus","titre":"Ajouter une opération","sous":"Achat, vente, dividende, versement","adresse":"operation","seulement":["portefeuille","ecriture"],"reseau":true},"relire":{"icone":"assise","titre":"Relire une leçon","sous":"Seulement si tu en as envie","adresse":"parcours"}},"etapes":{"quiz":{"titre":"Passer le sceau {niveau}","sous":"Ta prochaine étape"},"fin":{"titre":"Relire une leçon","sous":"Tu as tout posé, bravo"},"sansDonnees":{"titre":"Ta prochaine leçon","sous":"Ta prochaine pierre"}},"situations":{"nouveau":{"mot":"Nouveau","phrase":"On commence par où ?","actions":["test","direct"],"point":false},"reprise":{"mot":"Élève","phrase":"On reprend là où tu t'es arrêté ?","actions":["reprendre","test"],"point":true},"eleve":{"mot":"Élève","phrase":"Ta prochaine pierre t'attend.","actions":["pierre","question","article"],"point":true},"membre":{"mot":"Membre","phrase":"Ta prochaine pierre t'attend.","actions":["pierre","portefeuille","marche","operation"],"point":true},"fini":{"mot":"Pierre posée","phrase":"Ta pierre du jour est posée. Bravo. La suite peut attendre demain.","actions":["pierre","portefeuille","relire"],"actionsVisiteur":["pierre","article","relire"],"point":false,"calme":true}},"point":{"questionDuJour":true,"sceauAPasser":true,"pierreAConsolider":true},"barre":{"portefeuille":"/invest/?u=invest&go=portfolio","marche":"/invest/?u=invest&go=market"},"bureauPx":1000};
  var ICONES = {"bloc":"\u003csvg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M4 8l8-5 8 5v9l-8 5-8-5z\"/>\u003cpath d=\"M4 8l8 5 8-5M12 13v9\"/>\u003c/svg>","assise":"\u003csvg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\">\u003crect x=\"2\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/>\u003crect x=\"9\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/>\u003crect x=\"16\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/>\u003crect x=\"5.5\" y=\"10\" width=\"6\" height=\"5\" rx=\"1\"/>\u003crect x=\"12.5\" y=\"10\" width=\"6\" height=\"5\" rx=\"1\"/>\u003crect x=\"9\" y=\"4\" width=\"6\" height=\"5\" rx=\"1\"/>\u003c/svg>","question":"\u003csvg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\">\u003ccircle cx=\"12\" cy=\"12\" r=\"9\"/>\u003cpath d=\"M9.4 9.6a2.7 2.7 0 1 1 3.9 2.4c-.9.5-1.3 1-1.3 2M12 17h.01\"/>\u003c/svg>","blog":"\u003csvg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z\"/>\u003cpath d=\"M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3M9 8h6\"/>\u003c/svg>","portefeuille":"\u003csvg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M4 7h15a1 1 0 0 1 1 1v11H5a1 1 0 0 1-1-1z\"/>\u003cpath d=\"M4 7V6a1 1 0 0 1 1-1h11\"/>\u003ccircle cx=\"16\" cy=\"13.5\" r=\"1\"/>\u003c/svg>","marche":"\u003csvg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M5 20V11M12 20V5M19 20v-7\"/>\u003c/svg>","plus":"\u003csvg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\">\u003ccircle cx=\"12\" cy=\"12\" r=\"9\"/>\u003cpath d=\"M12 8v8M8 12h8\"/>\u003c/svg>","suite":"\u003csvg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M9 5l7 7-7 7\"/>\u003c/svg>"};
  var VISAGE = "\u003csvg viewBox=\"36 52 134 144\" aria-hidden=\"true\" focusable=\"false\">\u003cpath d=\"M44 82Q42 62 64 60L136 57Q160 57 160 80L164 166Q164 190 140 190L64 192Q42 192 42 168Z\" fill=\"#c9a567\"/>\u003cpath d=\"M44 82Q42 62 64 60L136 57Q160 57 160 80L161 98Q102 110 43 100Z\" fill=\"#fff\" opacity=\".24\"/>\u003cpath d=\"M146 60Q160 62 160 80L164 166Q164 190 140 190L128 191Q150 178 148 150Z\" fill=\"#000\" opacity=\".12\"/>\u003cpath d=\"M56 152l12-5M62 166l16-6M138 132l9-3M52 134l7-2\" stroke-width=\"2.8\" stroke-linecap=\"round\" opacity=\".6\" stroke=\"#a8843f\"/>\u003cpath d=\"M44 100Q102 112 161 98\" stroke-width=\"2\" fill=\"none\" opacity=\".45\" stroke=\"#a8843f\"/>\u003cg class=\"st-yeux\">\u003cellipse cx=\"82\" cy=\"124\" rx=\"7\" ry=\"9\" fill=\"#1a1008\"/>\u003cellipse cx=\"118\" cy=\"124\" rx=\"7\" ry=\"9\" fill=\"#1a1008\"/>\u003ccircle cx=\"84.5\" cy=\"120.5\" r=\"2.6\" fill=\"#fff\"/>\u003ccircle cx=\"120.5\" cy=\"120.5\" r=\"2.6\" fill=\"#fff\"/>\u003c/g>\u003cpath d=\"M70 106Q82 100 94 105M106 105Q118 100 130 106\" stroke=\"#1a1008\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/>\u003ccircle cx=\"66\" cy=\"146\" r=\"7\" opacity=\".4\" fill=\"#a8843f\"/>\u003ccircle cx=\"134\" cy=\"146\" r=\"7\" opacity=\".4\" fill=\"#a8843f\"/>\u003cpath d=\"M89 145Q100 158 111 145\" stroke=\"#1a1008\" stroke-width=\"3.8\" fill=\"none\" stroke-linecap=\"round\"/>\u003c/svg>", SALUE = "\u003csvg class=\"st-anime\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 46 244 190\" width=\"244\" height=\"190\">\u003cstyle>\n.st-bras,.st-yeux,.st-ondes{transform-box:view-box}\n.st-bras{transform-origin:160px 132px}\n.st-yeux{transform-origin:100px 124px}\n.st-anime .st-bras{animation:st-salue var(--st-duree,2.4s) ease-in-out var(--st-retard,0s) infinite}\n.st-anime .st-ondes{animation:st-ondes var(--st-duree,2.4s) ease-in-out var(--st-retard,0s) infinite}\n.st-anime .st-yeux{animation:st-cligne var(--st-clignement,4.8s) ease-in-out var(--st-retard,0s) infinite}\n@keyframes st-salue{0%,62%,100%{transform:rotate(0)}8%{transform:rotate(calc(var(--st-angle,16deg)*-1))}20%{transform:rotate(var(--st-angle,16deg))}32%{transform:rotate(calc(var(--st-angle,16deg)*-1))}44%{transform:rotate(var(--st-angle,16deg))}54%{transform:rotate(calc(var(--st-angle,16deg)*-.5))}}\n@keyframes st-ondes{0%,62%,100%{opacity:.35}10%,50%{opacity:1}}\n@keyframes st-cligne{0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.08)}}\n@media (prefers-reduced-motion:reduce){.st-anime .st-bras,.st-anime .st-ondes,.st-anime .st-yeux{animation:none}}\n\u003c/style>\u003cg class=\"st-corps\">\u003cpath d=\"M84 188V208M120 188V208\" stroke-width=\"11\" stroke-linecap=\"round\" stroke=\"#a8843f\"/>\u003cellipse cx=\"76\" cy=\"217\" rx=\"16\" ry=\"8\" fill=\"#a8843f\"/>\u003cellipse cx=\"128\" cy=\"217\" rx=\"16\" ry=\"8\" fill=\"#a8843f\"/>\u003cpath d=\"M44 82Q42 62 64 60L136 57Q160 57 160 80L164 166Q164 190 140 190L64 192Q42 192 42 168Z\" fill=\"#c9a567\"/>\u003cpath d=\"M44 82Q42 62 64 60L136 57Q160 57 160 80L161 98Q102 110 43 100Z\" fill=\"#fff\" opacity=\".24\"/>\u003cpath d=\"M146 60Q160 62 160 80L164 166Q164 190 140 190L128 191Q150 178 148 150Z\" fill=\"#000\" opacity=\".12\"/>\u003cpath d=\"M56 152l12-5M62 166l16-6M138 132l9-3M52 134l7-2\" stroke-width=\"2.8\" stroke-linecap=\"round\" opacity=\".6\" stroke=\"#a8843f\"/>\u003cpath d=\"M44 100Q102 112 161 98\" stroke-width=\"2\" fill=\"none\" opacity=\".45\" stroke=\"#a8843f\"/>\u003cg class=\"st-yeux\">\u003cellipse cx=\"82\" cy=\"124\" rx=\"7\" ry=\"9\" fill=\"#1a1008\"/>\u003cellipse cx=\"118\" cy=\"124\" rx=\"7\" ry=\"9\" fill=\"#1a1008\"/>\u003ccircle cx=\"84.5\" cy=\"120.5\" r=\"2.6\" fill=\"#fff\"/>\u003ccircle cx=\"120.5\" cy=\"120.5\" r=\"2.6\" fill=\"#fff\"/>\u003c/g>\u003cpath d=\"M70 106Q82 100 94 105M106 105Q118 100 130 106\" stroke=\"#1a1008\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/>\u003ccircle cx=\"66\" cy=\"146\" r=\"7\" opacity=\".4\" fill=\"#a8843f\"/>\u003ccircle cx=\"134\" cy=\"146\" r=\"7\" opacity=\".4\" fill=\"#a8843f\"/>\u003cpath d=\"M89 145Q100 158 111 145\" stroke=\"#1a1008\" stroke-width=\"3.8\" fill=\"none\" stroke-linecap=\"round\"/>\u003c/g>\u003cg class=\"st-bras-gauche\">\u003cpath d=\"M44 132Q14 146 12 176\" fill=\"none\" stroke-width=\"11\" stroke-linecap=\"round\" stroke=\"#a8843f\"/>\u003ccircle cx=\"12\" cy=\"178\" r=\"10\" fill=\"#a8843f\"/>\u003c/g>\u003cg class=\"st-bras\">\u003cpath d=\"M160 132Q198 128 196 88\" fill=\"none\" stroke-width=\"11\" stroke-linecap=\"round\" stroke=\"#a8843f\"/>\u003ccircle cx=\"196\" cy=\"80\" r=\"10\" fill=\"#a8843f\"/>\u003cg class=\"st-ondes\">\u003cpath d=\"M212 66Q221 80 214 95M220 59Q234 80 222 101\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\" stroke=\"#c9a567\"/>\u003c/g>\u003c/g>\u003c/svg>";
  var script = d.currentScript, base = script && script.src ? new URL('../', script.src).href : new URL('/', w.location.href).href;
  var html = d.documentElement;
  function adr(p) { return new URL(String(p).replace(/^\//, ''), base).href; }
  function ls(k) { try { return w.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { w.localStorage.setItem(k, v); } catch (e) {  } }
  function sobre() { return !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function nb(s) { return String(s).replace(/ ([?!:;])/g, '\u00a0$1'); }
  function dire(t, v) { return nb(String(t || '').replace(/\{(\w+)\}/g, function (m, k) { return k in v ? v[k] : m; })); }
  function el(tag, cls, txt) { var n = d.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
  function svgIcone(nom) { var s = ICONES[nom] || ''; var t = el('span', 'sc-ic'); t.setAttribute('aria-hidden', 'true'); t.innerHTML = s; return t; }

  function jour() { var x = new Date(); return x.getFullYear() + '-' + (x.getMonth() < 9 ? '0' : '') + (x.getMonth() + 1) + '-' + (x.getDate() < 10 ? '0' : '') + x.getDate(); }
  function parcours() { try { var s = JSON.parse(ls(C.cles.parcours) || '{}'); return s && typeof s === 'object' && !Array.isArray(s) ? s : {}; } catch (e) { return {}; } }
  function membre() { return ls(C.cles.membre) === '1'; }
  function sitCoque() {
    var s = {}; try { s = JSON.parse(ls(C.cles.situation) || '{}') || {}; } catch (e) { s = {}; }
    return { portefeuille: s.portefeuille === true, lecteur: s.lecteur === true };
  }
  var DONNEES = null, CALCUL = null, DERNIER = null, chargement = null;
  function nbFaits(s) { var n = 0, x, i; for (x in (s.pierres || {})) n += 1; if (!n) for (x in (s.faits || {})) for (i in s.faits[x]) if (s.faits[x][i] === true) n += 1; return n; }
  function testFait(s) { return !!(s.date || (s.profil && Array.isArray(s.profil.r))); }
  function questionFaite(s) { return !!(s.qj && s.qj.d === jour()); }
  function questionReste(s) { try { if (CALCUL && CALCUL.questionDispo) return CALCUL.questionDispo(s, jour()); } catch (e) {  } return !questionFaite(s); }
  function questionSure(s) { try { return !!(CALCUL && CALCUL.questionDispo && CALCUL.questionDispo(s, jour())); } catch (e) { return false; } }
  function pierreDuJour(s) { var j = jour(); for (var k in (s.pierres || {})) if (String(s.pierres[k]).slice(0, 10) === j) return true; return false; }
  function aConsolider(s) { var j = jour(); for (var k in (s.rev || {})) if (s.rev[k] && s.rev[k][0] <= j) return true; return false; }
  function resume(s) { try { return CALCUL ? CALCUL.resume(s, jour()) : null; } catch (e) { return null; } }

  function situation() {
    var s = parcours(), m = membre();
    if ((m || nbFaits(s) > 0) && pierreDuJour(s) && !questionReste(s)) return 'fini';
    if (m) return 'membre';
    if (nbFaits(s) > 0 || testFait(s)) return 'eleve';
    if (s.dernier || s.entree || Object.keys(s.rev || {}).length) return 'reprise';
    return 'nouveau';
  }
  function point() {
    var id = situation(), S = C.situations[id]; if (!S || !S.point) return false;
    var s = parcours(), P = C.point;
    if (P.questionDuJour && questionReste(s) && (!CALCUL || questionSure(s))) return true;
    var r = resume(s);
    if (P.sceauAPasser && r && r.suite && r.suite.type === 'quiz') return true;
    if (P.pierreAConsolider && aConsolider(s)) return true;
    return false;
  }

  function adresseDe(a, suite) {
    var k = a.adresse;
    if (a.suite && suite && suite.chemin) return adr(C.adresses.parcours + suite.chemin);
    if (a.dernierArticle && DERNIER) return DERNIER.href;
    if (k === 'portefeuille' || k === 'marche') return adr(C.barre[k]);
    return adr(C.adresses[k] || k) + (a.ancre || '');
  }
  function actions() {
    var id = situation(), S = C.situations[id], liste = (id === 'fini' && !membre() && S.actionsVisiteur) ? S.actionsVisiteur : S.actions, s = parcours(), r = resume(s), suite = r && r.suite, sc = sitCoque(), out = [];
    liste.forEach(function (k) {
      var a = C.actions[k]; if (!a) return;
      var so = a.seulement || [];
      if (k === 'question' && !questionSure(s)) return;
      if (so.indexOf('portefeuille') !== -1 && !sc.portefeuille) return;
      if (so.indexOf('ecriture') !== -1 && sc.lecteur) return;
      var v = { titre: '', niveau: '' }, titre = a.titre, sous = a.sous;
      if (a.suite || /\{titre\}/.test(a.titre + a.sous)) {
        var E = C.etapes;
        if (suite && suite.type === 'lecon') { v.titre = suite.titre; }
        else if (suite && suite.type === 'quiz') { var nm = ''; (r.niveaux || []).forEach(function (n) { if (n.id === suite.niveau) nm = n.nom; }); v.niveau = nm; titre = k === 'pierre' ? E.quiz.titre : titre; sous = k === 'pierre' ? E.quiz.sous : sous; v.titre = dire(E.quiz.titre, v); }
        else if (suite && suite.type === 'fin') { v.titre = E.fin.titre; titre = k === 'pierre' ? E.fin.titre : titre; sous = k === 'pierre' ? E.fin.sous : sous; }
        else { v.titre = E.sansDonnees.titre; titre = k === 'pierre' ? E.sansDonnees.titre : titre; sous = k === 'pierre' ? E.sansDonnees.sous : sous; }
      }
      if (a.dernierArticle) v.titre = DERNIER ? DERNIER.titre : C.adresses.blog;
      out.push({ id: k, icone: a.icone, titre: dire(titre, v), sous: dire(sous, v), href: adresseDe(a, suite), reseau: a.reseau === true });
    });
    return out.slice(0, C.maxActions);
  }

  var appui = false, enAttente = [], gardeAppui = null;
  function leve() { if (!appui) return; appui = false; clearTimeout(gardeAppui); setTimeout(function () { var l = enAttente; enAttente = []; l.forEach(function (f) { f(); }); }, C.delaiAppuiMs); }
  d.addEventListener('pointerdown', function (e) { var t = e.target; if (t && t.closest && t.closest('.sc-panneau, [data-aujourdhui-centre]')) { appui = true; clearTimeout(gardeAppui); gardeAppui = setTimeout(leve, C.appuiMaxMs); } }, true);
  d.addEventListener('pointerup', leve, true); d.addEventListener('pointercancel', leve, true);
  var touche = null, clicVu = false, tOuvre = 0;
  d.addEventListener('click', function (e) { if (e.target && e.target.closest && e.target.closest('a[data-action]')) clicVu = true; }, true);
  d.addEventListener('pointerdown', function (e) { clicVu = false; var a = e.target && e.target.closest && e.target.closest('.sc-panneau a[data-action]'); touche = a && Date.now() - tOuvre < C.animation.panneauMs + C.delaiAppuiMs ? a : null; }, true);
  d.addEventListener('pointerup', function () { var a = touche; touche = null; if (!a) return; setTimeout(function () { if (!clicVu && a.isConnected && etat.ouvert) a.click(); }, 40); }, true);
  function sansCouper(f) { return function () { if (appui) enAttente.push(f); else f(); }; }
  function charger(fin) {
    if (CALCUL && DERNIER !== undefined) { if (fin) fin(); return; }
    if (chargement) { if (fin) chargement.then(fin, fin); return; }
    var j = function (u) { return w.fetch(adr(u)).then(function (r) { if (!r.ok) throw new Error(u); return r; }); };
    var jsP = new Promise(function (ok) {
      if (w.StoneProgression) return ok();
      var sc = d.createElement('script'); sc.src = adr(C.adresses.progressionJs); sc.onload = ok; sc.onerror = ok; d.head.appendChild(sc);
    });
    var donneesP = j(C.adresses.progressionJson).then(function (r) { return r.json(); }).then(function (x) { DONNEES = x; }, function () {  });
    var fluxP = j(C.adresses.flux).then(function (r) { return r.text(); }).then(function (t) {
      var x = new DOMParser().parseFromString(t, 'text/xml'), it = x.querySelector('item'), l = it && it.querySelector('link'), ti = it && it.querySelector('title');
      if (l && ti) { var u = new URL(l.textContent.trim(), base); DERNIER = { href: base + u.pathname.replace(/^\//, ''), titre: ti.textContent.trim() }; } else DERNIER = null;
    }, function () { DERNIER = null; });
    chargement = Promise.all([jsP, donneesP, fluxP]).then(function () {
      if (w.StoneProgression && DONNEES) { try { CALCUL = w.StoneProgression.creer(DONNEES); } catch (e) { CALCUL = null; } }
      if (DERNIER === undefined) DERNIER = null;
    });
    if (fin) chargement.then(fin, fin);
  }
  DERNIER = undefined;

  function ligne(a, grand) {
    var b = el('a', grand ? 'sc-grand' : 'sc-lig'); b.href = a.href; b.setAttribute('data-action', a.id);
    if (a.reseau) b.setAttribute('data-reseau', '1');
    if (grand) { b.appendChild(el('b', null, a.titre)); b.appendChild(el('span', null, a.sous)); }
    else { b.appendChild(svgIcone(a.icone)); var t = el('div'); t.appendChild(el('b', null, a.titre)); t.appendChild(el('small', null, a.sous)); b.appendChild(t); b.appendChild(svgIcone('suite')); }
    return b;
  }
  function dessineActions(cible) {
    cible.textContent = '';
    var id = situation(), S = C.situations[id], l = actions(); if (!l.length) return;
    var tete = S.calme ? null : l[0], reste = tete ? l.slice(1) : l;
    if (tete) cible.appendChild(ligne(tete, true));
    if (reste.length) { var bloc = el('div', 'sc-lignes'); reste.forEach(function (a) { bloc.appendChild(ligne(a, false)); }); cible.appendChild(bloc); }
  }
  function phrase() { return nb(C.situations[situation()].phrase); }

  function dessineAujourdhui(cible) {
    if (!cible) return;
    function trace() {
      cible.textContent = '';
      var salut = el('div', 'sc-salut'); salut.appendChild(el('h1', null, phrase()));
      var p = el('span', 'sc-salue'); p.setAttribute('aria-hidden', 'true'); p.innerHTML = SALUE; salut.appendChild(p);
      cible.appendChild(salut);
      var acts = el('div', 'sc-actions'); dessineActions(acts); cible.appendChild(acts);
    }
    trace(); charger(sansCouper(trace));
  }

  var panneau = null, voile = null, etat = { ouvert: false, ecran: '' };
  var ARRIERE = ['header', 'main', '.ep-haut', '.ep-pied', '.ep-barre > :not([data-stone-centre])', '.shell-bar', '.stage', '[data-fond-stone]'];
  function arriere() {
    var out = [];
    Array.prototype.forEach.call(d.body.children, function (n) { if (n === panneau || n === voile || n.hasAttribute('data-stone-note') || n.hasAttribute('data-stone-bulle')) return; out.push(n); });
    return out;
  }
  function monte() {
    if (panneau) return;
    voile = el('button', 'sc-voile'); voile.type = 'button'; voile.tabIndex = -1; voile.setAttribute('aria-label', C.textes.fermer); voile.hidden = true;
    panneau = el('section', 'sc-panneau'); panneau.setAttribute('role', 'dialog'); panneau.setAttribute('aria-modal', 'true'); panneau.hidden = true;
    var perche = el('div', 'sc-perche'); perche.setAttribute('aria-hidden', 'true'); perche.innerHTML = SALUE;
    var int = el('div', 'sc-int'); int.appendChild(el('div', 'sc-prise'));
    var ti = el('small', 'sc-titre', C.textes.titrePanneau); ti.id = 'sc-titre'; int.appendChild(ti);
    var h = el('h2', null, ''); h.id = 'sc-phrase'; h.tabIndex = -1; int.appendChild(h);
    var acts = el('div', 'sc-actions'); int.appendChild(acts);
    panneau.appendChild(perche); panneau.appendChild(int); panneau.setAttribute('aria-labelledby', 'sc-titre sc-phrase');
    d.body.appendChild(voile); d.body.appendChild(panneau);
    voile.addEventListener('click', fermer);
    panneau.addEventListener('click', function (ev) { var a = ev.target.closest && ev.target.closest('a[data-action]'); if (!a) return; if (a.getAttribute('data-reseau') === '1' && w.navigator.onLine === false) { ev.preventDefault(); note(C.textes.horsLigne); return; } if (etat.poussee && !ev.defaultPrevented && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey && ev.button === 0 && a.href) { ev.preventDefault(); var vers = a.href; retirerEntree(function () { if (typeof w.STONE_EP_ALLER === 'function') w.STONE_EP_ALLER(vers); else w.location.assign(vers); }); fermer(true); return; } fermer(true); });
    glisser(); piege();
  }
  function remplit() { panneau.querySelector('#sc-phrase').textContent = phrase(); dessineActions(panneau.querySelector('.sc-actions')); }
  function ouvrir() {
    tOuvre = Date.now(); monte(); cacheBulle(true); remplit(); charger(sansCouper(function () { if (etat.ouvert) remplit(); }));
    etat.ouvert = true; etat.retour = d.activeElement; voile.hidden = false; panneau.hidden = false;
    arriere().forEach(function (n) { n.setAttribute('inert', ''); n.setAttribute('data-sc-inert', '1'); });
    Array.prototype.forEach.call(d.querySelectorAll('[data-stone-centre]'), function (x) { x.setAttribute('aria-expanded', 'true'); });
    try { w.history.pushState({ stoneCentre: 1 }, '', w.location.href); etat.poussee = true; } catch (e) { etat.poussee = false; }
    void panneau.offsetWidth; html.classList.add('sc-ouvert');
    var h = panneau.querySelector('#sc-phrase'); h.focus({ preventScroll: true });
    pilote('panneau');
  }
  var attendPop = null;
  function retirerEntree(suite) {
    if (!etat.poussee) { if (suite) suite(); return; }
    etat.poussee = false; var fait = false, f = function () { if (fait) return; fait = true; attendPop = null; if (suite) suite(); };
    attendPop = f; try { w.history.back(); } catch (e) { f(); } setTimeout(f, 400);
  }
  w.addEventListener('popstate', function () {
    if (attendPop) { var f = attendPop; attendPop = null; f(); return; }
    if (etat.ouvert && etat.poussee) { etat.poussee = false; fermer(true); }
  });
  function fermer(rendreFocus) {
    if (!etat.ouvert) return;
    if (etat.poussee) retirerEntree();
    etat.ouvert = false; html.classList.remove('sc-ouvert'); panneau.style.transform = '';
    Array.prototype.forEach.call(d.querySelectorAll('[data-sc-inert]'), function (n) { n.removeAttribute('inert'); n.removeAttribute('data-sc-inert'); });
    var bt = etat.decl || d.querySelector('[data-stone-centre]'); Array.prototype.forEach.call(d.querySelectorAll('[data-stone-centre]'), function (x) { x.setAttribute('aria-expanded', 'false'); });
    var fin = function () { if (!etat.ouvert) { panneau.hidden = true; voile.hidden = true; } };
    if (sobre() || !C.animation.panneauMs) fin(); else setTimeout(fin, C.animation.panneauMs);
    if (rendreFocus !== true && bt) bt.focus({ preventScroll: true });
  }
  function pilote() {  try { w.dispatchEvent(new CustomEvent('stone-centre', { detail: { ouvert: etat.ouvert } })); } catch (e) {  } }

  function piege() {
    d.addEventListener('keydown', function (ev) {
      if (!etat.ouvert) return;
      if (ev.key === 'Escape') { ev.preventDefault(); fermer(); return; }
      if (ev.key !== 'Tab') return;
      var f = Array.prototype.filter.call(panneau.querySelectorAll('a[href], button, [tabindex="0"]'), function (n) { return !n.disabled && n.offsetParent !== null; });
      if (!f.length) return;
      var premier = f[0], dernier = f[f.length - 1];
      if (ev.shiftKey && (d.activeElement === premier || d.activeElement === panneau.querySelector('#sc-phrase'))) { ev.preventDefault(); dernier.focus(); }
      else if (!ev.shiftKey && d.activeElement === dernier) { ev.preventDefault(); premier.focus(); }
    });
  }
  function glisser() {
    var y0 = null, dy = 0;
    panneau.addEventListener('pointerdown', function (e) { if (w.innerWidth < C.bureauPx) { y0 = e.clientY; dy = 0; } });
    w.addEventListener('pointermove', function (e) { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); if (dy > 6) { panneau.style.transition = 'none'; panneau.style.transform = 'translateY(' + dy + 'px)'; } });
    function fin() { if (y0 === null) return; y0 = null; panneau.style.transition = ''; if (dy > C.glisserPx) fermer(); else panneau.style.transform = ''; }
    w.addEventListener('pointerup', fin); w.addEventListener('pointercancel', fin);
  }

  var nT = 0, noteEl = null;
  function note(t) {
    if (!noteEl) { noteEl = el('div', 'sc-note'); noteEl.setAttribute('role', 'status'); noteEl.setAttribute('data-stone-note', '1'); d.body.appendChild(noteEl); }
    noteEl.textContent = t; noteEl.classList.add('vu'); clearTimeout(nT); nT = setTimeout(function () { noteEl.classList.remove('vu'); }, C.animation.noteMs);
  }
  var bulleEl = null, bT = 0;
  var finBulle = null;
  function cacheBulle(marque) { if (finBulle) finBulle(); if (bulleEl) { bulleEl.hidden = true; } clearTimeout(bT); if (marque) lsSet(C.bulle.cle, '1'); }
  var CONTENU = 'a[href],button,input,select,textarea,summary,img,svg,video,iframe,canvas';
  function gene(bt) {
    var q = bulleEl.getBoundingClientRect(), m = C.bulle.margePx, r = { left: q.left - m, right: q.right + m, top: q.top - m, bottom: q.bottom + m + 6 };
    function touche(x) { return x.width > 0 && x.height > 0 && !(x.right <= r.left || x.left >= r.right || x.bottom <= r.top || x.top >= r.bottom); }
    function ignore(n) { return n === bulleEl || (bt && (n === bt || bt.contains(n))) || !!n.closest('.ep-barre,.sc-bulle,.sc-panneau,.sc-voile,[data-stone-note]') || (n.checkVisibility ? !n.checkVisibility({ visibilityProperty: true, opacityProperty: true }) : !n.getClientRects().length); }
    var l = d.querySelectorAll(CONTENU), i, n;
    for (i = 0; i < l.length; i++) if (touche(l[i].getBoundingClientRect()) && !ignore(l[i])) return true;
    var marche = d.createTreeWalker(d.body, 4), zone = d.createRange();
    while ((n = marche.nextNode())) {
      var p = n.parentElement; if (!p || !/\S/.test(n.nodeValue) || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName)) continue;
      zone.selectNodeContents(n);
      var lignes = zone.getClientRects(), k;
      for (k = 0; k < lignes.length; k++) if (touche(lignes[k]) && !ignore(p)) return true;
    }
    return false;
  }
  function bulle() {
    if (ls(C.bulle.cle) === '1' || situation() !== 'nouveau' || (C.bulle.pasSurLesPages && d.querySelector(C.bulle.pasSurLesPages))) return;
    var vue = false, repos = 0, ronde = 0, EVTS = ['scroll', 'resize', 'click', 'toggle'];
    function essayer() {
      if (!vue && (ls(C.bulle.cle) === '1' || nbFaits(parcours()) > 0)) { finBulle(); if (bulleEl) bulleEl.hidden = true; return; }
      var bt = d.querySelector('.ep-barre [data-stone-centre]') || d.querySelector('[data-stone-centre]'); if (!bt || etat.ouvert) return;
      if (!bulleEl) { bulleEl = el('button', 'sc-bulle', C.bulle.mot); bulleEl.type = 'button'; bulleEl.setAttribute('data-stone-bulle', '1'); bulleEl.addEventListener('click', function () { cacheBulle(true); }); }
      bulleEl.hidden = false; if (!bulleEl.parentNode) d.body.appendChild(bulleEl);
      if (gene(bt)) { bulleEl.hidden = true; return; }
      if (vue) return;
      vue = true; lsSet(C.bulle.cle, '1');
      ronde = setInterval(essayer, C.bulle.reposMs); bT = setTimeout(function () { cacheBulle(true); }, C.bulle.dureeMs);
    }
    function plusTard() { if (bulleEl && !bulleEl.hidden && gene(d.querySelector('.ep-barre [data-stone-centre]'))) bulleEl.hidden = true; clearTimeout(repos); repos = setTimeout(essayer, C.bulle.reposMs); }
    finBulle = function () { finBulle = null; clearTimeout(repos); clearInterval(ronde); EVTS.forEach(function (x) { w.removeEventListener(x, plusTard, true); }); };
    bT = setTimeout(function () { EVTS.forEach(function (x) { w.addEventListener(x, plusTard, true); }); essayer(); }, C.bulle.delaiMs);
  }

  function majPierre() {
    Array.prototype.forEach.call(d.querySelectorAll('[data-stone-centre]'), function (b) {
      var p = point(), mot = b.getAttribute('data-mot') || '';
      b.setAttribute('aria-label', dire(p ? C.textes.stoneAriaPoint : C.textes.stoneAria, { mot: mot }));
      var pt = b.querySelector('.sc-point'); if (pt) pt.hidden = !p;
    });
  }
  function surStone(ev) {
    var b = ev.target.closest && ev.target.closest('[data-stone-centre]'); if (!b) return;
    ev.preventDefault(); etat.decl = b;
    if (etat.ouvert) { fermer(); return; }
    if (d.querySelector('[data-aujourdhui-centre]') && d.querySelector('main.ac[data-vue="aujourdhui"], main[data-aujourdhui-centre-visible]')) {
      b.classList.remove('hop'); void b.offsetWidth; if (!sobre()) b.classList.add('hop'); return;
    }
    ouvrir();
  }
  d.addEventListener('click', surStone);
  var ALLER = { portefeuille: 'portfolio', marche: 'market', operation: 'operation' };
  d.addEventListener('click', function (ev) {
    if (typeof w.StoneCentre.aller !== 'function') return;
    var a = ev.target.closest && ev.target.closest('.ep-barre a[data-porte], a[data-action]'); if (!a) return;
    var k = a.getAttribute('data-action') || a.getAttribute('data-porte'); if (!ALLER[k]) return;
    if (w.StoneCentre.aller(ALLER[k]) === true) { ev.preventDefault(); ev.stopPropagation(); fermer(true); }
  }, true);
  function fixer(id) { html.classList.toggle('sc-fixe', (C.animation.sansAnimation || []).indexOf(id) >= 0); }
  function setEcran(id) {
    etat.ecran = id; fixer(id);
    Array.prototype.forEach.call(d.querySelectorAll('.ep-barre [data-porte]'), function (a) { if (a.getAttribute('data-porte') === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }
  function setVoile(ouvert) { html.classList.toggle('sc-voile-moteur', !!ouvert); Array.prototype.forEach.call(d.querySelectorAll('.ep-barre'), function (b) { if (ouvert) b.setAttribute('inert', ''); else b.removeAttribute('inert'); }); }
  function setSituation(s) { lsSet(C.cles.situation, JSON.stringify({ portefeuille: !!(s && s.portefeuille), lecteur: !!(s && s.lecteur) })); selonSituation(); }

  function selonSituation() { var sc = sitCoque(); Array.prototype.forEach.call(d.querySelectorAll('[data-sc-seulement="portefeuille"]'), function (n) { n.hidden = !sc.portefeuille; }); }
  function demarre() {
    if (html.getAttribute('data-barre-coque')) fixer(etat.ecran || (C.animation.sansAnimation || [])[0]);
    selonSituation(); majPierre(); bulle();
    Array.prototype.forEach.call(d.querySelectorAll('[data-aujourdhui-centre]'), dessineAujourdhui);
    var oisif = w.requestIdleCallback || function (f) { return setTimeout(f, 1500); }; oisif(function () { charger(function () { majPierre(); }); });
    w.addEventListener('storage', majPierre); w.addEventListener('pageshow', majPierre);
  }
  w.StoneCentre = { situation: situation, actions: actions, point: point, ouvrir: ouvrir, fermer: fermer, dessineAujourdhui: dessineAujourdhui, setEcran: setEcran, setVoile: setVoile, setSituation: setSituation, majPierre: majPierre, charger: charger };
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', demarre); else demarre();
})(window, document);
