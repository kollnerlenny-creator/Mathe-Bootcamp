import { BootcampLernbereich } from '../types/bootcamp';

export const BOOTCAMP_LB_7_TO_9: BootcampLernbereich[] = [
  {
    id: 'lb-7',
    code: 'LB 7',
    title: 'Beurteilende Statistik',
    hoursLabel: '12 Ustd.',
    isOptional: false,
    area: 'stochastik',
    shortDescription:
      'Grundprobleme der beurteilenden Statistik, Punktschätzer (Stichprobenmittel & -varianz) und ein-/zweiseitige Signifikanztests.',
    steps: [
      {
        id: 'lb-7-1',
        lbId: 'lb-7',
        stepCode: '7.1',
        title: 'Grundprobleme der beurteilenden Statistik',
        subtitle: 'Schließen von einer Zufallsstichprobe auf die unbekannte Grundgesamtheit',
        relatedTopicId: 'sto-4',
        kurzCheck: [
          {
            id: 'kc-7-1-1',
            question: 'Was unterscheidet Wahrscheinlichkeitsrechnung von beurteilender Statistik?',
            expectedAnswer: 'Wahrscheinlichkeitsrechnung schließt von bekanntem $p$ auf Stichprobenergebnisse; beurteilende Statistik schließt umgekehrt von einer Stichprobe auf unbekanntes $p$ in der Grundgesamtheit.',
            feedback: 'Wichtig: Ein Schluss von einer Stichprobe auf die Grundgesamtheit ist nie 100 % sicher — er trägt immer ein Irrtumsrisiko!',
          },
        ],
        erklaerung: {
          kern:
            'In der Praxis kennen wir die wahre Trefferwahrscheinlichkeit $p$ (oder $\\mu$) der Grundgesamtheit oft nicht. Aus einer repräsentativen Zufallsstichprobe vom Umfang $n$ ziehen wir begründete Rückschlüsse auf die Grundgesamtheit — stets behaftet mit einer Irrtumswahrscheinlichkeit.',
          herleitung:
            'Man unterscheidet zwei Kernaufgaben: (1) Schätzen von Parametern (Punkt- und Intervallschätzung / Konfidenzintervall) und (2) Testen von Hypothesen (Signifikanztests).',
          notwendigVsHinreichend:
            'Die Stichprobe muss repräsentativ und zufällig gezogen sein; eine verzerrte Stichprobe lässt sich auch durch riesiges $n$ nicht heilen!',
          fehlerquellen: [
            'Aus einer kleinen Stichprobe mit 100-%-Gewissheit auf die Grundgesamtheit schließen.',
            'Repräsentativität mit bloßer Stichprobengröße verwechseln.',
          ],
          formulas: [
            { label: 'Bekannte vs. unbekannte Richtung', latex: 'p \\xrightarrow{\\text{Wahrscheinlichkeitsr.}} \\text{Stichprobe} \\qquad \\text{vs.} \\qquad \\text{Stichprobe} \\xrightarrow{\\text{Statistik}} p' },
          ],
        },
        musterbeispiel: {
          title: 'Richtung der Fragestellung klassifizieren',
          task: 'Ordne zu: (A) Eine Münze ist fair ($p=0{,}5$). Wie groß ist $P(X=7)$ bei 10 Würfen? (B) In einer Umfrage ($n=500$) stimmen 280 zu. Spricht das für eine Mehrheit?',
          steps: [
            {
              title: 'Zuordnung',
              explanation: 'In (A) ist $p$ bekannt (direkte Wahrscheinlichkeitsrechnung). In (B) ist $p$ unbekannt und wird anhand der Stichprobe beurteilt.',
            },
          ],
          result: '(A) Wahrscheinlichkeitsrechnung; (B) Beurteilende Statistik (Signifikanztest / Schätzung).',
        },
        drills: [
          {
            id: 'd-7-1-a',
            mode: 'ohne-hilfsmittel',
            title: 'Stichprobenverzerrung erkennen',
            prompt: 'Ein Streamingdienst fragt 1000 Abonnenten auf seiner eigenen Startseite nach ihrer Zufriedenheit. Warum ist das Schließen auf alle ehemaligen und potenziellen Kunden problematisch?',
            steps: [
              {
                title: 'Selection Bias benennen',
                explanation: 'Ehemalige Kunden besuchen die Startseite nicht mehr — die Stichprobe ist nicht repräsentativ für die Zielgruppe.',
              },
            ],
            finalAnswer: 'Nicht repräsentativ (Selektionsverzerrung / Selection Bias).',
          },
          {
            id: 'd-7-1-b',
            mode: 'mit-hilfsmitteln',
            title: '95-%-Konfidenzintervall einordnen',
            prompt: 'In einer Stichprobe ($n=400$) liegt der Anteil bei $\\hat{p} = 0{,}60$. Bestimme näherungsweise das 95-%-Konfidenzintervall $[\\hat{p} - 1{,}96\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}};\\; \\hat{p} + 1{,}96\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}]$.',
            steps: [
              {
                title: 'Standardfehler berechnen',
                explanation: '$\\sqrt{\\frac{0{,}6\\cdot 0{,}4}{400}} = \\sqrt{0{,}0006} \\approx 0{,}0245$.',
                math: '0{,}60 \\pm 1{,}96\\cdot 0{,}0245 \\approx [0{,}552;\\; 0{,}648]',
              },
            ],
            finalAnswer: '$[55{,}2\\,\\%;\\; 64{,}8\\,\\%]$.',
            relatedQuestionId: 'sto-4-q3',
          },
        ],
        zusatzaufgabe: {
          id: 'z-7-1',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Interpretation Konfidenzintervall',
          prompt: 'Wie lautet die korrekte Bedeutung eines 95-%-Konfidenzintervalls?',
          steps: [
            {
              title: 'Präzise Formulierung',
              explanation: 'Bei sehr vielen Wiederholungen des Verfahrens überdecken ca. $95\\,\\%$ der berechneten Intervalle den wahren (festen) Parameter $p$.',
            },
          ],
          finalAnswer: '95 % bezieht sich auf die Zuverlässigkeit des Schätzverfahrens, nicht auf eine Zufallsvariable $p$.',
        },
      },
      {
        id: 'lb-7-2',
        lbId: 'lb-7',
        stepCode: '7.2',
        title: 'Schätzen von Parametern',
        subtitle: 'Stichprobenmittel $\\bar{x}$ und Stichprobenvarianz $s^2$ (inkl. Bessel-Korrektur $n-1$)',
        relatedTopicId: 'sto-2',
        kurzCheck: [
          {
            id: 'kc-7-2-1',
            question: 'Warum teilt man bei der erwartungstreuen Stichprobenvarianz $s^2$ durch $n - 1$ statt durch $n$?',
            expectedAnswer: 'Weil $\\bar{x}$ selbst aus der Stichprobe geschätzt wird; Division durch $n$ würde die wahre Varianz systematisch unterschätzen.',
            feedback: 'Mit dem Faktor $\\frac{1}{n-1}$ (Bessel-Korrektur) gilt $E(S^2) = \\sigma^2$ (erwartungstreu!).',
          },
        ],
        erklaerung: {
          kern:
            'Das Stichprobenmittel $\\bar{x}$ ist ein erwartungstreuer Punktschätzer für den Erwartungswert $\\mu$. Die Stichprobenvarianz $s^2 = \\frac{1}{n-1}\\sum_{i=1}^n (x_i - \\bar{x})^2$ schätzt die Varianz $\\sigma^2$ der Grundgesamtheit erwartungstreu.',
          herleitung:
            'Da die Abweichungen $(x_i - \\bar{x})$ immer die Summe $0$ ergeben, sind nur $n - 1$ davon frei wählbar ($n-1$ Freiheitsgrade).',
          notwendigVsHinreichend:
            'Beachte die Konvention im Aufgaben- bzw. CAS-Kontext: `s_x` (Nenner $n-1$, Stichprobenschätzer) vs. `σ_x` (Nenner $n$, empirische Varianz einer Vollerhebung).',
          fehlerquellen: [
            'Im CAS `σ_x` statt `s_x` ablesen, wenn aus einer Stichprobe auf die Grundgesamtheit geschätzt wird.',
          ],
          formulas: [
            { label: 'Stichprobenmittel', latex: '\\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i' },
            { label: 'Stichprobenvarianz (erwartungstreu)', latex: 's^2 = \\frac{1}{n-1}\\sum_{i=1}^n (x_i - \\bar{x})^2' },
          ],
        },
        musterbeispiel: {
          title: 'x̄ und s² einer kleinen Stichprobe',
          task: 'Berechne für die Stichprobe $x = (2; 4; 6; 8)$ das Stichprobenmittel $\\bar{x}$, die Stichprobenvarianz $s^2$ und $s$.',
          steps: [
            {
              title: 'Mittelwert',
              explanation: 'Summe durch $n = 4$.',
              math: '\\bar{x} = \\frac{2+4+6+8}{4} = 5',
            },
            {
              title: 'Stichprobenvarianz',
              explanation: 'Quadrierte Abweichungen durch $n - 1 = 3$.',
              math: 's^2 = \\frac{(-3)^2+(-1)^2+1^2+3^2}{3} = \\frac{20}{3} \\approx 6{,}67,\\quad s \\approx 2{,}58',
            },
          ],
          result: '$\\bar{x} = 5$, $s^2 = \\frac{20}{3} \\approx 6{,}67$, $s \\approx 2{,}58$.',
        },
        drills: [
          {
            id: 'd-7-2-a',
            mode: 'ohne-hilfsmittel',
            title: 'Punktschätzer per Hand',
            prompt: 'Gegeben ist die Stichprobe $(10; 12; 14)$. Berechne ohne Hilfsmittel $\\bar{x}$ und $s^2$ sowie $s$.',
            steps: [
              {
                title: 'Rechnung',
                explanation: '$\\bar{x} = 12$, $n - 1 = 2$.',
                math: 's^2 = \\frac{(-2)^2 + 0^2 + 2^2}{2} = \\frac{8}{2} = 4,\\quad s = 2',
              },
            ],
            finalAnswer: '$\\bar{x} = 12$, $s^2 = 4$, $s = 2$.',
          },
          {
            id: 'd-7-2-b',
            mode: 'mit-hilfsmitteln',
            title: 'Stichprobe im CAS auswerten',
            prompt: 'Werte die Stichprobe $(498; 501; 503; 499; 504; 495)$ mit CAS aus und bestimme $\\bar{x}$ und die korrigierte Stichprobenstandardabweichung $s$.',
            steps: [
              {
                title: 'Mittel & Abweichungen',
                explanation: 'Abweichungen von $500$: $-2, 1, 3, -1, 4, -5$ (Summe $0$).',
                math: '\\bar{x} = 500,\\quad s^2 = \\frac{4+1+9+1+16+25}{5} = 11{,}2,\\quad s \\approx 3{,}35',
              },
            ],
            finalAnswer: '$\\bar{x} = 500$, $s \\approx 3{,}35$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-7-2',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Anteilsschätzer',
          prompt: 'In $n = 250$ Prüfungen sind $15$ fehlerhaft. Wie lautet der erwartungstreue Punktschätzer $\\hat{p}$ für die Ausschussquote?',
          steps: [
            {
              title: 'Relative Häufigkeit',
              explanation: '$\\hat{p} = \\frac{15}{250}$.',
              math: '\\hat{p} = 0{,}06 = 6\\,\\%',
            },
          ],
          finalAnswer: '$\\hat{p} = 6\\,\\%$.',
        },
      },
      {
        id: 'lb-7-3',
        lbId: 'lb-7',
        stepCode: '7.3',
        title: 'Ein- und zweiseitige Signifikanztests',
        subtitle: 'Nullhypothese, Testgröße, Signifikanzniveau α, kritischer Wert, Ablehnungsbereich, Entscheidungsregel & statistische Sicherheit',
        relatedTopicId: 'sto-4',
        relatedQuestionIds: ['q-sto-4b'],
        kurzCheck: [
          {
            id: 'kc-7-3-1',
            question: 'Was beschreibt der Fehler 1. Art ($\\alpha$-Fehler) bei einem Hypothesentest?',
            options: [
              { id: 'a', label: '$H_0$ ist eigentlich wahr, wird aber fälschlich abgelehnt.' },
              { id: 'b', label: '$H_0$ ist eigentlich falsch, wird aber nicht abgelehnt.' },
            ],
            correctOptionId: 'a',
            expectedAnswer: '$H_0$ wird verworfen, obwohl $H_0$ wahr ist.',
            feedback: 'Das Signifikanzniveau $\\alpha$ begrenzt genau diese Irrtumswahrscheinlichkeit: $P_{H_0}(X \\in A) \\le \\alpha$!',
          },
        ],
        erklaerung: {
          kern:
            'Beim Signifikanztest stellt man eine Nullhypothese $H_0$ (z. B. $p = p_0$ oder $p \\le p_0$) und eine Gegenhypothese $H_1$ auf. Mit der Testgröße $X \\sim B_{n;p_0}$ bestimmt man den Ablehnungsbereich $A$ so, dass die Wahrscheinlichkeit, $H_0$ irrtümlich zu verwerfen, höchstens $\\alpha$ beträgt.',
          herleitung:
            'Rechtsseitig ($H_1: p > p_0$): suche kleinstes $k$ mit $P(X \\ge k) \\le \\alpha \\iff P(X \\le k-1) \\ge 1-\\alpha$. Linksseitig ($H_1: p < p_0$): suche größtes $k$ mit $P(X \\le k) \\le \\alpha$. Zweiseitig ($H_1: p \\neq p_0$): je $\\frac{\\alpha}{2}$ an beiden Rändern! Die statistische Sicherheit beträgt $1 - \\alpha$.',
          notwendigVsHinreichend:
            'Das Nicht-Ablehnen von $H_0$ ist KEIN Beweis dafür, dass $H_0$ wahr ist — die Daten reichen lediglich nicht zum Verwerfen aus!',
          fehlerquellen: [
            'Beim rechtsseitigen Test $P(X \\le k) \\le \\alpha$ statt $P(X \\ge k) \\le \\alpha$ prüfen.',
            'Beim zweiseitigen Test $\\alpha$ statt $\\frac{\\alpha}{2}$ pro Rand verwenden.',
            'Kritischen Wert $k$ falsch runden, sodass $\\alpha$ überschritten wird!',
          ],
          formulas: [
            { label: 'Rechtsseitiger Ablehnungsbereich', latex: 'A = \\{k;\\dots;n\\}\\text{ mit kleinstem }k:\\; P_{p_0}(X \\ge k) \\le \\alpha' },
            { label: 'Linksseitiger Ablehnungsbereich', latex: 'A = \\{0;\\dots;k\\}\\text{ mit größtem }k:\\; P_{p_0}(X \\le k) \\le \\alpha' },
            { label: 'Zweiseitiger Test (symm. Begrenzung)', latex: 'P_{p_0}(X \\le k_1) \\le \\frac{\\alpha}{2},\\quad P_{p_0}(X \\ge k_2) \\le \\frac{\\alpha}{2}' },
          ],
        },
        musterbeispiel: {
          title: 'Linksseitiger Test (Ausschussquote)',
          task: 'Ein Hersteller behauptet $H_0: p = 0{,}2$. Prüfe bei $n = 50$, $\\alpha = 5\\,\\%$ linksseitig ($H_1: p < 0{,}2$), ob $X = 5$ Treffer signifikant sind.',
          steps: [
            {
              title: 'Testgröße & Grenze',
              explanation: 'Unter $H_0$ gilt $X \\sim B_{50;\\,0{,}2}$. Suche größtes $k$ mit $P(X \\le k) \\le 0{,}05$.',
              math: 'P(X \\le 5) \\approx 0{,}048 \\le 0{,}05;\\qquad P(X \\le 6) \\approx 0{,}103 > 0{,}05',
            },
            {
              title: 'Entscheidungsregel & Fazit',
              explanation: 'Ablehnungsbereich $A = \\{0; 1; 2; 3; 4; 5\\}$.',
              math: '5 \\in A \\implies H_0\\text{ wird abgelehnt (Signifikanzniveau 5 \\%)}',
            },
          ],
          result: 'Bei $5$ Treffern wird $H_0$ auf dem 5-%-Niveau (statistische Sicherheit $95\\,\\%$) verworfen.',
        },
        drills: [
          {
            id: 'd-7-3-a',
            mode: 'mit-hilfsmitteln',
            title: 'Rechtsseitiger Signifikanztest (CAS)',
            prompt: 'Ein Würfel soll auf „zu viele Sechsen“ getestet werden ($H_0: p = \\frac{1}{6}$, $H_1: p > \\frac{1}{6}$, $n = 60$, $\\alpha = 5\\,\\%$). Bestimme den Ablehnungsbereich und entscheide bei $15$ Sechsen.',
            steps: [
              {
                title: 'Kritischen Wert ermitteln',
                explanation: 'Suche kleinstes $k$ mit $1 - P(X \\le k - 1) \\le 0{,}05$, also $P(X \\le k - 1) \\ge 0{,}95$.',
                math: 'P(X \\le 14) \\approx 0{,}935,\\quad P(X \\le 15) \\approx 0{,}967 \\implies k = 16',
              },
              {
                title: 'Entscheidung',
                explanation: '$A = \\{16; \\dots; 60\\}$.',
                math: '15 \\notin A \\implies H_0\\text{ wird NICHT abgelehnt}',
              },
            ],
            finalAnswer: '$A = \\{16;\\dots;60\\}$; bei $15$ Sechsen wird $H_0$ nicht verworfen.',
            relatedQuestionId: 'q-sto-4b',
          },
          {
            id: 'd-7-3-b',
            mode: 'ohne-hilfsmittel',
            title: 'Hypothesen & Testtyp formulieren',
            prompt: 'Ein Medikament soll anders wirken als bisher ($p_0 = 0{,}7$). Formuliere $H_0$, $H_1$, die Art des Tests und den Zielwert je Rand bei $\\alpha = 5\\,\\%$.',
            steps: [
              {
                title: 'Testaufbau',
                explanation: '„Anders“ bedeutet Abweichung nach oben ODER unten $\\implies$ zweiseitig.',
                math: 'H_0: p = 0{,}7,\\; H_1: p \\neq 0{,}7,\\; \\frac{\\alpha}{2} = 2{,}5\\,\\%\\text{ je Rand}',
              },
            ],
            finalAnswer: 'Zweiseitiger Test mit je $2{,}5\\,\\%$ pro Ablehnungsrand.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-7-3',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Statistische Sicherheit',
          prompt: 'Wie groß ist die statistische Sicherheit, wenn ein Test mit $\\alpha = 1\\,\\%$ durchgeführt wird, und wie verändert sich der Ablehnungsbereich, wenn $\\alpha$ von $5\\,\\%$ auf $1\\,\\%$ gesenkt wird?',
          steps: [
            {
              title: 'Auswirkung von α',
              explanation: 'Sicherheit $= 1 - \\alpha = 99\\,\\%$. Der Ablehnungsbereich wird kleiner (strengere Hürde zum Verwerfen von $H_0$).',
            },
          ],
          finalAnswer: '$99\\,\\%$ statistische Sicherheit; der Ablehnungsbereich wird kleiner.',
        },
      },
    ],
  },
  {
    id: 'lb-8',
    code: 'LB 8',
    title: 'Abstände und Winkel',
    hoursLabel: '26 Ustd.',
    isOptional: false,
    area: 'geometrie',
    shortDescription:
      'Skalar- & Vektorprodukt, Orthogonalität, Hesse\'sche Normalenform, alle 3 Schnittwinkel & alle 6 Abstandsprobleme im Raum.',
    steps: [
      {
        id: 'lb-8-1',
        lbId: 'lb-8',
        stepCode: '8.1',
        title: 'Skalarprodukt und Vektorprodukt',
        subtitle: 'Berechnung und geometrische Interpretation (Fläche, Volumen/Spatprodukt)',
        relatedTopicId: 'geo-2',
        relatedQuestionIds: ['q-geo-4'],
        kurzCheck: [
          {
            id: 'kc-8-1-1',
            question: 'Welche Art von Ergebnis liefert das Skalarprodukt vs. das Vektorprodukt (Kreuzprodukt)?',
            expectedAnswer: 'Skalarprodukt $\\vec{a}\\cdot\\vec{b}$ liefert eine reelle Zahl (Skalar); Vektorprodukt $\\vec{a}\\times\\vec{b}$ liefert einen Vektor senkrecht auf beiden.',
            feedback: 'Und der Betrag $|\\vec{a}\\times\\vec{b}|$ entspricht exakt dem Flächeninhalt des aufgespannten Parallelogramms!',
          },
        ],
        erklaerung: {
          kern:
            'Das Skalarprodukt misst Winkel/Projektionen ($\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\alpha$). Das Vektorprodukt $\\vec{a}\\times\\vec{b}$ erzeugt einen Vektor orthogonal zu $\\vec{a}$ und $\\vec{b}$ mit Länge = Parallelogrammfläche. Das Spatprodukt $|(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}|$ gibt das Volumen eines Spats an.',
          herleitung:
            'Dreiecksfläche: $A_{\\triangle} = \\frac{1}{2}|\\overrightarrow{AB}\\times\\overrightarrow{AC}|$. Tetraeder-/Pyramiden-Volumen: $V_{\\text{Pyr}} = \\frac{1}{3}A_G\\cdot h$ bzw. $V_{\\text{Tetraeder}} = \\frac{1}{6}|(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}|$.',
          notwendigVsHinreichend:
            'Das Vektorprodukt ist antikommutativ: $\\vec{b}\\times\\vec{a} = -(\\vec{a}\\times\\vec{b})$!',
          fehlerquellen: [
            'Im Kreuzprodukt die $y$-Koordinate mit falschem Vorzeichen berechnen.',
            'Den Faktor $\\frac{1}{2}$ beim Dreieck oder $\\frac{1}{6}$ beim Tetraeder vergessen.',
          ],
          formulas: [
            { label: 'Skalarprodukt', latex: '\\vec{a}\\cdot\\vec{b} = a_1b_1 + a_2b_2 + a_3b_3 = |\\vec{a}|\\,|\\vec{b}|\\cos\\alpha' },
            { label: 'Kreuzprodukt', latex: '\\vec{a}\\times\\vec{b} = \\begin{pmatrix}a_2b_3-a_3b_2\\\\a_3b_1-a_1b_3\\\\a_1b_2-a_2b_1\\end{pmatrix}' },
            { label: 'Spat- & Tetraedervolumen', latex: 'V_{\\text{Spat}} = |(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}|,\\quad V_{\\text{Tetr.}} = \\frac{1}{6}V_{\\text{Spat}}' },
          ],
        },
        musterbeispiel: {
          title: 'Dreiecksfläche mit dem Kreuzprodukt',
          task: 'Berechne die Fläche des Dreiecks $A(0|0|0)$, $B(2|1|0)$, $C(0|2|3)$.',
          steps: [
            {
              title: 'Kreuzprodukt bilden',
              explanation: '$\\vec{u}=(2;1;0)^T$, $\\vec{v}=(0;2;3)^T$.',
              math: '\\vec{u}\\times\\vec{v} = \\begin{pmatrix}3\\\\-6\\\\4\\end{pmatrix}',
            },
            {
              title: 'Halben Betrag berechnen',
              explanation: '$\\sqrt{9+36+16} = \\sqrt{61}$.',
              math: 'A_{\\triangle} = \\frac{1}{2}\\sqrt{61} \\approx 3{,}91\\,\\text{FE}',
            },
          ],
          result: '$A_{\\triangle} = \\frac{\\sqrt{61}}{2} \\approx 3{,}91\\,\\text{FE}$.',
        },
        drills: [
          {
            id: 'd-8-1-a',
            mode: 'ohne-hilfsmittel',
            title: 'Skalar- und Kreuzprodukt berechnen',
            prompt: 'Berechne für $\\vec{a}=(1;2;0)^T$ und $\\vec{b}=(0;3;4)^T$ ohne Hilfsmittel $\\vec{a}\\cdot\\vec{b}$ und $\\vec{a}\\times\\vec{b}$.',
            steps: [
              {
                title: 'Produkte berechnen',
                explanation: 'Direkt in die Formeln einsetzen.',
                math: '\\vec{a}\\cdot\\vec{b} = 6,\\qquad \\vec{a}\\times\\vec{b} = \\begin{pmatrix}8\\\\-4\\\\3\\end{pmatrix}',
              },
            ],
            finalAnswer: 'Skalarprodukt $= 6$; Kreuzprodukt $= (8; -4; 3)^T$.',
          },
          {
            id: 'd-8-1-b',
            mode: 'mit-hilfsmitteln',
            title: 'Pyramiden-Volumen (Spatprodukt)',
            prompt: 'Eine dreiseitige Pyramide wird von $\\vec{a}=(2;0;0)^T$, $\\vec{b}=(0;3;0)^T$ und $\\vec{c}=(1;1;6)^T$ aufgespannt. Berechne ihr Volumen.',
            steps: [
              {
                title: 'Spatprodukt / 6',
                explanation: '$\\vec{a}\\times\\vec{b} = (0;0;6)^T$.',
                math: 'V = \\frac{1}{6}|(0;0;6)\\cdot(1;1;6)| = \\frac{36}{6} = 6\\,\\text{VE}',
              },
            ],
            finalAnswer: '$V = 6\\,\\text{VE}$.',
            relatedQuestionId: 'q-geo-4',
          },
        ],
        zusatzaufgabe: {
          id: 'z-8-1',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Kontrollprobe Kreuzprodukt',
          prompt: 'Wie prüfst du in 5 Sekunden, ob dein Kreuzprodukt $\\vec{n}=(8;-4;3)^T$ zu $\\vec{a}=(1;2;0)^T$ und $\\vec{b}=(0;3;4)^T$ stimmt?',
          steps: [
            {
              title: 'Beide Skalarprodukte müssen 0 sein',
              explanation: '$\\vec{n}\\cdot\\vec{a}=8-8+0=0\\;\\checkmark$, $\\vec{n}\\cdot\\vec{b}=0-12+12=0\\;\\checkmark$.',
            },
          ],
          finalAnswer: 'Probe über $\\vec{n}\\cdot\\vec{a}=0$ und $\\vec{n}\\cdot\\vec{b}=0$.',
        },
      },
      {
        id: 'lb-8-2',
        lbId: 'lb-8',
        stepCode: '8.2',
        title: 'Orthogonalitätsbedingung & Normalenvektor',
        subtitle: 'Nachweis rechter Winkel und Aufstellen von Normalenvektoren',
        relatedTopicId: 'geo-2',
        relatedQuestionIds: ['q-geo-2'],
        kurzCheck: [
          {
            id: 'kc-8-2-1',
            question: 'Wann stehen zwei Vektoren $\\vec{u}, \\vec{v}$ (beide $\\neq \\vec{0}$) orthogonal aufeinander?',
            expectedAnswer: 'Genau dann, wenn $\\vec{u}\\cdot\\vec{v} = 0$.',
            feedback: 'Weil $\\cos(90^\\circ) = 0$ gilt!',
          },
        ],
        erklaerung: {
          kern:
            'Das Skalarprodukt ist der zentrale Orthogonalitätstest: $\\vec{u}\\perp\\vec{v} \\iff \\vec{u}\\cdot\\vec{v}=0$. Ein Normalenvektor $\\vec{n}$ einer Ebene steht senkrecht auf allen Spannvektoren der Ebene.',
          herleitung:
            'Aus $\\vec{n}\\cdot\\vec{u}=0$ und $\\vec{n}\\cdot\\vec{v}=0$ lässt sich $\\vec{n}$ entweder per Kreuzprodukt oder durch ein LGS mit freier Wahl einer Komponente bestimmen.',
          notwendigVsHinreichend:
            'Für zwei von $\\vec{0}$ verschiedene Vektoren ist $\\vec{u}\\cdot\\vec{v}=0$ notwendig und hinreichend für Orthogonalität.',
          fehlerquellen: [
            'Bei der Koordinatenform $ax+by+cz=d$ versehentlich $d$ mit in den Normalenvektor schreiben!',
          ],
          formulas: [
            { label: 'Orthogonalität', latex: '\\vec{u} \\perp \\vec{v} \\iff \\vec{u}\\cdot\\vec{v} = 0' },
          ],
        },
        musterbeispiel: {
          title: 'Parameter für rechten Winkel bestimmen',
          task: 'Für welches $t \\in \\mathbb{R}$ sind $\\vec{u}=(t; -2; 3)^T$ und $\\vec{v}=(2; t+1; 4)^T$ orthogonal?',
          steps: [
            {
              title: 'Skalarprodukt = 0',
              explanation: 'Klammern sauber auflösen.',
              math: '2t - 2(t+1) + 12 = 0 \\implies 10 = 0\\text{ (keine Lösung!)}',
            },
          ],
          result: 'Es existiert kein $t \\in \\mathbb{R}$, für das $\\vec{u} \\perp \\vec{v}$.',
        },
        drills: [
          {
            id: 'd-8-2-a',
            mode: 'ohne-hilfsmittel',
            title: 'Orthogonalitätsparameter',
            prompt: 'Bestimme $t$ so, dass $\\vec{a}=(2; t; -1)^T$ und $\\vec{b}=(3; -1; t)^T$ senkrecht aufeinander stehen.',
            steps: [
              {
                title: 'Gleichung lösen',
                explanation: '$6 - t - t = 0$.',
                math: '6 - 2t = 0 \\implies t = 3',
              },
            ],
            finalAnswer: '$t = 3$.',
            relatedQuestionId: 'q-geo-2',
          },
          {
            id: 'd-8-2-b',
            mode: 'mit-hilfsmitteln',
            title: 'Normalenvektor einer Ebene ablesen',
            prompt: 'Gib einen normierten Normalenvektor der Ebene $E:\\;2x - y + 2z = 9$ an.',
            steps: [
              {
                title: 'Betrag & Normieren',
                explanation: '$|\\vec{n}| = \\sqrt{4+1+4} = 3$.',
                math: '\\vec{n}_0 = \\frac{1}{3}\\begin{pmatrix}2\\\\-1\\\\2\\end{pmatrix}',
              },
            ],
            finalAnswer: '$\\vec{n}_0 = \\frac{1}{3}(2; -1; 2)^T$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-8-2',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Rechtwinkliges Dreieck',
          prompt: 'Prüfe, ob das Dreieck $A(0|0|0)$, $B(3|0|0)$, $C(0|4|0)$ bei $A$ rechtwinklig ist.',
          steps: [
            {
              title: 'Skalarprodukt',
              explanation: '$\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = (3;0;0)\\cdot(0;4;0) = 0$.',
            },
          ],
          finalAnswer: 'Ja, rechter Winkel bei $A$.',
        },
      },
      {
        id: 'lb-8-3',
        lbId: 'lb-8',
        stepCode: '8.3',
        title: 'Hesse\'sche Normalenform (HNF)',
        subtitle: 'Normierte Normalenform für Geraden in der Ebene und Ebenen im Raum',
        relatedTopicId: 'geo-5',
        relatedQuestionIds: ['q-geo-5'],
        kurzCheck: [
          {
            id: 'kc-8-3-1',
            question: 'Was ist der einzige Unterschied zwischen der normalen Koordinatenform und der HNF?',
            expectedAnswer: 'In der HNF ist alles auf eine Seite gebracht ($=0$) und durch den Betrag $|\\vec{n}|$ des Normalenvektors geteilt.',
            feedback: 'Dadurch ergibt das Einsetzen eines beliebigen Punktes $P$ in die HNF sofort seinen vorzeichenbehafteten Abstand zur Ebene!',
          },
        ],
        erklaerung: {
          kern:
            'Die Hesse\'sche Normalenform (HNF) lautet $\\frac{n_1x + n_2y + n_3z - d}{|\\vec{n}|} = 0$ (bzw. im $\\mathbb{R}^2$ für Geraden analog $\\frac{n_1x+n_2y-d}{|\\vec{n}|}=0$). Sie macht die Abstandsbestimmung Punkt–Ebene und Punkt–Gerade (2D) zum Einzeiler!',
          herleitung:
            'Der Vektor $\\vec{x}-\\vec{p}$ wird senkrecht auf den Einheitsnormalenvektor $\\vec{n}_0$ projiziert: $d(P,E) = |(\\vec{x}_P - \\vec{p})\\cdot\\vec{n}_0|$.',
          notwendigVsHinreichend:
            'Das Vorzeichen des HNF-Werts vor den Betragsstrichen verrät, ob zwei Punkte auf derselben oder auf verschiedenen Seiten der Ebene liegen!',
          fehlerquellen: [
            'Die Konstante $d$ auf der rechten Seite lassen statt $-d$ zu rechnen.',
            'Die Betragsstriche beim Abstand vergessen (Abstand ist niemals negativ!).',
          ],
          formulas: [
            { label: 'HNF (Ebene)', latex: '\\frac{n_1x + n_2y + n_3z - d}{\\sqrt{n_1^2 + n_2^2 + n_3^2}} = 0' },
            { label: 'Abstand Punkt – Ebene', latex: 'd(P, E) = \\frac{|n_1p_1 + n_2p_2 + n_3p_3 - d|}{\\sqrt{n_1^2 + n_2^2 + n_3^2}}' },
          ],
        },
        musterbeispiel: {
          title: 'Abstand Punkt – Ebene mit der HNF',
          task: 'Bestimme den Abstand von $P(4\\mid -1\\mid 2)$ zur Ebene $E:\\;2x - 2y + z = 3$.',
          steps: [
            {
              title: 'HNF aufstellen',
              explanation: '$|\\vec{n}| = \\sqrt{4+4+1} = 3$.',
              math: 'd(P,E) = \\frac{|2(4) - 2(-1) + 1(2) - 3|}{3} = \\frac{|8 + 2 + 2 - 3|}{3} = \\frac{9}{3} = 3',
            },
          ],
          result: '$d(P, E) = 3\\,\\text{LE}$.',
        },
        drills: [
          {
            id: 'd-8-3-a',
            mode: 'ohne-hilfsmittel',
            title: 'HNF-Abstand ohne Hilfsmittel',
            prompt: 'Berechne den Abstand von $P(1|2|3)$ zu $E:\\;x + 2y + 2z = 2$.',
            steps: [
              {
                title: 'Einsetzen',
                explanation: '$|\\vec{n}| = \\sqrt{1+4+4}=3$.',
                math: 'd(P,E) = \\frac{|1 + 4 + 6 - 2|}{3} = \\frac{9}{3} = 3',
              },
            ],
            finalAnswer: '$d(P, E) = 3\\,\\text{LE}$.',
            relatedQuestionId: 'q-geo-5',
          },
          {
            id: 'd-8-3-b',
            mode: 'mit-hilfsmitteln',
            title: 'HNF für eine Gerade in der Ebene (2D)',
            prompt: 'Berechne den Abstand des Punktes $P(5|1)$ zur Geraden $g:\\;3x + 4y = 4$ mithilfe der 2D-HNF.',
            steps: [
              {
                title: '2D-HNF',
                explanation: '$|\\vec{n}| = \\sqrt{9+16}=5$.',
                math: 'd(P,g) = \\frac{|3(5)+4(1)-4|}{5} = \\frac{15}{5} = 3',
              },
            ],
            finalAnswer: '$d(P, g) = 3\\,\\text{LE}$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-8-3',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Dieselbe Seite?',
          prompt: 'Liegen $A(0|0|0)$ und $B(0|0|5)$ auf derselben Seite von $E:\\;z = 2$?',
          steps: [
            {
              title: 'Vorzeichen in z - 2',
              explanation: '$A: 0 - 2 = -2 < 0$; $B: 5 - 2 = +3 > 0$.',
            },
          ],
          finalAnswer: 'Nein, sie liegen auf verschiedenen Seiten von $E$.',
        },
      },
      {
        id: 'lb-8-4',
        lbId: 'lb-8',
        stepCode: '8.4',
        title: 'Schnittwinkel im Raum',
        subtitle: 'Gerade–Gerade, Gerade–Ebene (sin!) und Ebene–Ebene',
        relatedTopicId: 'geo-5',
        relatedQuestionIds: ['q-geo-5'],
        kurzCheck: [
          {
            id: 'kc-8-4-1',
            question: 'Welche Winkelfunktion nutzt man beim Schnittwinkel zwischen Gerade und Ebene?',
            options: [
              { id: 'a', label: '$\\cos(\\alpha)$' },
              { id: 'b', label: '$\\sin(\\alpha)$' },
            ],
            correctOptionId: 'b',
            expectedAnswer: '$\\sin(\\alpha)$ (wegen des Normalenvektors!).',
            feedback: 'Der Winkel zwischen $\\vec{u}$ und $\\vec{n}$ ist das Komplement $90^\\circ - \\alpha$, und $\\cos(90^\\circ - \\alpha) = \\sin(\\alpha)$!',
          },
        ],
        erklaerung: {
          kern:
            'Schnittwinkel liegen immer zwischen $0^\\circ$ und $90^\\circ$ — deshalb stehen im Zähler stets Betragsstriche! Gerade–Gerade und Ebene–Ebene nutzen $\\cos\\alpha$; Gerade–Ebene nutzt $\\sin\\alpha$.',
          herleitung:
            'Bei Gerade–Ebene misst man eigentlich gegen den Normalenvektor $\\vec{n}$, der senkrecht auf der Ebene steht. Daher gilt $\\alpha = 90^\\circ - \\angle(\\vec{u},\\vec{n}) \\implies \\sin\\alpha = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}$.',
          notwendigVsHinreichend:
            'Für zwei Vektoren ohne Schnittwinkel-Konvention (z. B. Innenwinkel im Dreieck!) dürfen KEINE Betragsstriche stehen, da sonst stumpfe Winkel $> 90^\\circ$ abgeschnitten werden!',
          fehlerquellen: [
            'Bei Gerade–Ebene $\\cos$ statt $\\sin$ verwenden.',
            'Den Taschenrechner auf RAD statt DEG stehen lassen.',
          ],
          formulas: [
            { label: 'Gerade – Gerade', latex: '\\cos\\alpha = \\frac{|\\vec{u}_1\\cdot\\vec{u}_2|}{|\\vec{u}_1|\\,|\\vec{u}_2|}' },
            { label: 'Gerade – Ebene (Achtung: sin!)', latex: '\\sin\\alpha = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}|\\,|\\vec{n}|}' },
            { label: 'Ebene – Ebene', latex: '\\cos\\alpha = \\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|}' },
          ],
        },
        musterbeispiel: {
          title: 'Schnittwinkel Gerade – Ebene',
          task: 'Berechne den Schnittwinkel zwischen $g$ mit $\\vec{u}=(1;0;1)^T$ und $E$ mit $\\vec{n}=(0;0;1)^T$.',
          steps: [
            {
              title: 'Sinusformel anwenden',
              explanation: '$\\vec{u}\\cdot\\vec{n}=1$, $|\\vec{u}|=\\sqrt{2}$, $|\\vec{n}|=1$.',
              math: '\\sin\\alpha = \\frac{1}{\\sqrt{2}} \\implies \\alpha = 45^\\circ',
            },
          ],
          result: '$\\alpha = 45^\\circ$.',
        },
        drills: [
          {
            id: 'd-8-4-a',
            mode: 'ohne-hilfsmittel',
            title: 'Spezielle Winkel exakt erkennen',
            prompt: 'Berechne ohne Hilfsmittel den Schnittwinkel zwischen zwei Ebenen mit $\\vec{n}_1=(1;0;0)^T$ und $\\vec{n}_2=(1;\\sqrt{3};0)^T$.',
            steps: [
              {
                title: 'Kosinusformel',
                explanation: '$|\\vec{n}_2| = \\sqrt{1+3} = 2$.',
                math: '\\cos\\alpha = \\frac{1}{1\\cdot 2} = \\frac{1}{2} \\implies \\alpha = 60^\\circ',
              },
            ],
            finalAnswer: '$\\alpha = 60^\\circ$.',
          },
          {
            id: 'd-8-4-b',
            mode: 'mit-hilfsmitteln',
            title: 'Schnittwinkel Gerade – Ebene (CAS)',
            prompt: 'Berechne mit CAS (DEG!) den Schnittwinkel von $g:\\;\\vec{u}=(2;-1;2)^T$ mit $E:\\;x + y + z = 5$.',
            steps: [
              {
                title: 'Einsetzen',
                explanation: '$|\\vec{u}\\cdot\\vec{n}| = |2-1+2| = 3$, $|\\vec{u}|=3$, $|\\vec{n}|=\\sqrt{3}$.',
                math: '\\sin\\alpha = \\frac{3}{3\\sqrt{3}} = \\frac{1}{\\sqrt{3}} \\implies \\alpha \\approx 35{,}3^\\circ',
              },
            ],
            finalAnswer: '$\\alpha \\approx 35{,}3^\\circ$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-8-4',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Innenwinkel vs. Schnittwinkel',
          prompt: 'Zwei Vektoren $\\vec{a}=(1;0;0)^T$ und $\\vec{b}=(-1;0;0)^T$ schließen welchen Winkel ein? Und warum ist der Schnittwinkel zweier Geraden damit trotzdem $0^\\circ$?',
          steps: [
            {
              title: 'Unterscheidung',
              explanation: 'Ohne Betrag: $\\cos\\gamma = -1 \\implies 180^\\circ$ (entgegengesetzt). Mit Betrag: $\\cos\\alpha = 1 \\implies 0^\\circ$ (parallel/identisch).',
            },
          ],
          finalAnswer: 'Vektorwinkel $180^\\circ$, Geraden-Schnittwinkel $0^\\circ$.',
        },
      },
      {
        id: 'lb-8-5',
        lbId: 'lb-8',
        stepCode: '8.5',
        title: 'Alle 6 Abstände im Raum',
        subtitle: 'Punkt–Punkt, Punkt–Gerade, Punkt–Ebene, Gerade–Ebene, Gerade–Gerade (inkl. windschief), Ebene–Ebene',
        relatedTopicId: 'geo-5',
        relatedQuestionIds: ['q-geo-5b', 'iqb-2026-agla2-2-1'],
        kurzCheck: [
          {
            id: 'kc-8-5-1',
            question: 'Wie reduziert man den Abstand zweier paralleler Ebenen $E_1 \\parallel E_2$ bzw. einer parallelen Gerade $g \\parallel E$?',
            expectedAnswer: 'Man wählt einen beliebigen Punkt auf $E_1$ (bzw. $g$) und berechnet seinen Abstand zu $E_2$ (bzw. $E$) per HNF!',
            feedback: 'Sobald eine Lagebeziehung „schneidet sich“ ergibt, ist der Abstand sofort $0$!',
          },
        ],
        erklaerung: {
          kern:
            'Alle 6 Abstandsprobleme lassen sich systematisch lösen: (1) P–P: $|\\overrightarrow{PQ}|$, (2) P–E: HNF, (3) g–E (parallel): Punkt aus g zu E per HNF, (4) E–E (parallel): Punkt aus E₁ zu E₂ per HNF, (5) P–g: Kreuzproduktformel $\\frac{|\\overrightarrow{AP}\\times\\vec{u}|}{|\\vec{u}|}$ oder Hilfsebene, (6) g–h (windschief): gemeinsamer Normalenvektor $\\vec{n}=\\vec{u}_1\\times\\vec{u}_2$, dann $d = \\frac{|(\\vec{p}_2-\\vec{p}_1)\\cdot\\vec{n}|}{|\\vec{n}|}$.',
          herleitung:
            'Die Formel für windschiefe Geraden projiziert den Verbindungsvektor der Stützpunkte $\\vec{p}_2-\\vec{p}_1$ senkrecht auf die gemeinsame Normale $\\vec{n}_0$ — sie ist geometrisch identisch mit dem HNF-Abstand einer parallelen Hilfsebene.',
          notwendigVsHinreichend:
            'Bei g–h immer zuerst prüfen, ob sie windschief sind! Für parallele Geraden ist $\\vec{u}_1\\times\\vec{u}_2 = \\vec{0}$ (dann stattdessen P–g nutzen!).',
          fehlerquellen: [
            'Windschiefe-Formel auf parallele Geraden anwenden (Division durch $|\\vec{0}|=0$!).',
          ],
          formulas: [
            { label: 'Punkt – Gerade', latex: 'd(P,g) = \\frac{|\\overrightarrow{AP}\\times\\vec{u}|}{|\\vec{u}|}' },
            { label: 'Windschiefe Geraden', latex: 'd(g,h) = \\frac{|(\\vec{p}_2-\\vec{p}_1)\\cdot(\\vec{u}_1\\times\\vec{u}_2)|}{|\\vec{u}_1\\times\\vec{u}_2|}' },
          ],
        },
        musterbeispiel: {
          title: 'Abstand windschiefer Geraden',
          task: 'Berechne $d(g,h)$ für $g:\\;\\vec{x}=(0;0;0)^T + r(1;0;0)^T$ und $h:\\;\\vec{x}=(2;3;4)^T + s(0;1;0)^T$.',
          steps: [
            {
              title: 'Gemeinsame Normale',
              explanation: '$\\vec{u}_1\\times\\vec{u}_2 = (0;0;1)^T$.',
              math: 'd(g,h) = \\frac{|(2;3;4)\\cdot(0;0;1)|}{1} = 4',
            },
          ],
          result: '$d(g, h) = 4\\,\\text{LE}$.',
        },
        drills: [
          {
            id: 'd-8-5-a',
            mode: 'ohne-hilfsmittel',
            title: 'Punkt – Gerade berechnen',
            prompt: 'Berechne ohne Hilfsmittel den Abstand von $P(1|3|0)$ zur $x$-Achse ($g:\\;\\vec{x}=r(1;0;0)^T$).',
            steps: [
              {
                title: 'Kreuzproduktformel',
                explanation: '$\\overrightarrow{AP}\\times\\vec{u} = (1;3;0)^T\\times(1;0;0)^T = (0;0;-3)^T$.',
                math: 'd(P,g) = \\frac{|(0;0;-3)|}{1} = 3',
              },
            ],
            finalAnswer: '$d(P, g) = 3\\,\\text{LE}$.',
          },
          {
            id: 'd-8-5-b',
            mode: 'mit-hilfsmitteln',
            title: 'Windschiefe Geraden (CAS)',
            prompt: 'Berechne $d(g,h)$ für $g:\\;\\vec{x}=(1;0;2)^T + r(1;1;0)^T$ und $h:\\;\\vec{x}=(0;2;0)^T + s(0;1;1)^T$.',
            steps: [
              {
                title: 'Normalenvektor & Projektion',
                explanation: '$\\vec{n} = (1;1;0)^T\\times(0;1;1)^T = (1;-1;1)^T$, $|\\vec{n}|=\\sqrt{3}$. $\\vec{p}_2-\\vec{p}_1=(-1;2;-2)^T$.',
                math: 'd = \\frac{|-1 - 2 - 2|}{\\sqrt{3}} = \\frac{5}{\\sqrt{3}} \\approx 2{,}89',
              },
            ],
            finalAnswer: '$d(g, h) = \\frac{5}{\\sqrt{3}} \\approx 2{,}89\\,\\text{LE}$.',
            relatedQuestionId: 'q-geo-5b',
          },
        ],
        zusatzaufgabe: {
          id: 'z-8-5',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Parallele Ebenen',
          prompt: 'Bestimme den Abstand zwischen $E_1:\\;2x - 2y + z = 1$ und $E_2:\\;2x - 2y + z = 10$.',
          steps: [
            {
              title: 'Punkt aus E₁ in HNF von E₂',
              explanation: 'Kurzform: $\\frac{|d_2 - d_1|}{|\\vec{n}|}$ (nur bei gleichem $\\vec{n}$!).',
              math: 'd = \\frac{|10 - 1|}{\\sqrt{4+4+1}} = \\frac{9}{3} = 3',
            },
          ],
          finalAnswer: '$d(E_1, E_2) = 3\\,\\text{LE}$.',
        },
      },
    ],
  },
  {
    id: 'lb-9',
    code: 'LB 9',
    title: 'Weitere Anwendungen',
    hoursLabel: '21 Ustd.',
    isOptional: false,
    area: 'vernetzung',
    shortDescription:
      'Vernetzender Abschluss: optimale Abstände/Winkel, Spiegelung an Ebenen, begrenzte/unbegrenzte Flächen, Dichtefunktion & Scharen/Ortskurven.',
    steps: [
      {
        id: 'lb-9-1',
        lbId: 'lb-9',
        stepCode: '9.1',
        title: 'Minimale & maximale Entfernungen und Winkel',
        subtitle: 'Optimierung in Ebene und Raum (Verknüpfung von Analysis & Geometrie)',
        relatedTopicId: 'ana-2',
        kurzCheck: [
          {
            id: 'kc-9-1-1',
            question: 'Welcher Rechentrick erspart dir beim Minimieren eines Abstands $d(t) = \\sqrt{q(t)}$ die Wurzelableitung?',
            expectedAnswer: 'Man minimiert das Abstandsquadrat $q(t) = (d(t))^2$, da die Wurzel streng monoton steigt!',
            feedback: 'Ein echtes Zeitspar-Wunder im Abitur: Minimum von $d(t)$ und $d(t)^2$ liegen stets an derselben Stelle $t_0$!',
          },
        ],
        erklaerung: {
          kern:
            'Bewegt sich ein Punkt entlang einer Geraden oder eines Graphen, beschreibt der Abstand zu einem festen Punkt eine Funktion $d(t)$. Über Differentialrechnung ($d^2\'(t)=0$) oder Orthogonalität ($\\overrightarrow{PQ(t)}\\cdot\\vec{u}=0$) findet man die kürzeste Entfernung.',
          herleitung:
            'Zwei Methoden führen zum selben Ergebnis: (1) Analysis: $f(t) = |\\overrightarrow{PQ(t)}|^2$ minimieren. (2) Geometrie: Skalarprodukt $\\overrightarrow{PQ(t)}\\cdot\\vec{u} = 0$ (Lotfußpunkt).',
          notwendigVsHinreichend:
            'Bei begrenzten Flug-/Bewegungsintervallen $[t_1; t_2]$ immer auch die Randpunkte prüfen!',
          fehlerquellen: [
            'Am Ende vergessen, aus $d_{\\min}^2$ wieder die Wurzel zu ziehen!',
          ],
          formulas: [
            { label: 'Abstandsquadrat minimieren', latex: 'q(t) = |\\overrightarrow{PQ(t)}|^2 \\to \\min \\implies d_{\\min} = \\sqrt{q(t_{\\min})}' },
          ],
        },
        musterbeispiel: {
          title: 'Kürzester Abstand eines Punktes zur Parabel',
          task: 'Welcher Punkt auf $f(x) = x^2$ liegt am nächsten zu $P(0\\mid 1{,}5)$?',
          steps: [
            {
              title: 'Abstandsquadrat aufstellen',
              explanation: '$Q(x|x^2)$.',
              math: 'q(x) = x^2 + (x^2 - 1{,}5)^2 = x^4 - 2x^2 + 2{,}25',
            },
            {
              title: 'Extremum bestimmen',
              explanation: '$q\'(x) = 4x^3 - 4x = 4x(x^2-1) = 0 \\implies x \\in \\{-1, 0, 1\\}$.',
              math: 'q(\\pm 1) = 1{,}25 < q(0) = 2{,}25 \\implies d_{\\min} = \\sqrt{1{,}25} \\approx 1{,}12',
            },
          ],
          result: 'Die Punkte $(\\pm 1\\mid 1)$ haben minimalen Abstand $\\frac{\\sqrt{5}}{2} \\approx 1{,}12$.',
        },
        drills: [
          {
            id: 'd-9-1-a',
            mode: 'ohne-hilfsmittel',
            title: 'Minimaler Abstand auf einer Geraden',
            prompt: 'Ein Flugzeug fliegt auf $g:\\;\\vec{x}=(2;0;0)^T + t(1;1;0)^T$ ($t \\ge 0$). Wann ist es dem Ursprung $O$ am nächsten?',
            steps: [
              {
                title: 'Abstandsquadrat / Orthogonalität',
                explanation: '$(2+t; t; 0)\\cdot(1;1;0) = 0 \\implies 2 + 2t = 0 \\implies t = -1$. Achtung: $t \\ge 0$!',
                math: 't = -1 \\notin [0;\\infty) \\implies \\text{Randpunkt } t = 0,\\; d_{\\min} = 2',
              },
            ],
            finalAnswer: 'Für $t = 0$ (Randpunkt des Definitionsbereichs), minimaler Abstand $2$.',
          },
          {
            id: 'd-9-1-b',
            mode: 'mit-hilfsmitteln',
            title: 'Maximaler Winkel im CAS',
            prompt: 'Eine Kamera im Punkt $(0|0|0)$ verfolgt ein Objekt auf $x = 4$ mit Höhe $y \\in [0; 4]$. Für welches $y$ ist die Steigung/der Höhenwinkel $\\alpha(y)=\\arctan(y/4)$ maximal?',
            steps: [
              {
                title: 'Monotonie beachten',
                explanation: '$\\arctan$ ist streng monoton steigend.',
                math: '\\alpha_{\\max} = \\arctan(4/4) = 45^\\circ\\text{ bei } y = 4',
              },
            ],
            finalAnswer: 'Maximaler Winkel $45^\\circ$ bei $y = 4$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-9-1',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Wurzel nicht vergessen',
          prompt: 'Wenn das Minimum von $q(t)=d(t)^2$ gleich $9$ ist, wie groß ist der minimale Abstand $d_{\\min}$?',
          steps: [
            {
              title: 'Wurzel ziehen',
              explanation: '$d_{\\min} = \\sqrt{9}$.',
              math: 'd_{\\min} = 3',
            },
          ],
          finalAnswer: '$3\\,\\text{LE}$.',
        },
      },
      {
        id: 'lb-9-2',
        lbId: 'lb-9',
        stepCode: '9.2',
        title: 'Spiegelung eines Punktes an einer Ebene',
        subtitle: 'Lotgerade, Lotfußpunkt $F$ und Spiegelpunkt $P\'$',
        relatedTopicId: 'geo-4',
        relatedQuestionIds: ['q-geo-4b'],
        kurzCheck: [
          {
            id: 'kc-9-2-1',
            question: 'Wenn $F$ der Lotfußpunkt von $P$ auf $E$ ist, wie erhältst du den Spiegelpunkt $P\'$ aus $P$ und $F$?',
            expectedAnswer: '$\\vec{p}\' = \\vec{p} + 2\\overrightarrow{PF} = 2\\vec{f} - \\vec{p}$.',
            feedback: 'Du läufst den Vektor $\\overrightarrow{PF}$ einfach ein zweites Mal weiter!',
          },
        ],
        erklaerung: {
          kern:
            'Um einen Punkt $P$ an einer Ebene $E$ zu spiegeln, stellst du die Lotgerade $l:\\;\\vec{x}=\\vec{p}+t\\vec{n}$ auf, schneidest sie mit $E$ (liefert den Lotfußpunkt $F$ mit Parameter $t_F$) und setzt $2t_F$ in $l$ ein, um $P\'$ direkt zu erhalten.',
          herleitung:
            'Wegen $\\vec{f} = \\vec{p} + t_F\\vec{n}$ liegt $P\'$ symmetrisch jenseits von $E$ bei $\\vec{p}\' = \\vec{p} + 2t_F\\vec{n}$.',
          notwendigVsHinreichend:
            'Kontrollprobe: Der Mittelpunkt $M_{PP\'}$ muss auf $E$ liegen, und $\\overrightarrow{PP\'}$ muss kollinear zu $\\vec{n}$ sein!',
          fehlerquellen: [
            'Bei $P\'$ nur $t_F$ statt $2t_F$ in die Lotgerade einsetzen (liefert dann nur den Lotfußpunkt $F$!).',
          ],
          formulas: [
            { label: 'Lotgerade & Spiegelpunkt', latex: 'l:\\;\\vec{x} = \\vec{p} + t\\vec{n},\\qquad \\vec{p}\' = \\vec{p} + 2t_F\\vec{n} = 2\\vec{f} - \\vec{p}' },
          ],
        },
        musterbeispiel: {
          title: 'Spiegelung an einer schrägen Ebene',
          task: 'Spiegele $P(3\\mid 1\\mid 4)$ an $E:\\;x + y + z = 2$.',
          steps: [
            {
              title: 'Lotgerade mit E schneiden',
              explanation: '$l:\\;\\vec{x}=(3;1;4)^T + t(1;1;1)^T$.',
              math: '(3+t)+(1+t)+(4+t)=2 \\implies 8 + 3t = 2 \\implies t_F = -2',
            },
            {
              title: 'Spiegelpunkt mit 2·t_F',
              explanation: '$2t_F = -4$.',
              math: '\\vec{p}\' = (3;1;4)^T - 4(1;1;1)^T = (-1;-3;0)^T',
            },
          ],
          result: '$F(1|-1|2)$ und $P\'(-1\\mid -3\\mid 0)$.',
        },
        drills: [
          {
            id: 'd-9-2-a',
            mode: 'ohne-hilfsmittel',
            title: 'Punkt an Ebene spiegeln',
            prompt: 'Spiegele ohne Hilfsmittel $P(2|1|5)$ an der Ebene $E:\\;z = 2$.',
            steps: [
              {
                title: 'Abstand zur Ebene doppelt abziehen',
                explanation: 'Abstand in $z$ ist $5 - 2 = 3$.',
                math: 'P\'(2\\mid 1\\mid 2 - 3) = P\'(2\\mid 1\\mid -1)',
              },
            ],
            finalAnswer: '$P\'(2\\mid 1\\mid -1)$.',
            relatedQuestionId: 'q-geo-4b',
          },
          {
            id: 'd-9-2-b',
            mode: 'mit-hilfsmitteln',
            title: 'Spiegelpunkt & Kontrollprobe',
            prompt: 'Spiegele $P(1|4|2)$ an $E:\\;2x - y + 2z = 11$ und führe die Mittelpunktprobe durch.',
            steps: [
              {
                title: 'Lotgerade & t_F',
                explanation: '$2(1+2t)-(4-t)+2(2+2t)=11 \\implies 9t + 2 = 11 \\implies t_F = 1$.',
                math: '\\vec{p}\' = (1;4;2)^T + 2(2;-1;2)^T = (5;2;6)^T',
              },
              {
                title: 'Probe',
                explanation: '$M_{PP\'}(3|3|4)$ in $E$: $6-3+8=11\\;\\checkmark$.',
              },
            ],
            finalAnswer: '$P\'(5\\mid 2\\mid 6)$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-9-2',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Spiegelpunkt bekannt, Ebene gesucht',
          prompt: 'Wie findest du die Symmetrieebene $E$, wenn $P(0|0|0)$ auf $P\'(2|4|0)$ gespiegelt wurde?',
          steps: [
            {
              title: 'Normalenvektor & Mittelpunkt',
              explanation: '$\\vec{n}=\\overrightarrow{PP\'}=(2;4;0)^T$, Mittelpunkt $M(1|2|0)$.',
              math: 'E:\\;x + 2y = 5',
            },
          ],
          finalAnswer: '$E:\\;x + 2y = 5$.',
        },
      },
      {
        id: 'lb-9-3',
        lbId: 'lb-9',
        stepCode: '9.3',
        title: 'Begrenzte & unbegrenzte Flächen und Volumina',
        subtitle: 'Elementargeometrie, Vektorprodukt, Integralrechnung & uneigentliche Integrale',
        relatedTopicId: 'ana-5',
        relatedQuestionIds: ['q-ana-5a'],
        kurzCheck: [
          {
            id: 'kc-9-3-1',
            question: 'Wie definiert man ein uneigentliches Integral $\\int_1^\\infty f(x)\\,dx$ sauber auf LK-Niveau?',
            expectedAnswer: 'Als Grenzwert eines bestimmten Integrals: $\\lim_{u \\to \\infty} \\int_1^u f(x)\\,dx$ (existiert genau dann, wenn der Grenzwert endlich ist).',
            feedback: 'Niemals $\\infty$ direkt in eine Stammfunktion einsetzen — immer zuerst bis $u$ integrieren, dann $\\lim_{u\\to\\infty}$ bilden!',
          },
        ],
        erklaerung: {
          kern:
            'Dieses Vernetzungsthema kombiniert alle Flächen- und Volumenwerkzeuge: elementargeometrische Formeln, Vektor-/Spatprodukt (LB 8), bestimmte Integrale (LB 5) sowie uneigentliche Integrale über unbegrenzte Bereiche.',
          herleitung:
            'Für $f(x) = \\frac{1}{x^p}$ auf $[1; \\infty)$ gilt: Das uneigentliche Integral konvergiert genau dann, wenn $p > 1$ (für $p \\le 1$ divergiert es gegen $+\\infty$).',
          notwendigVsHinreichend:
            '$\\lim_{x\\to\\infty} f(x) = 0$ ist für die Konvergenz einer unbegrenzten Fläche NOTWENDIG, aber NICHT hinreichend (Gegenbeispiel: $\\frac{1}{x}$)!',
          fehlerquellen: [
            'Aus $\\lim_{x\\to\\infty} f(x) = 0$ vorschnell schließen, dass die Fläche endlich ist.',
          ],
          formulas: [
            { label: 'Uneigentliches Integral', latex: '\\int_a^{\\infty} f(x)\\,dx = \\lim_{u \\to \\infty} \\int_a^u f(x)\\,dx' },
            { label: 'Konvergenztest $x^{-p}$', latex: '\\int_1^\\infty \\frac{1}{x^p}\\,dx < \\infty \\iff p > 1' },
          ],
        },
        musterbeispiel: {
          title: 'Uneigentliches Integral von 1/x²',
          task: 'Untersuche, ob $\\int_1^\\infty \\frac{1}{x^2}\\,dx$ existiert, und berechne ggf. den Wert.',
          steps: [
            {
              title: 'Bis zur oberen Grenze u integrieren',
              explanation: 'Stammfunktion $-\\frac{1}{x}$.',
              math: '\\int_1^u x^{-2}\\,dx = \\left[-\\frac{1}{x}\\right]_1^u = -\\frac{1}{u} + 1',
            },
            {
              title: 'Grenzwert u → ∞',
              explanation: '$-\\frac{1}{u} \\to 0$.',
              math: '\\lim_{u \\to \\infty}\\left(1 - \\frac{1}{u}\\right) = 1',
            },
          ],
          result: 'Die unbegrenzte Fläche hat den endlichen Inhalt $A = 1\\,\\text{FE}$.',
        },
        drills: [
          {
            id: 'd-9-3-a',
            mode: 'ohne-hilfsmittel',
            title: 'Uneigentliches Integral der e-Funktion',
            prompt: 'Berechne ohne Hilfsmittel $\\int_0^\\infty e^{-2x}\\,dx$.',
            steps: [
              {
                title: 'Grenzwert bilden',
                explanation: 'Stammfunktion $-\\frac{1}{2}e^{-2x}$.',
                math: '\\lim_{u \\to \\infty} \\left[-\\frac{1}{2}e^{-2x}\\right]_0^u = \\lim_{u \\to \\infty}\\left(-\\frac{1}{2}e^{-2u} + \\frac{1}{2}\\right) = \\frac{1}{2}',
              },
            ],
            finalAnswer: '$\\frac{1}{2}\\,\\text{FE}$.',
            relatedQuestionId: 'q-ana-5a',
          },
          {
            id: 'd-9-3-b',
            mode: 'mit-hilfsmitteln',
            title: 'Gegenbeispiel 1/x',
            prompt: 'Zeige rechnerisch, warum $\\int_1^\\infty \\frac{1}{x}\\,dx$ NICHT existiert, obwohl $\\lim_{x\\to\\infty}\\frac{1}{x}=0$ gilt.',
            steps: [
              {
                title: 'Grenzwert des Logarithmus',
                explanation: '$\\int_1^u \\frac{1}{x}\\,dx = \\ln(u) - \\ln(1) = \\ln(u)$.',
                math: '\\lim_{u \\to \\infty} \\ln(u) = +\\infty',
              },
            ],
            finalAnswer: 'Integral divergiert gegen $+\\infty$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-9-3',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Kriterium p > 1',
          prompt: 'Konvergiert $\\int_1^\\infty \\frac{1}{\\sqrt{x}}\\,dx$?',
          steps: [
            {
              title: 'Exponent ablesen',
              explanation: '$\\frac{1}{\\sqrt{x}} = x^{-1/2}$, also $p = \\frac{1}{2} \\le 1$.',
              math: '\\lim_{u\\to\\infty} [2\\sqrt{x}]_1^u = +\\infty',
            },
          ],
          finalAnswer: 'Nein, divergiert gegen $+\\infty$.',
        },
      },
      {
        id: 'lb-9-4',
        lbId: 'lb-9',
        stepCode: '9.4',
        title: 'Dichtefunktion, Wahrscheinlichkeit & Flächeninhalt',
        subtitle: 'Synthese aus Integralrechnung (LB 5) und Normalverteilung (LB 6)',
        relatedTopicId: 'sto-4',
        kurzCheck: [
          {
            id: 'kc-9-4-1',
            question: 'Welche Integralbedingung muss jede beliebige Dichtefunktion $f$ erfüllen?',
            expectedAnswer: '$f(x) \\ge 0$ überall und $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$.',
            feedback: 'Das gilt nicht nur für die Gaußsche Glockenkurve, sondern für jede stetige Wahrscheinlichkeitsdichte!',
          },
        ],
        erklaerung: {
          kern:
            'Wahrscheinlichkeiten stetiger Zufallsgrößen sind stets Flächeninhalte unter einer Dichtefunktion $f(x)$: $P(a \\le X \\le b) = \\int_a^b f(x)\\,dx$. Der Erwartungswert verallgemeinert sich zu $E(X) = \\int_{-\\infty}^\\infty x\\cdot f(x)\\,dx$.',
          herleitung:
            'So lässt sich für jede vorgegebene stückweise Dichtefunktion per Normierungsbedingung $\\int f(x)\\,dx = 1$ ein unbekannter Faktor $k$ bestimmen.',
          notwendigVsHinreichend:
            'Nicht vergessen: Auch $f(x) \\ge 0$ auf dem gesamten Definitionsbereich ist notwendig für eine gültige Dichte!',
          fehlerquellen: [
            'Einen negativen Bereich von $f(x)$ übersehen, obwohl das Integral zufällig $1$ ergibt.',
          ],
          formulas: [
            { label: 'Normierung & Wahrscheinlichkeit', latex: '\\int_{-\\infty}^\\infty f(x)\\,dx = 1,\\qquad P(a\\le X\\le b) = \\int_a^b f(x)\\,dx' },
            { label: 'Stetiger Erwartungswert', latex: 'E(X) = \\int_{-\\infty}^\\infty x\\cdot f(x)\\,dx' },
          ],
        },
        musterbeispiel: {
          title: 'Normierungskonstante einer Dichtefunktion',
          task: 'Bestimme $k > 0$, sodass $f(x) = k\\cdot x$ auf $[0; 2]$ (sonst $0$) eine gültige Dichtefunktion ist, und berechne $P(X \\le 1)$.',
          steps: [
            {
              title: 'Normieren',
              explanation: '$\\int_0^2 kx\\,dx = k\\left[\\frac{1}{2}x^2\\right]_0^2 = 2k = 1$.',
              math: 'k = \\frac{1}{2}',
            },
            {
              title: 'Wahrscheinlichkeit berechnen',
              explanation: '$P(X\\le 1) = \\int_0^1 \\frac{1}{2}x\\,dx$.',
              math: '\\left[\\frac{1}{4}x^2\\right]_0^1 = \\frac{1}{4} = 25\\,\\%',
            },
          ],
          result: '$k = 0{,}5$ und $P(X \\le 1) = 25\\,\\%$.',
        },
        drills: [
          {
            id: 'd-9-4-a',
            mode: 'ohne-hilfsmittel',
            title: 'Gleichverteilung prüfen',
            prompt: 'Auf $[2; 6]$ sei $f(x) = c$ (sonst $0$). Bestimme $c$, $P(3 \\le X \\le 5)$ und $E(X)$.',
            steps: [
              {
                title: 'Rechteckfläche = 1',
                explanation: 'Breite $6 - 2 = 4$.',
                math: 'c = \\frac{1}{4},\\quad P(3\\le X\\le 5) = 2\\cdot\\frac{1}{4} = 0{,}5,\\quad E(X) = 4',
              },
            ],
            finalAnswer: '$c = 0{,}25$, $P = 0{,}5$, $E(X) = 4$.',
          },
          {
            id: 'd-9-4-b',
            mode: 'mit-hilfsmitteln',
            title: 'Median einer Dichtefunktion (CAS)',
            prompt: 'Bestimme für $f(x) = \\frac{1}{2}x$ auf $[0; 2]$ den Median $m$, sodass $P(X \\le m) = 0{,}5$.',
            steps: [
              {
                title: 'Integral = 0,5 lösen',
                explanation: '$\\frac{1}{4}m^2 = 0{,}5 \\implies m^2 = 2$.',
                math: 'm = \\sqrt{2} \\approx 1{,}41',
              },
            ],
            finalAnswer: '$m = \\sqrt{2} \\approx 1{,}41$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-9-4',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Dichte > 1 möglich?',
          prompt: 'Darf eine Dichtefunktion Werte größer als $1$ annehmen (z. B. $f(x) = 4$ auf $[0; 0{,}25]$)?',
          steps: [
            {
              title: 'Fläche zählt, nicht Höhe!',
              explanation: '$4 \\cdot 0{,}25 = 1$ — völlig zulässig, da nur die Fläche eine Wahrscheinlichkeit ist.',
            },
          ],
          finalAnswer: 'Ja! Nur das Integral (die Fläche) muss $\\le 1$ sein, nicht der Funktionswert selbst.',
        },
      },
      {
        id: 'lb-9-5',
        lbId: 'lb-9',
        stepCode: '9.5',
        title: 'Parameter: Funktions-, Geraden- & Ebenenscharen',
        subtitle: 'Ortskurven, gemeinsame Fixpunkte & Fallunterscheidungen bei Scharen',
        relatedTopicId: 'ana-6',
        relatedQuestionIds: ['q-ana-5', 'q-ana-6b', 'iqb-2026-ana-2-2', 'iqb-2026-agla2-2-3'],
        kurzCheck: [
          {
            id: 'kc-9-5-1',
            question: 'Wie findest du die gemeinsamen Punkte (Fixpunkte) einer Funktionsschar $f_a(x)$?',
            expectedAnswer: 'Man setzt $f_a(x) = f_b(x)$ für $a \\neq b$, eliminiert den Parameter und findet die $x$-Werte, deren Funktionswert unabhängig von $a$ ist.',
            feedback: 'Wichtig: Danach stets durch Einsetzen in $f_a(x)$ prüfen, dass der $y$-Wert wirklich nicht mehr von $a$ abhängt!',
          },
        ],
        erklaerung: {
          kern:
            'In Scharen tritt neben der Variablen ($x$ bzw. $r, s$) ein Formparameter ($a$ oder $k$) auf. Beim Differenzieren/Integrieren wird der Parameter wie eine Konstante behandelt. Für die Ortskurve besonderer Punkte $(x(a)\\mid y(a))$ stellt man $x(a)$ nach $a$ um und setzt in $y(a)$ ein.',
          herleitung:
            'Bei Geraden- und Ebenenscharen in der Geometrie untersucht man analog: Gibt es eine gemeinsame Trägergerade / einen gemeinsamen Fixpunkt? Für welche $a$ steht $E_a \\perp g$ oder hat $E_a$ einen bestimmten Abstand?',
          notwendigVsHinreichend:
            'Achte auf Fallunterscheidungen für $a > 0$, $a = 0$, $a < 0$ (besonders beim Teilen durch $a$ oder beim Bestimmen von Hoch- vs. Tiefpunkt!).',
          fehlerquellen: [
            'Durch den Parameter $a$ teilen, ohne den Fall $a = 0$ gesondert zu prüfen.',
            'Den Parameter $a$ mit ableiten.',
          ],
          formulas: [
            { label: 'Ortskurven-Rezept', latex: '\\bigl(x(a)\\mid y(a)\\bigr) \\xrightarrow{x(a)\\text{ nach }a\\text{ auflösen}} y = o(x)' },
            { label: 'Fixpunkte', latex: 'f_a(x) = f_b(x)\\quad (a \\neq b)' },
          ],
        },
        musterbeispiel: {
          title: 'Ortskurve der Tiefpunkte einer Parabelschar',
          task: 'Bestimme die Ortskurve aller Tiefpunkte der Schar $f_a(x) = x^2 - 2ax + 3$ ($a \\in \\mathbb{R}$).',
          steps: [
            {
              title: 'Tiefpunkt in Abhängigkeit von a',
              explanation: '$f_a\'(x) = 2x - 2a = 0 \\implies x = a$; $f_a\'\'(a)=2>0$.',
              math: 'T_a(a\\mid 3 - a^2)',
            },
            {
              title: 'Parameter eliminieren',
              explanation: '$x = a$ in $y = 3 - a^2$ einsetzen.',
              math: 'o(x) = 3 - x^2',
            },
          ],
          result: 'Alle Tiefpunkte liegen auf der Parabel $o(x) = 3 - x^2$.',
        },
        drills: [
          {
            id: 'd-9-5-a',
            mode: 'ohne-hilfsmittel',
            title: 'Fixpunkt einer Schar finden',
            prompt: 'Bestimme ohne Hilfsmittel den gemeinsamen Punkt aller Graphen der Schar $f_a(x) = a(x - 2) + 5$.',
            steps: [
              {
                title: 'Parameterterm eliminieren',
                explanation: 'Für $x = 2$ verschwindet der Faktor $(x - 2)$ unabhängig von $a$.',
                math: 'f_a(2) = a\\cdot 0 + 5 = 5 \\implies P(2\\mid 5)',
              },
            ],
            finalAnswer: 'Gemeinsamer Punkt $P(2\\mid 5)$.',
            relatedQuestionId: 'q-ana-6b',
          },
          {
            id: 'd-9-5-b',
            mode: 'mit-hilfsmitteln',
            title: 'Ebenenschar & Parameterbedingung',
            prompt: 'Gegeben ist $E_a:\\;ax + 2y - z = 4$. Für welches $a \\in \\mathbb{R}$ steht $E_a$ senkrecht auf $F:\\;x - y + 2z = 0$?',
            steps: [
              {
                title: 'Skalarprodukt der Normalenvektoren = 0',
                explanation: '$(a;2;-1)^T\\cdot(1;-1;2)^T = 0$.',
                math: 'a - 2 - 2 = 0 \\implies a = 4',
              },
            ],
            finalAnswer: 'Für $a = 4$ gilt $E_a \\perp F$.',
            relatedQuestionId: 'q-ana-5',
          },
        ],
        zusatzaufgabe: {
          id: 'z-9-5',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Ortskurve aufstellen',
          prompt: 'Die Hochpunkte einer Schar liegen bei $H_k(2k \\mid 4k^2 + 1)$. Bestimme die Gleichung der Ortskurve.',
          steps: [
            {
              title: 'x = 2k nach k auflösen',
              explanation: '$k = \\frac{x}{2}$ in $y$ einsetzen.',
              math: 'y = 4\\left(\\frac{x}{2}\\right)^2 + 1 = x^2 + 1',
            },
          ],
          finalAnswer: '$o(x) = x^2 + 1$.',
        },
      },
    ],
  },
];

export const BOOTCAMP_WAHLBEREICHE: BootcampLernbereich[] = [
  {
    id: 'wb-1',
    code: 'WB 1',
    title: 'Kegelschnitte',
    hoursLabel: '2 Wochen (optional)',
    isOptional: true,
    area: 'wahl',
    shortDescription:
      'Kreis, Ellipse, Parabel und Hyperbel als Kegelschnitte; Definition, Konstruktion, Tangenten & Anwendungen (Planetenbahnen, GPS).',
    steps: [
      {
        id: 'wb-1-1',
        lbId: 'wb-1',
        stepCode: 'W1.1',
        title: 'Kreis, Ellipse, Parabel & Hyperbel',
        subtitle: 'Ortsliniendefinition, Ellipsengleichung, Brennpunkte, Tangenten & GPS/Kepler-Anwendungen',
        kurzCheck: [
          {
            id: 'kc-wb-1-1',
            question: 'Welche geometrische Eigenschaft definiert eine Ellipse über ihre beiden Brennpunkte $F_1, F_2$?',
            expectedAnswer: 'Die Summe der Abstände $|\\overline{PF_1}| + |\\overline{PF_2}| = 2a$ ist für jeden Punkt $P$ konstant.',
            feedback: 'Das erklärt auch die Gärtnerkonstruktion mit einer gespannten Schnur der Länge $2a$!',
          },
        ],
        erklaerung: {
          kern:
            'Kegelschnitte entstehen durch Schneiden eines Doppelkegels mit einer Ebene. Die Ellipse in Mittelpunktslage erfüllt $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ mit linearer Exzentrizität $e = \\sqrt{a^2 - b^2}$.',
          herleitung:
            'Die Tangente im Punkt $P(x_0|y_0)$ einer Ellipse erhält man durch implizites Differenzieren (Spaltformel): $\\frac{x_0 x}{a^2} + \\frac{y_0 y}{b^2} = 1$.',
          notwendigVsHinreichend:
            'Für $a = b$ wird die Ellipse zum Kreis ($e = 0$). Hyperbeln nutzen die konstante Differenz der Abstände, GPS nutzt Hyperbelschnitte aus Laufzeitdifferenzen!',
          fehlerquellen: ['$e^2 = a^2 + b^2$ (Hyperbel!) mit $e^2 = a^2 - b^2$ (Ellipse!) verwechseln.'],
          formulas: [
            { label: 'Ellipsengleichung', latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1,\\quad e = \\sqrt{a^2 - b^2}' },
            { label: 'Ellipsentangente in $(x_0|y_0)$', latex: '\\frac{x_0 x}{a^2} + \\frac{y_0 y}{b^2} = 1' },
          ],
        },
        musterbeispiel: {
          title: 'Brennpunkte & Tangente einer Ellipse',
          task: 'Bestimme für $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ die Brennpunkte und die Tangente im Punkt $P(3\\mid \\frac{12}{5})$.',
          steps: [
            {
              title: 'Brennpunkte',
              explanation: '$a=5, b=3 \\implies e = \\sqrt{25-9} = 4$.',
              math: 'F_1(-4\\mid 0),\\quad F_2(4\\mid 0)',
            },
            {
              title: 'Spaltformel anwenden',
              explanation: 'Punkt $P$ einsetzen.',
              math: '\\frac{3x}{25} + \\frac{12y}{45} = 1 \\implies 9x + 20y = 75',
            },
          ],
          result: '$F_{1/2}(\\pm 4|0)$; Tangente $9x + 20y = 75$.',
        },
        drills: [
          {
            id: 'd-wb-1-a',
            mode: 'ohne-hilfsmittel',
            title: 'Halbachsen & Exzentrizität',
            prompt: 'Bestimme für $\\frac{x^2}{100} + \\frac{y^2}{36} = 1$ die Halbachsen $a, b$ und die Brennpunkte.',
            steps: [
              { title: 'Berechnung', explanation: '$a=10, b=6$.', math: 'e = \\sqrt{100-36}=8 \\implies F_{1/2}(\\pm 8\\mid 0)' },
            ],
            finalAnswer: '$a=10$, $b=6$, $F_{1/2}(\\pm 8|0)$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-wb-1',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Kreis als Spezialfall',
          prompt: 'Welcher Kegelschnitt entsteht für $a = b = 4$?',
          steps: [{ title: 'Einsetzen', explanation: '$x^2 + y^2 = 16$.' }],
          finalAnswer: 'Ein Kreis mit Radius $r = 4$ um den Ursprung.',
        },
      },
    ],
  },
  {
    id: 'wb-2',
    code: 'WB 2',
    title: 'Numerische Verfahren zum Lösen von Gleichungen',
    hoursLabel: '2 Wochen (optional)',
    isOptional: true,
    area: 'wahl',
    shortDescription:
      'Grafische Methoden, Bisektionsmethode, Newton-Verfahren, allgemeines Iterationsverfahren inkl. Konvergenz & Methodenvergleich.',
    steps: [
      {
        id: 'wb-2-1',
        lbId: 'wb-2',
        stepCode: 'W2.1',
        title: 'Bisektion, Newton & Fixpunktiteration',
        subtitle: 'Iterative Nullstellensuche und Konvergenzbedingungen',
        kurzCheck: [
          {
            id: 'kc-wb-2-1',
            question: 'Welche Startbedingung braucht das Bisektionsverfahren auf $[a; b]$?',
            expectedAnswer: '$f$ stetig auf $[a;b]$ und $f(a)\\cdot f(b) < 0$ (Vorzeichenwechsel!).',
            feedback: 'Nach dem Zwischenwertsatz liegt dann garantiert mindestens eine Nullstelle im Intervall.',
          },
        ],
        erklaerung: {
          kern:
            'Nicht jede Gleichung (z. B. $e^x = x + 2$) lässt sich algebraisch nach $x$ auflösen. Numerische Verfahren liefern beliebig genaue Näherungen: Bisektion (Intervallhalbierung, sicher aber langsam), Newton-Verfahren (Tangenten-Nullstelle, sehr schnell quadratisch konvergent) und Fixpunktiteration $x_{n+1} = g(x_n)$ (konvergiert lokal für $|g\'(x^*)| < 1$).',
          herleitung:
            'Die Newton-Formel entsteht durch Nullsetzen der Tangente an $x_n$: $0 = f(x_n) + f\'(x_n)(x_{n+1} - x_n) \\implies x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}$.',
          notwendigVsHinreichend:
            'Beim Newton-Verfahren darf $f\'(x_n)$ nicht $0$ sein; bei ungünstigem Startwert kann es divergieren!',
          fehlerquellen: ['Startwert nahe einer Extremstelle wählen ($f\'(x_n) \\approx 0$).'],
          formulas: [
            { label: 'Newton-Verfahren', latex: 'x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}' },
            { label: 'Konvergenz Fixpunktiteration', latex: '|g\'(x^*)| < 1' },
          ],
        },
        musterbeispiel: {
          title: 'Newton-Schritt für √2',
          task: 'Führe für $f(x) = x^2 - 2$ mit Startwert $x_0 = 1{,}5$ zwei Newton-Schritte durch.',
          steps: [
            {
              title: 'Newton-Schritte',
              explanation: '$f\'(x) = 2x$.',
              math: 'x_1 = 1{,}5 - \\frac{0{,}25}{3} \\approx 1{,}4167;\\quad x_2 \\approx 1{,}414216',
            },
          ],
          result: 'Schon nach 2 Schritten auf 5 Nachkommastellen exakt ($\\sqrt{2} \\approx 1{,}414214$).',
        },
        drills: [
          {
            id: 'd-wb-2-a',
            mode: 'ohne-hilfsmittel',
            title: 'Ein Bisektionsschritt',
            prompt: 'Für $f(x)=x^3-2$ gilt $f(1)=-1<0$ und $f(2)=6>0$. Bestimme das neue Suchintervall nach dem ersten Halbierungsschritt.',
            steps: [
              { title: 'Mitte testen', explanation: '$m=1{,}5$, $f(1{,}5)=3{,}375 - 2 = 1{,}375 > 0$.', math: '[1;\\; 1{,}5]' },
            ],
            finalAnswer: '$[1;\\; 1{,}5]$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-wb-2',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Abbruch-Fehler beim Newton',
          prompt: 'Warum scheitert das Newton-Verfahren für $f(x) = x^2 + 1$ bei $x_0 = 0$?',
          steps: [{ title: 'Ableitung', explanation: '$f\'(0) = 0 \\implies$ Division durch $0$ (waagerechte Tangente).' }],
          finalAnswer: 'Waagerechte Tangente ($f\'(0)=0$).',
        },
      },
    ],
  },
  {
    id: 'wb-3',
    code: 'WB 3',
    title: 'Dynamische Systeme & fraktale Strukturen',
    hoursLabel: '2 Wochen (optional)',
    isOptional: true,
    area: 'wahl',
    shortDescription:
      'Räuber-Beute-System (Zyklen, Gleichgewicht, Sensitivität), Sierpinski-Dreieck, Selbstähnlichkeit, Feigenbaum-Diagramm, Attraktoren & Chaos.',
    steps: [
      {
        id: 'wb-3-1',
        lbId: 'wb-3',
        stepCode: 'W3.1',
        title: 'Räuber-Beute, Selbstähnlichkeit & Chaos',
        subtitle: 'Lotka-Volterra-Dynamik, fraktale Dimension & logistische Abbildung',
        kurzCheck: [
          {
            id: 'kc-wb-3-1',
            question: 'Was versteht man unter deterministischem Chaos (z. B. beim Feigenbaum-Diagramm)?',
            expectedAnswer: 'Ein streng deterministisches Gesetz zeigt dennoch extreme Sensitivität gegenüber minimalen Änderungen der Startbedingungen.',
            feedback: 'Schon ein winziger Rundungsunterschied führt langfristig zu völlig anderen Zuständen!',
          },
        ],
        erklaerung: {
          kern:
            'Gekoppelte Systeme wie Lotka-Volterra beschreiben zyklische Wechselwirkungen zwischen Beute und Räubern. Fraktale (z. B. Sierpinski-Dreieck) besitzen Selbstähnlichkeit und eine gebrochene fraktale Dimension $D = \\frac{\\ln(N)}{\\ln(s)}$.',
          herleitung:
            'Beim Sierpinski-Dreieck entstehen bei Halbierung der Kantenlänge ($s=2$) genau $N=3$ verkleinerte Kopien: $D = \\frac{\\ln 3}{\\ln 2} \\approx 1{,}585$.',
          notwendigVsHinreichend:
            'Im Gleichgewicht eines diskreten Systems gilt $x_{n+1} = x_n$; die Stabilität entscheidet sich an der Umgebung des Fixpunkts.',
          fehlerquellen: ['Nichtlineare Dynamik mit Zufall verwechseln (Chaos ist deterministisch!).'],
          formulas: [
            { label: 'Fraktale (Hausdorff-)Dimension', latex: 'D = \\frac{\\ln N}{\\ln s}' },
            { label: 'Logistische Abbildung', latex: 'x_{n+1} = r\\cdot x_n\\cdot(1 - x_n)' },
          ],
        },
        musterbeispiel: {
          title: 'Dimension des Sierpinski-Dreiecks',
          task: 'Berechne die fraktale Dimension des Sierpinski-Dreiecks.',
          steps: [
            { title: 'Skalierungsfaktor & Kopien', explanation: '$s = 2$, $N = 3$.', math: 'D = \\frac{\\ln 3}{\\ln 2} \\approx 1{,}585' },
          ],
          result: '$D \\approx 1{,}585$ (liegt zwischen Linie $1$ und Fläche $2$).',
        },
        drills: [
          {
            id: 'd-wb-3-a',
            mode: 'mit-hilfsmitteln',
            title: 'Flächenrest beim Sierpinski-Dreieck',
            prompt: 'Nach jedem Schritt bleiben $\\frac{3}{4}$ der Fläche übrig. Welcher Anteil bleibt nach $n = 5$ Schritten?',
            steps: [
              { title: 'Potenz', explanation: '$(3/4)^5$.', math: '\\left(\\frac{3}{4}\\right)^5 = \\frac{243}{1024} \\approx 23{,}7\\,\\%' },
            ],
            finalAnswer: 'Etwa $23{,}7\\,\\%$ (für $n\\to\\infty$ geht der Flächeninhalt gegen $0$).',
          },
        ],
        zusatzaufgabe: {
          id: 'z-wb-3',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Fixpunkt berechnen',
          prompt: 'Berechne die Fixpunkte von $x_{n+1} = 2x_n(1 - x_n)$.',
          steps: [
            { title: 'x = 2x(1-x)', explanation: '$x(1 - 2x) = 0$.', math: 'x_1 = 0,\\quad x_2 = 0{,}5' },
          ],
          finalAnswer: '$x_1 = 0$ und $x_2 = 0{,}5$.',
        },
      },
    ],
  },
  {
    id: 'wb-4',
    code: 'WB 4',
    title: 'Funktionen mit zwei Veränderlichen',
    hoursLabel: '2 Wochen (optional)',
    isOptional: true,
    area: 'wahl',
    shortDescription:
      '3D-Darstellung, Schnittkurven, partielle Ableitungen 1. & 2. Ordnung für Extrema, Gradient, Richtungsableitung & Fehlerfortpflanzung.',
    steps: [
      {
        id: 'wb-4-1',
        lbId: 'wb-4',
        stepCode: 'W4.1',
        title: 'Partielle Ableitungen, Extrema & Gradient',
        subtitle: 'Differenzieren nach x bzw. y, Hesse-Determinante & Anwendungen',
        kurzCheck: [
          {
            id: 'kc-wb-4-1',
            question: 'Wie behandelt man $y$ beim Bilden der partiellen Ableitung $f_x(x, y)$?',
            expectedAnswer: 'Man behandelt $y$ exakt wie eine Konstante!',
            feedback: 'Analog wird beim Bilden von $f_y(x, y)$ die Variable $x$ festgehalten.',
          },
        ],
        erklaerung: {
          kern:
            'Eine Funktion $z = f(x, y)$ beschreibt eine Fläche im $\\mathbb{R}^3$. Partielle Ableitungen $f_x, f_y$ bilden den Gradienten $\\operatorname{grad} f = (f_x; f_y)^T$, der in die Richtung des steilsten Anstiegs zeigt.',
          herleitung:
            'Notwendige Bedingung für lokale Extrema: $f_x = 0$ und $f_y = 0$. Hinreichend über $D = f_{xx}f_{yy} - (f_{xy})^2$: $D > 0$ und $f_{xx} < 0$ (Max.), $D > 0$ und $f_{xx} > 0$ (Min.), $D < 0$ (Sattelpunkt).',
          notwendigVsHinreichend: 'Bei $D = 0$ ist keine allgemeine Aussage möglich!',
          fehlerquellen: ['Konstante Terme wie $y^2$ beim Ableiten nach $x$ nicht auf $0$ setzen.'],
          formulas: [
            { label: 'Gradient', latex: '\\operatorname{grad} f(x,y) = \\begin{pmatrix}f_x\\\\f_y\\end{pmatrix}' },
            { label: 'Extremum-Kriterium', latex: 'D = f_{xx}f_{yy} - f_{xy}^2 > 0' },
          ],
        },
        musterbeispiel: {
          title: 'Extremum von f(x,y) = x² + y² - 4x + 2y',
          task: 'Bestimme alle stationären Punkte und klassifiziere sie.',
          steps: [
            { title: '1. & 2. Ableitungen', explanation: '$f_x = 2x-4=0 \\implies x=2$; $f_y = 2y+2=0 \\implies y=-1$.', math: 'f_{xx}=2,\\; f_{yy}=2,\\; f_{xy}=0 \\implies D = 4 > 0' },
          ],
          result: 'Lokales Minimum bei $(2\\mid -1\\mid -5)$.',
        },
        drills: [
          {
            id: 'd-wb-4-a',
            mode: 'ohne-hilfsmittel',
            title: 'Gradient berechnen',
            prompt: 'Bestimme $\\operatorname{grad} f(1, 2)$ für $f(x,y) = x^2 y + 3y$.',
            steps: [
              { title: 'Partielle Ableitungen', explanation: '$f_x = 2xy$, $f_y = x^2 + 3$.', math: '\\operatorname{grad} f(1,2) = \\begin{pmatrix}4\\\\4\\end{pmatrix}' },
            ],
            finalAnswer: '$(4; 4)^T$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-wb-4',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Sattelpunkt erkennen',
          prompt: 'Klassifiziere $(0|0)$ für $f(x,y) = x^2 - y^2$.',
          steps: [
            { title: 'Hesse-Kriterium', explanation: '$f_{xx}=2, f_{yy}=-2, f_{xy}=0$.', math: 'D = -4 < 0 \\implies \\text{Sattelpunkt}' },
          ],
          finalAnswer: 'Sattelpunkt im Ursprung.',
        },
      },
    ],
  },
  {
    id: 'wb-5',
    code: 'WB 5',
    title: 'Numerische Integrationsverfahren',
    hoursLabel: '2 Wochen (optional)',
    isOptional: true,
    area: 'wahl',
    shortDescription:
      'Geschichte der Integralrechnung, Rechteck- & Trapezverfahren, Kepler\'sche Fassregel / Simpson-Formel & Verfahrensvergleich.',
    steps: [
      {
        id: 'wb-5-1',
        lbId: 'wb-5',
        stepCode: 'W5.1',
        title: 'Trapezregel & Kepler/Simpson-Formel',
        subtitle: 'Flächenapproximation ohne geschlossene Stammfunktion',
        kurzCheck: [
          {
            id: 'kc-wb-5-1',
            question: 'Welches Polynomgrad-Modell nutzt die Kepler\'sche Fassregel (Simpson-Regel) zur Approximation?',
            expectedAnswer: 'Parabeln (Polynome 2. Grades) — deshalb ist sie bis Grad 3 sogar exakt!',
            feedback: 'Rechtecke = Grad 0, Trapeze = Grad 1, Simpson = Grad 2 (mit deutlich kleinerem Fehler).',
          },
        ],
        erklaerung: {
          kern:
            'Für Integrale ohne elementare Stammfunktion (z. B. $\\int e^{-x^2}\\,dx$) nutzt man Rechteck-, Trapez- oder die Simpson-Regel (Kepler\'sche Fassregel).',
          herleitung:
            'Bei der Kepler\'schen Fassregel gewichtet man linken Rand, Mitte und rechten Rand im Verhältnis $1 : 4 : 1$.',
          notwendigVsHinreichend: 'Für die summierte Simpson-Regel muss die Anzahl der Teilintervalle $n$ gerade sein!',
          fehlerquellen: ['In der Kepler-Formel durch $3$ statt durch $6$ teilen.'],
          formulas: [
            { label: 'Kepler\'sche Fassregel', latex: '\\int_a^b f(x)\\,dx \\approx \\frac{b-a}{6}\\left(f(a) + 4f\\left(\\tfrac{a+b}{2}\\right) + f(b)\\right)' },
          ],
        },
        musterbeispiel: {
          title: 'Kepler vs. exakt bei f(x) = x³',
          task: 'Approximiere $\\int_0^2 x^3\\,dx$ mit der Kepler\'schen Fassregel.',
          steps: [
            { title: 'Einsetzen', explanation: '$f(0)=0, f(1)=1, f(2)=8$.', math: '\\frac{2-0}{6}(0 + 4\\cdot 1 + 8) = \\frac{12}{3} = 4' },
          ],
          result: 'Exakt $4$ (stimmt bei allen Polynomen bis Grad 3!).',
        },
        drills: [
          {
            id: 'd-wb-5-a',
            mode: 'ohne-hilfsmittel',
            title: 'Einfache Trapezregel',
            prompt: 'Schätze $\\int_0^2 x^2\\,dx$ mit einem einzigen Trapez auf $[0; 2]$.',
            steps: [
              { title: 'Trapezfläche', explanation: '$\\frac{f(0)+f(2)}{2}\\cdot 2$.', math: '\\frac{0+4}{2}\\cdot 2 = 4' },
            ],
            finalAnswer: '$4$ (exakt wäre $\\frac{8}{3} \\approx 2{,}67$, da $x^2$ linksgekrümmt ist).',
          },
        ],
        zusatzaufgabe: {
          id: 'z-wb-5',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Überschätzung vs. Unterschätzung',
          prompt: 'Überschätzt die Trapezregel das Integral einer streng linksgekrümmten Funktion?',
          steps: [{ title: 'Sekante vs. Graph', explanation: 'Die Sekante liegt oberhalb des Graphen $\\implies$ Überschätzung.' }],
          finalAnswer: 'Ja, sie überschätzt den wahren Wert.',
        },
      },
    ],
  },
  {
    id: 'wb-6',
    code: 'WB 6',
    title: 'Differentialgleichungen',
    hoursLabel: '2 Wochen (optional)',
    isOptional: true,
    area: 'wahl',
    shortDescription:
      'Prüfen/Lösen von DGL in Anwendungen (lineares, exponentielles, beschränktes, logistisches Wachstum, Oszillator) & Richtungsfeld.',
    steps: [
      {
        id: 'wb-6-1',
        lbId: 'wb-6',
        stepCode: 'W6.1',
        title: 'Wachstums-DGL & Richtungsfelder',
        subtitle: 'Prüfen vorgegebener Lösungen für exponentielles, beschränktes & logistisches Wachstum',
        kurzCheck: [
          {
            id: 'kc-wb-6-1',
            question: 'Welche Differentialgleichung beschreibt exponentielles Wachstum mit Konstante $k$?',
            expectedAnswer: '$f\'(t) = k \\cdot f(t)$ (die Wachstumsrate ist proportional zum Bestand).',
            feedback: 'Lösung: $f(t) = f(0)\\cdot e^{kt}$.',
          },
        ],
        erklaerung: {
          kern:
            'Eine Differentialgleichung (DGL) verknüpft eine Funktion mit ihren Ableitungen. Im Richtungsfeld zeigt ein kleines Linienelement in $(t, y)$ genau die Steigung $y\' = F(t, y)$ an.',
          herleitung:
            'Zum Prüfen einer vorgegebenen Lösung $f(t)$ setzt man $f(t)$ und $f\'(t)$ (bzw. $f\'\'(t)$) getrennt in linke und rechte Seite der DGL ein und weist Gleichheit nach.',
          notwendigVsHinreichend: 'Einsetzprobe ist für das Verifizieren einer speziellen Lösung hinreichend.',
          fehlerquellen: ['Beim logistischen Wachstum die Schranke $S$ mit dem Anfangswert $f(0)$ verwechseln.'],
          formulas: [
            { label: 'Beschränktes Wachstum', latex: "f'(t) = k\\cdot(S - f(t))" },
            { label: 'Logistisches Wachstum', latex: "f'(t) = k\\cdot f(t)\\cdot(S - f(t))" },
            { label: 'Harmonischer Oszillator', latex: "x''(t) = -\\omega^2 x(t)" },
          ],
        },
        musterbeispiel: {
          title: 'Lösung eines Oszillators prüfen',
          task: 'Zeige, dass $x(t) = 3\\sin(2t)$ die DGL $x\'\'(t) = -4x(t)$ erfüllt.',
          steps: [
            { title: 'Zweimal ableiten', explanation: 'Kettenregel anwenden.', math: "x'(t) = 6\\cos(2t),\\quad x''(t) = -12\\sin(2t) = -4\\cdot 3\\sin(2t) = -4x(t)" },
          ],
          result: 'Linke und rechte Seite stimmen identisch überein.',
        },
        drills: [
          {
            id: 'd-wb-6-a',
            mode: 'ohne-hilfsmittel',
            title: 'Lösung der DGL prüfen',
            prompt: 'Prüfe, ob $f(t) = 10 - 6e^{-0{,}5t}$ die DGL $f\'(t) = 0{,}5(10 - f(t))$ löst.',
            steps: [
              { title: 'Linke vs. rechte Seite', explanation: 'Beides ergibt $3e^{-0{,}5t}$.', math: "f'(t) = 3e^{-0{,}5t},\\quad 0{,}5(10-(10-6e^{-0{,}5t})) = 3e^{-0{,}5t}" },
            ],
            finalAnswer: 'Ja, identische Lösung für beschränktes Wachstum mit Schranke $S = 10$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-wb-6',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Sättigungsgrenze ablesen',
          prompt: 'Welche konstante Gleichgewichtslösung hat $y\' = 0{,}2(80 - y)$?',
          steps: [{ title: 'y\' = 0 setzen', explanation: '$80 - y = 0$.', math: 'y = 80' }],
          finalAnswer: '$y(t) = 80$ (Sättigungsgrenze / Schranke).',
        },
      },
    ],
  },
];
