window.STONE_PWA_INSTANCE = "racine";
window.STONE_PWA_UNIVERSES = [
  {
    "key": "invest",
    "label": "Invest",
    "tagline": "De l’épargne au capital",
    "glyph": "<svg width='1.15em' height='1.15em' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.6' stroke-linejoin='round' stroke-linecap='round' style='vertical-align:-0.15em'><path d='M7.75 11.5 H16.25 L18.5 16 H5.5 Z'/><path d='M8.8 14.3 L11.3 12.9 L13.1 13.6 L15.4 12.4'/><circle cx='15.4' cy='12.4' r='0.85' fill='currentColor' stroke='none'/></svg>",
    "accent": "#c9a567",
    "url": "https://script.google.com/macros/s/AKfycbzDRyB_5J65k1xOF9M_OuCUBNoIhCyRsClauSxfoiZliD4LLjcXKJZj09Tzk5erdOBESA/exec",
    "msgPrefix": "STONE_STARTER_PWA",
    "query": {
      "ui": "next"
    },
    "enabled": true,
    "preview": {
      "shot": "/guides/capture-invest.png",
      "titre": "La Bourse, pierre après pierre.",
      "apprendre": {
        "label": "Apprendre la Bourse en vidéo",
        "url": "https://www.youtube.com/playlist?list=PLPTgJ2U4rGHY"
      },
      "lead": "Suivre tes actions BRVM et ta performance réelle.",
      "points": [
        "Ce que tu as investi, ce que ça vaut aujourd’hui",
        "La répartition de ton portefeuille, titre par titre",
        "Ta courbe comparée aux indices BRVM"
      ],
      "guide": "/guides/invest.html"
    }
  }
];

(function (w) {
  "use strict";
  var loc = w.location;
  if (!loc || !w.document || !w.document.documentElement) return;
  if (loc.pathname !== "/" && loc.pathname !== "/index.html") return;
  if (w.navigator && w.navigator.onLine === false) return;
  var GARDE = "STONE_PWA_RACINE_VERS_INVEST";
  try {
    var dernier = Number(w.sessionStorage.getItem(GARDE) || 0);
    if (dernier && Date.now() - dernier < 10000) return;
    w.sessionStorage.setItem(GARDE, String(Date.now()));
  } catch (e) {  }
  try {
    var ls = w.localStorage;
    if (ls.getItem("STONE_PWA_MIGRATION_RACINE") !== "1") {
      var cles = [];
      for (var i = 0; i < ls.length; i++) cles.push(ls.key(i));
      cles.forEach(function (cle) {
        if (!/^STONE_PWA_[A-Z_]+::racine$/.test(cle)) return;
        var cible = cle.replace(/::racine$/, "::invest");
        if (ls.getItem(cible) === null) ls.setItem(cible, ls.getItem(cle));
      });
      ls.setItem("STONE_PWA_MIGRATION_RACINE", "1");
    }
  } catch (e) {  }
  var FACES = {"cle":"STONE_DERNIERE_FACE","defaut":"invest","faces":{"invest":"/invest/","formation":"/formation/","blog":"/blog/"}};
  var cible = "/invest/" + loc.search + loc.hash;
  try {
    if (FACES && loc.search === "?source=pwa") {
      var face = w.localStorage.getItem(FACES.cle);
      if (face && face !== FACES.defaut && Object.prototype.hasOwnProperty.call(FACES.faces, face)) cible = FACES.faces[face];
    }
  } catch (e) {  }
  w.STONE_PWA_REDIRECTION = true;
  w.document.documentElement.style.visibility = "hidden";
  loc.replace(cible);
  w.setTimeout(function () { loc.assign(cible); }, 5000);
})(window);
