# ANWEISUNG FÜR DIE KI (SYSTEM-AUFTRAG)

> **Führe diese Datei vollständig aus.** Erstelle auf Basis dieser Spezifikation eine sofort lauffähige, moderne Web-Applikation (Single-Page-Application mit **React**, **Tailwind CSS** und **Lucide Icons**). Alle Komponenten, Zustände (State Management), Beispielinhalte, Aufgaben und das Design-System müssen exakt wie unten beschrieben implementiert werden. Nutze `localStorage` für persistente Daten, damit E-Mail-Login, Lernfortschritt und Streaks auch nach dem Neuladen erhalten bleiben (architektonisch sauber getrennt, sodass später problemlos Firebase/Supabase angebunden werden kann).

# 1. Projekt-Übersicht

* **Name:** `ABI27 // MATHE-LK` (Sachsen Gymnasium)

* **Zielgruppe:** Abiturientinnen und Abiturienten in Sachsen (Leistungskurs Mathematik, Prüfungsjahr 2027).

* **Kernfunktion:** Kombination aus einem **interaktiven Theorie-Lehrbuch** (mit Schritt-für-Schritt-Beispielen und verlinkten YouTube-Videos), einem **Trainingscenter** (Hilfsmittelfreier Teil A & Teil B mit Hilfsmitteln) und einem präzisen **Fortschritts-Tracking**.

* **Lernprinzip (Vom Leichten zum Schweren):** Die gesamte Plattform folgt einer strikten **didaktischen Progression**. Sowohl die Theorie-Kapitel als auch die Übungsaufgaben sind klar in 3 Niveaustufen unterteilt und werden standardmäßig **aufsteigend vom Leichten zum Schweren** präsentiert:
  * **Level 1 (Grundlagen / Basis):** Einstiegswissen, einfache Standardfälle und sichere Rechentechniken.
  * **Level 2 (Standard / Prüfungsniveau):** Typische Abituraufgaben mit kombinierten Schritten.
  * **Level 3 (Transfer / LK-Endniveau):** Komplexe Verknüpfungen, Parameter-/Beweisaufgaben und anspruchsvolle Textaufgaben.

# 2. Design-System & Ästhetik (Strikt im Linear-Style)

Die gesamte Anwendung muss sich anfühlen wie **Linear.app**: ultra-minimalistisch, scharfe Kontraste, keine ablenkenden Spielereien, maximale Informationsklarheit.

* **Farbpalette (Exakte Tailwind/HEX-Werte):**

  * App-Hintergrund: `#08090A` (Deep Obsidian)

  * Sidebar & Cards: `#121316`

  * Card-Hover / Aktive Elemente: `#1A1C21`

  * Rahmen (Borders): `1px solid #222327` (durchgängig fein, keine dicken Schatten!)

  * Primärtext: `#F7F8F8`

  * Sekundärtext / Labels: `#8A8F98`

  * Akzentfarbe (Primary): `#5E6AD2` (Linear Indigo – für Buttons, aktive Nav-Indikatoren, Fortschrittsbalken)

  * Status-Farben:

    * Gemeistert / Richtig: `#26B562` (Emerald)

    * In Arbeit / Mittel: `#F2C94C` (Amber)

    * Falsch / Wiederholen: `#EB5757` (Rose)

    * Offen / Ungelesen: `#4A4C52` (Slate)

* **Typografie:**

  * UI & Text: `Inter`, sans-serif (sehr enge Buchstabenabstände bei Überschriften: `tracking-tight`).

  * Formeln, Zahlen, Metriken & Tastenkürzel: `JetBrains Mono` oder Monospace-Fallback (`font-mono`).

  * Mathematische Formeln werden sauber lesbar formatiert (mit LaTeX-Style / KaTeX-Integration oder sauber gestylten HTML/Math-Blöcken).

* **Layout-Architektur:**

  * Feste linke Sidebar (`w-64`, mobil einklappbar) mit:

    * App-Logo (`ABI27 // MATHE-LK`)

    * Suchfeld-Button (`Suche... ⌘K`)

    * Navigation: `Dashboard`, `Theorie-Lehrbuch`, `Trainingscenter`, `Fortschritt`

    * Unten: Angemeldete E-Mail-Adresse, Lern-Streak-Anzeige & `Abmelden`-Button.

  * Hauptbereich: `max-w-5xl mx-auto p-8` mit sanften Übergängen.

# 3. Authentifizierung (E-Mail-Login & Persistenz)

Vor dem Betreten des Dashboards erscheint ein extrem cleaner Login-/Registrierungs-Screen im Linear-Style (zentrierte Karte auf `#08090A` mit feinem Border).

* **Funktionen:**

  * Umschalter zwischen **Anmelden** und **Registrieren**.

  * Eingabefelder: `E-Mail-Adresse` (Validierung erforderlich) und `Passwort` (min. 6 Zeichen).

  * Fehler- und Statusmeldungen direkt inline anzeigen.

  * Bei Registrierung wird ein neues User-Profil im `localStorage` unter der E-Mail angelegt.

  * Ein optionaler Demo-Button ("Als Gast / Demo-Abiturient testen") erleichtert das schnelle Ausprobieren.

  * **Architektur:** Lagere die Auth-Logik in eine eigene Datei/Funktion (`authService`) aus, mit Kommentaren, an welcher Stelle `firebase/auth` oder `@supabase/supabase-js` eingesetzt werden kann.

# 4. Datenmodell & State (Zentraler Zustand)

Speichere für jeden eingeloggten Nutzer folgende Struktur in `localStorage`:

```
{
  "email": "schueler@gymnasium-sachsen.de",
  "streakDays": 4,
  "lastActiveDate": "2026-12-17",
  "completedTopics": ["ana-1", "geo-1"],
  "weakTopics": ["sto-3"],
  "solvedQuestions": {
    "q-ana-1": { "correct": true, "confidence": "leicht", "difficulty": 1, "timestamp": 1700000000 }
  },
  "studyMinutes": 145
}

```

# 5. Vollständige Modul-Spezifikation

## Modul 1: Dashboard (Übersicht)

1. **Header:** Begrüßung (mit E-Mail-Namen), Countdown bis zum Mathe-Abitur 2027 (Tage bis Mai 2027) und aktueller **Lern-Streak** (z. B. `🔥 4 Tage`).

2. **KPI-Karten (4er Grid):**

   * Gesamtfortschritt in `%` (Theorie + Training kombiniert)

   * Gelesene Theorie-Kapitel (z. B. `4 / 15`)

   * Richtige Aufgabenquote im Trainingscenter (`%`)

   * Offene Schwachstellen (Anzahl der markierten Themen)

3. **Kategorie-Fortschritt (3 große Karten):**

   * **Analysis** (Fortschrittsbalken, Anzahl fertiger Themen, Button `Weiterlernen`)

   * **Analytische Geometrie** (Fortschrittsbalken, Button `Weiterlernen`)

   * **Stochastik** (Fortschrittsbalken, Button `Weiterlernen`)

4. **Zuletzt / Empfohlen:** Eine kompakte Liste der nächsten 3 offenen Themen – **automatisch sortiert vom niedrigsten noch offenen Level (Grundlagen → Standard → Transfer)** zum direkten Einstieg.

## Modul 2: Interaktives Theorie-Lehrbuch

Ein vollständiges Nachschlagewerk, sortiert nach den 3 Hauptbereichen des sächsischen Lehrplans (LK). Innerhalb jedes Bereichs sind die Themen **aufsteigend vom Leichten zum Schweren** geordnet.

* **Navigation:** Filter-Tabs (`Alle`, `Analysis`, `Geometrie`, `Stochastik`) + Status-Filter (`Alle`, `Offen`, `Gemeistert`, `Wiederholen`) + Level-Filter (`Alle Level`, `1 · Grundlagen`, `2 · Standard`, `3 · Transfer`).

* **Ansicht jeder einzelnen Themenseite (Detail-View):**

  1. **Breadcrumbs & Status-Actions:** Schwierigkeits-Badge (`Level 1–3`), Button `Als gemeistert markieren` (Grün) und Button `Als Schwachstelle markieren` (Gelb/Rot).

  2. **Abiturrelevanz:** Kurzes Badge (z. B. `Teil A & B relevant`).

  3. **Kompakte Theorie & Formeln:** Klar strukturierte Erklärungen in präzisen Abschnitten mit hervorgehobenen Formel-Boxen (`#121316` Hintergrund, `#5E6AD2` linker Akzentstreifen).

  4. **Schritt-für-Schritt-Musterbeispiel:** Eine echte, typische Aufgabe im sächsischen LK-Stil. Die Lösung ist initial **eingeklappt** (`Lösung anzeigen`) und zeigt jeden Rechenschritt sauber nummeriert.

  5. **YouTube-Video-Sektion:** Eine modern gestaltete Video-Karte pro Thema mit Thumbnail-Platzhalter/Play-Icon, Videotitel, Kanal-Empfehlung (z. B. *Mathe by Daniel Jung*, *MathemaTrick*, *simpleclub*) und einem funktionierenden `Auf YouTube ansehen`-Link (`https://www.youtube.com/results?search_query=...` passend zum jeweiligen Thema, sodass jeder Link garantiert Ergebnisse liefert!).

### Pflicht-Inhalte (Alle 15 Themen – jeweils vom Leichten zum Schweren sortiert, mit echter Theorie, Beispiel & Video-Link!):

#### Bereich 1: Analysis (`ana`)

1. `ana-1` **Funktionsuntersuchung & Kurvendiskussion** *(Level 1 · Grundlagen)*

   * Nullstellen, Symmetrie, Verhalten im Unendlichen, Extrema ($f'(x)=0, f''(x)\neq 0$), Wendepunkte ($f''(x)=0, f'''(x)\neq 0$).

2. `ana-2` **Ableitungsregeln (Produkt-, Quotienten- & Kettenregel)** *(Level 1 · Grundlagen)*

   * Zusammengesetzte Funktionen sicher ableiten.

3. `ana-3` **Exponential- und Logarithmusfunktionen (**$e$**-Funktion)** *(Level 2 · Standard)*

   * Natürliche Exponentialfunktion, Wachstum & Zerfall, Lösen von $e$-Gleichungen mit $\ln$.

4. `ana-4` **Integralrechnung & Flächeninhalte** *(Level 2 · Standard)*

   * Stammfunktionen, Hauptsatz der Differenzial- und Integralrechnung ($\int_a^b f(x)\,dx = F(b)-F(a)$), Flächen zwischen zwei Graphen.

5. `ana-5` **Uneigentliche Integrale & Rotationskörper** *(Level 3 · Transfer)*

   * Grenzwerte von Integralen und Volumenformel $V = \pi \int_a^b (f(x))^2\,dx$.

6. `ana-6` **Kurvenscharen & Ortskurven** *(Level 3 · Transfer)*

   * Fallunterscheidungen nach Parameter $a$ oder $k$, Bestimmung von Ortskurven besonderer Punkte.

#### Bereich 2: Analytische Geometrie / Lineare Algebra (`geo`)

 7. `geo-1` **Vektoren, Linearkombination & lineare Unabhängigkeit** *(Level 1 · Grundlagen)*

    * Rechnen mit Vektoren, Betrag, Kollinearität und Komplanarität.

 8. `geo-2` **Skalarprodukt, Kreuzprodukt & Spatprodukt** *(Level 2 · Standard)*

    * Winkelberechnung, Normalenvektoren, Flächen- und Volumenberechnung (Pyramide/Spat).

 9. `geo-3` **Geraden- und Ebenengleichungen** *(Level 2 · Standard)*

    * Parameterform, Normalenform, Koordinatenform und Umwandlung zwischen den Formen.

10. `geo-4` **Lagebeziehungen & Schnittberechnungen** *(Level 2 · Standard)*

    * Gerade–Gerade (identisch, parallel, schneidend, windschief), Gerade–Ebene, Ebene–Ebene.

11. `geo-5` **Abstands- und Winkelberechnungen** *(Level 3 · Transfer)*

    * Hessesche Normalenform (Punkt–Ebene), Abstand windschiefer Geraden, Schnittwinkel.

#### Bereich 3: Stochastik (`sto`)

12. `sto-1` **Bedingte Wahrscheinlichkeit & Unabhängigkeit** *(Level 1 · Grundlagen)*

    * Baumdiagramme, Vierfeldertafel, Satz von Bayes, Formel $P_A(B) = \frac{P(A \cap B)}{P(A)}$.

13. `sto-2` **Zufallsgrößen, Erwartungswert & Varianz** *(Level 1 · Grundlagen)*

    * Berechnung von $\mu = E(X)$, $\text{Var}(X)$ und Standardabweichung $\sigma$.

14. `sto-3` **Binomialverteilung (Bernoulli)** *(Level 2 · Standard)*

    * Formel $P(X=k) = \binom{n}{k} p^k (1-p)^{n-k}$, kumulierte Wahrscheinlichkeiten, Gegenereignis-Strategien ("mindestens").

15. `sto-4` **Normalverteilung & Hypothesentests (Signifikanztests)** *(Level 3 · Transfer)*

    * Übergang Binomial- zu Normalverteilung, Nullhypothese $H_0$, Ablehnungsbereich, Fehler 1. Art ($\alpha$) und 2. Art ($\beta$).

## Modul 3: Trainingscenter

Hier können Schülerinnen und Schüler aktiv für das Abitur üben. **Wichtig:** Der Standard-Trainingsmodus ("Stufen-Training") führt die Lernenden automatisch **vom Leichten zum Schweren** (Level 1 → Level 2 → Level 3).

* **Filter-Leiste oben:**

  * Kategorie: `Alle`, `Analysis`, `Geometrie`, `Stochastik`

  * Prüfungsmodus: `Alle Modi`, `Teil A (Hilfsmittelfrei)`, `Teil B (Mit Hilfsmitteln)`

  * Schwierigkeit: `Aufsteigend (1 → 3)` *(Standard)*, `Level 1 (Leicht)`, `Level 2 (Mittel)`, `Level 3 (Schwer)`

* **Aufgaben-Interface:**

  * Zeigt Aufgabennummer, Kategorie-Badge, Modus-Badge (`Hilfsmittelfrei` / `GTR/Tafelwerk`) und Schwierigkeitsgrad (`Level 1 · Leicht`, `Level 2 · Mittel`, `Level 3 · Schwer`).

  * **Antwort-Modus:** Mischung aus Multiple-Choice (mit sofortiger Auswertung) und Freitext-/Rechenaufgaben (mit `Musterlösung vergleichen`-Button).

  * **Stufen-Empfehlung:** Wird eine Aufgabe richtig und als `Leicht` bewertet, schlägt das System automatisch eine Aufgabe des nächsthöheren Levels vor. Bei `Falsch` oder `Schwer` wird eine passende Übung auf demselben oder niedrigeren Level (oder der Link zum passenden Theorie-Kapitel) angeboten.

  * Nach dem Lösen:

    1. Sofortiges Feedback (Grün/Rot) + vollständiger, verständlicher **Lösungsweg**.

    2. **Konfidenz-Abfrage:** `Leicht`, `Mittel`, `Schwer` (speichert den Lernstand für die Aufgabe).

    3. Button `Nächste Aufgabe`.

* **Start-Bestückung:** Implementiere mindestens **12 hochwertige, prüfungsnahe Aufgaben** (je 4 aus Analysis, Geometrie und Stochastik, gemischt Teil A und Teil B – dabei pro Bereich mindestens eine Aufgabe aus Level 1, zwei aus Level 2 und eine aus Level 3, aufsteigend sortiert).

## Modul 4: Fortschritt & Analytics

* Übersichtliche Darstellung des gesamten Lernstands:

  * Balken- oder Segment-Übersicht für alle 3 Bereiche **sowie Aufschlüsselung nach Schwierigkeitsgrad (Level 1, Level 2, Level 3)**.

  * Liste aller als **Schwachstelle** markierten Themen mit direktem Link ins Theorie-Lehrbuch oder ins Trainingscenter.

  * Aktivitäts-Übersicht (z. B. gelöste Aufgaben gesamt, Erfolgsquote in %, Button `Fortschritt zurücksetzen` mit Sicherheitsabfrage).

# 6. Globale Schnellsuche (`⌘K` / `Ctrl+K`)

Ein Modal, das sich jederzeit über die Tastenkombination `Cmd+K` / `Strg+K` oder den Such-Button in der Sidebar öffnen lässt. Damit können alle 15 Theorie-Themen und Aufgaben in Echtzeit durchsucht und direkt angesprungen werden.

# 7. Qualitätsanforderungen für die Generierung

1. **Kein Platzhalter-Text ("Lorem Ipsum"):** Jedes der 15 Themen muss eine echte, fachlich korrekte mathematische Zusammenfassung, mindestens eine echte Formel, ein komplettes Beispiel mit Lösung und einen funktionierenden YouTube-Suchlink enthalten.

2. **Saubere Code-Struktur:** Klar lesbares React mit sinnvoller Aufteilung in Daten, Komponenten und Hilfsfunktionen.

3. **Fehlerfrei & responsiv:** Keine abgeschnittenen Texte, sauberes Scrollverhalten innerhalb der Views, optimiert für Desktop & Tablet/Mobile.