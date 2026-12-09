# 🧠 Memory mit kiki.bros.bot

Ein Memory-Spiel aus dem **kiki.bros.bot**-Projekt: Decke Karten auf und finde die Paare – mit Kiki, Mick, Joti, Biskoti, Tante Joanna und Alfi.
Alle Texte stehen auf Deutsch und darunter auf Griechisch.

👉 **Jetzt spielen:** https://theopoula88.github.io/memory-kiki-bros-bot/

## Die Figuren

| Figur | Griechisch | Wer ist das? |
|---|---|---|
| **Kiki** | Κική | mit den grün-blauen bzw. blau-blonden Haaren |
| **Mick** | Μικ | mit Brille und Hörgerät |
| **Joti** | Γιώτης | der große Bruder mit der schwarzen Brille |
| **Biskoti** | Biskoti | der kleine Roboter mit Kopfhörern und Lorbeerkranz |
| **Tante Joanna** | Θεία Ιωάννα | die Tante |
| **Alfi** | Άλφι | der Hund |

## Schwierigkeitsgrade

| Stufe | Paare | Karten | Falsche Karten bleiben offen |
|---|---|---|---|
| Leicht | 6 | 12 | 1,4 Sekunden |
| Mittel | 10 | 20 | 1 Sekunde |
| Schwer | 24 | 48 | 0,6 Sekunden |

Bei „Mittel“ und „Schwer“ kommen Joti, Kiki und Mick aus weiteren Bildern dazu (KI-Gespräch, Küche, SUP-Ausflug, Türkamera). Jedes Bild passt nur zu seinem genauen Zwilling – genau hinschauen!

## Spielregeln

- **Allein spielen:** Züge und Zeit werden gezählt, der Rekord pro Stufe bleibt im Browser gespeichert.
- **Zu zweit:** Abwechselnd zwei Karten aufdecken. Wer ein Paar findet, bekommt einen Punkt und darf weiterspielen.
- **Musik:** Über „♪ Musik an“ läuft eine leise, selbst erzeugte Spieluhr-Melodie (Web Audio API, keine Musikdatei). Bei einem gefundenen Paar klingt ein kleines „Pling“.

## Technik

- Eine einzige Datei: `index.html` mit HTML, CSS und JavaScript – ohne Frameworks oder Bibliotheken
- Der Code ist in nummerierte Abschnitte mit deutschen Kommentaren gegliedert
- Für Handy und Laptop angepasst (auf dem Laptop stehen die Knöpfe links, das Brett rechts)
- Bilder im WebP-Format (klein und schnell)
- Veröffentlicht mit GitHub Pages

## Selbst anpassen

Im Skript stehen oben die Tabellen `FIGUREN` (Bilder und Namen) und `STUFEN` (Paare, Anzeigezeit, Namen an/aus).
Die Melodie ändert man im Abschnitt „Leise Melodie“ (`MELODIE`, `TEMPO`, `LAUTSTAERKE`).

---

Entstanden im Rahmen der Weiterbildung zur KI-Managerin (DSP Academy, Baustein 3: KI-gestützte Webentwicklung) – mit Unterstützung von Claude.
