// Kikis Pärchenspiel auf Deutsch, Englisch und Griechisch.
// Neue Texte: deutscher Text links, dann [Englisch, Griechisch].
(function () {
  'use strict';
  var FACH = document.currentScript.getAttribute('data-fach') || 'kikiSprache';
  var SPRACHEN = [['de', 'DE', 'Deutsch'], ['en', 'EN', 'English'], ['el', 'ΕΛ', 'Ελληνικά']];
  var TITEL = { de: 'Sprache', en: 'Language', el: 'Γλώσσα' };
  var ATTRIBUTE = ['aria-label', 'title', 'placeholder', 'alt'];
  var sprache = null;
  try { sprache = new URLSearchParams(location.search).get('sprache') || localStorage.getItem(FACH); } catch (e) {}
  if (!TITEL[sprache]) { sprache = (navigator.language || 'de').slice(0, 2); if (!TITEL[sprache]) sprache = 'de'; }

  // Einen deutschen Text übersetzen: erst ganze Sätze, dann Sätze mit Namen und Zahlen
  function text(roh) {
    if (sprache === 'de' || !roh) return roh;
    var k = roh.trim(), n = sprache === 'en' ? 0 : 1; if (!k) return roh;
    var neu = null;
    if (Object.prototype.hasOwnProperty.call(WOERTER, k)) neu = WOERTER[k][n];
    else for (var i = 0; i < SAETZE.length; i++) { var m = SAETZE[i][0].exec(k); if (m) { neu = SAETZE[i][1 + n].replace(/\$(\d)/g, function (_, z) { return m[z] || ''; }); break; } }
    return neu === null ? roh : roh.replace(k, function () { return neu; });
  }
  window.sprachText = text;

  // Das Spiel schreibt weiter Deutsch. Jeder neue Text wird gleich übersetzt, der deutsche bleibt gemerkt.
  var original = new WeakMap(), gesetzt = new WeakMap();
  function knoten(t) {
    var p = t.parentNode; if (!p || /^(SCRIPT|STYLE)$/.test(p.nodeName) || (p.closest && p.closest('[data-sprachwahl],#kiki-rechtliches'))) return;
    if (gesetzt.get(t) !== t.data) original.set(t, t.data);
    var neu = text(original.get(t)); gesetzt.set(t, neu); if (t.data !== neu) t.data = neu;
  }
  function attribute(e) {
    if (e.closest('[data-sprachwahl],#kiki-rechtliches')) return;
    var o = original.get(e) || {}, g = gesetzt.get(e) || {};
    ATTRIBUTE.forEach(function (a) {
      if (!e.hasAttribute(a)) return; var w = e.getAttribute(a);
      if (g[a] !== w) o[a] = w; g[a] = text(o[a]); if (w !== g[a]) e.setAttribute(a, g[a]);
    });
    original.set(e, o); gesetzt.set(e, g);
  }
  function alles(w) {
    if (w.nodeType === 3) return knoten(w); if (w.nodeType !== 1) return;
    attribute(w); w.querySelectorAll('*').forEach(attribute);
    var g = document.createTreeWalker(w, 4), t; while ((t = g.nextNode())) knoten(t);
  }
  var auge = new MutationObserver(function (l) {
    l.forEach(function (m) { if (m.type === 'childList') m.addedNodes.forEach(alles); else if (m.type === 'characterData') knoten(m.target); else attribute(m.target); });
  });
  function anwenden() {
    document.documentElement.lang = sprache;
    alles(document.documentElement);
    document.querySelectorAll('[data-sprachwahl]').forEach(function (w) {
      w.setAttribute('aria-label', TITEL[sprache]);
      w.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.s === sprache)); });
    });
  }
  function waehlen(s) {
    sprache = s; try { localStorage.setItem(FACH, s); } catch (e) {}
    anwenden();
    var z = document.getElementById('kiki-rechtliches'), q = document.querySelector('script[src*="rechtliches.js"]');   // die Zeile unten in der neuen Sprache holen
    if (z && q) { z.remove(); window.kikiRechtliches = false; var n = document.createElement('script'); n.src = q.src; document.head.appendChild(n); }
  }
  function knoepfe() {
    var w = document.createElement('div'); w.setAttribute('data-sprachwahl', ''); w.setAttribute('role', 'group');
    SPRACHEN.forEach(function (s) {
      var b = document.createElement('button'); b.type = 'button'; b.dataset.s = s[0]; b.lang = s[0]; b.textContent = s[1]; b.title = s[2]; b.setAttribute('aria-label', s[2]);
      b.addEventListener('click', function () { waehlen(s[0]); }); w.appendChild(b);
    });
    return w;
  }
  function start() {
    var stil = document.createElement('style');
    stil.textContent = '[data-sprachwahl]{display:flex;gap:6px;margin:0 0 10px}'
      + '[data-sprachwahl] button{min-width:44px;min-height:44px;padding:0 10px;border-radius:999px;border:2px solid #6a3fd8;background:#fff;color:#4a2aa8;font:700 15px/1 system-ui,sans-serif;cursor:pointer}'
      + '[data-sprachwahl] button[aria-pressed=true]{background:#6a3fd8;color:#fff}[data-sprachwahl] button:focus-visible{outline:3px solid #ffd84d;outline-offset:2px}' + STIL;
    document.head.appendChild(stil);
    PLAETZE.forEach(function (p) { var e = document.querySelector(p); if (e) e.insertBefore(knoepfe(), e.firstChild); });
    anwenden();
    auge.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTE });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  var PLAETZE = ['.kopf'];
  var STIL = '.gr,.gr-text,.vorne i,.feier-text span{display:none!important}@media(max-width:899px){[data-sprachwahl]{justify-content:center}}';
  var WOERTER = {
    'kiki.bros.bot – Kikis Pärchenspiel': ['kiki.bros.bot – Kiki’s Matching Pairs', 'kiki.bros.bot – Τα ζευγάρια της Kiki'],
    'Kikis Pärchenspiel mit kiki.bros.bot': ['Kiki’s Matching Pairs with kiki.bros.bot', 'Τα ζευγάρια της Κικής με το kiki.bros.bot'],
    'Finde die Paare: Kiki, Mick, Joti, Biskoti, Tante Joanna, Alfi und mehr.': ['Find the pairs: Kiki, Mick, Joti, Biskoti, Aunt Joanna, Alfi and more.', 'Βρες τα ζευγάρια: Κική, Μικ, Γιώτης, Biskoti, θεία Ιωάννα, Άλφι και άλλα.'],
    'Allein spielen': ['One player', 'Ένας παίκτης'], 'Zu zweit': ['Two players', 'Για δύο'], 'Neues Spiel': ['New game', 'Νέο παιχνίδι'],
    '♪ Musik an': ['♪ Music on', '♪ Μουσική'], '♪ Musik aus': ['♪ Music off', '♪ Χωρίς μουσική'],
    'Leicht · 6 Paare': ['Easy · 6 pairs', 'Εύκολο · 6 ζευγάρια'], 'Mittel · 10 Paare': ['Medium · 10 pairs', 'Μέτριο · 10 ζευγάρια'], 'Schwer · 24 Paare': ['Hard · 24 pairs', 'Δύσκολο · 24 ζευγάρια'],
    'Züge': ['Moves', 'Κινήσεις'], 'Zeit': ['Time', 'Χρόνος'], 'Paare': ['Pairs', 'Ζευγάρια'], 'Rekord': ['Best', 'Ρεκόρ'], 'Pärchen': ['Pairs', 'Ζευγάρια'],
    'Schwierigkeitsgrad': ['Difficulty', 'Δυσκολία'], 'Verdeckte Karte': ['Hidden card', 'Κρυμμένη κάρτα'],
    'Kiki': ['Kiki', 'Κική'], 'Mick': ['Mick', 'Μικ'], 'Joti': ['Joti', 'Γιώτης'], 'Tante Joanna': ['Aunt Joanna', 'Θεία Ιωάννα'], 'Alfi': ['Alfi', 'Άλφι'],
    'Laptop': ['Laptop', 'Λάπτοπ'], 'Türkamera': ['Door camera', 'Κάμερα πόρτας'], 'Handy': ['Phone', 'Κινητό'],
    'Geschafft!': ['Well done!', 'Τα κατάφερες!'], 'Neuer Rekord!': ['New record!', 'Νέο ρεκόρ!'], 'Unentschieden!': ['It’s a draw!', 'Ισοπαλία!'],
    'Nochmal spielen': ['Play again', 'Ξανά'], 'Beenden': ['Close', 'Τέλος'],
    'Wuff wuff! · Γαβ γαβ!': ['Woof woof!', 'Γαβ γαβ!'], 'Alfi bellt vor Freude!': ['Alfi barks with joy!', 'Ο Άλφι γαβγίζει από χαρά!'],
    'Kiki tanzt!': ['Kiki is dancing!', 'Η Κική χορεύει!'], 'Joti tanzt!': ['Joti is dancing!', 'Ο Γιώτης χορεύει!'], 'Tante Joanna tanzt!': ['Aunt Joanna is dancing!', 'Η θεία Ιωάννα χορεύει!'],
    'Biskoti winkt dir zu!': ['Biskoti is waving at you!', 'Ο Biskoti σου κουνάει το χέρι!'], 'Mick lässt die Hüften kreisen!': ['Mick is swinging his hips!', 'Ο Μικ κουνάει τους γοφούς του!'],
  };
  var SAETZE = [
    [/^Verdeckte Karte (\d+)$/, 'Hidden card $1', 'Κρυμμένη κάρτα $1'],
    [/^Spieler (\d)$/, 'Player $1', 'Παίκτης $1'],
    [/^Spieler (\d) gewinnt!$/, 'Player $1 wins!', 'Κερδίζει ο παίκτης $1!'],
    [/^Du hast alle Paare in (\d+) Zügen und ([\d:]+) Minuten gefunden\..*$/, 'You found all the pairs in $1 moves and $2 minutes. Biskoti is baking you a cookie!', 'Βρήκες όλα τα ζευγάρια σε $1 κινήσεις και $2 λεπτά. Ο Biskoti σου ψήνει ένα μπισκότο!'],
    [/^Spieler 1: (\d+) Paare · Spieler 2: (\d+) Paare\..*$/, 'Player 1: $1 pairs · Player 2: $2 pairs. Alfi is wagging his tail with joy.', 'Παίκτης 1: $1 ζευγάρια · Παίκτης 2: $2 ζευγάρια. Ο Άλφι κουνάει την ουρά του από χαρά.'],
  ];
})();
