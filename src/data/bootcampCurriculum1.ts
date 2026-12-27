import { BootcampLernbereich } from '../types/bootcamp';

export const BOOTCAMP_LB_1_TO_3: BootcampLernbereich[] = [
  {
    id: 'lb-1',
    code: 'LB 1',
    title: 'Differentialrechnung',
    hoursLabel: '66 Ustd.',
    isOptional: false,
    area: 'analysis',
    shortDescription:
      'Grenzwerte, Stetigkeit, Ableitungsbegriff & -regeln, Funktionsuntersuchung, Steckbrief-, Extremwertaufgaben und Regression.',
    steps: [
      {
        id: 'lb-1-1',
        lbId: 'lb-1',
        stepCode: '1.1',
        title: 'Grenzwerte bei Funktionen',
        subtitle:
          'Verhalten im Unendlichen, Grenzwert an einer Stelle, Grenzwertsätze & abschnittsweise definierte Funktionen',
        relatedTopicId: 'ana-1',
        relatedQuestionIds: ['q-ana-3b'],
        kurzCheck: [
          {
            id: 'kc-1-1-1',
            question: 'Welchen Grenzwert hat $f(x) = \\frac{3x^2 - 1}{2x^2 + 5}$ für $x \\to \\infty$?',
            options: [
              { id: 'a', label: '$0$' },
              { id: 'b', label: '$\\frac{3}{2}$' },
              { id: 'c', label: '$\\infty$' },
            ],
            correctOptionId: 'b',
            expectedAnswer: '$\\frac{3}{2}$',
            feedback:
              'Zähler- und Nennergrad sind gleich (Grad 2). Durch Ausklammern der höchsten Potenz $x^2$ bleibt der Quotient der Leitkoeffizienten $\\frac{3}{2}$.',
          },
          {
            id: 'kc-1-1-2',
            question:
              'Wann existiert der beidseitige Grenzwert $\\lim_{x \\to x_0} f(x)$ an einer Übergangsstelle $x_0$ einer abschnittsweise definierten Funktion?',
            expectedAnswer:
              'Genau dann, wenn linksseitiger und rechtsseitiger Grenzwert existieren und übereinstimmen.',
            feedback:
              'Es muss gelten: $\\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = g \\in \\mathbb{R}$. Der Funktionswert $f(x_0)$ selbst ist für die Existenz des Grenzwerts nicht entscheidend.',
          },
        ],
        erklaerung: {
          kern:
            'Der Grenzwert $\\lim_{x \\to x_0} f(x) = g$ beschreibt, welchem reellen Wert $g$ sich $f(x)$ beliebig genau annähert, wenn $x$ hinreichend nahe an $x_0$ liegt ($x \\neq x_0$). Analog beschreibt $\\lim_{x \\to \\pm\\infty} f(x)$ das Globalverhalten. Bei abschnittsweise definierten Funktionen müssen stets linksseitiger ($x \\to x_0^-$) und rechtsseitiger ($x \\to x_0^+$) Grenzwert getrennt geprüft werden.',
          herleitung:
            'Bei gebrochenrationalen Funktionen für $x \\to \\pm\\infty$ klammert man die höchste Nennerpotenz $x^n$ in Zähler und Nenner aus und kürzt. Da $\\lim_{x \\to \\pm\\infty} \\frac{c}{x^k} = 0$ ($k \\ge 1$) gilt, lassen sich die Grenzwertsätze (Summe, Produkt, Quotient für Nennergrenzwert $\\neq 0$) direkt anwenden.',
          notwendigVsHinreichend:
            'Notwendig UND hinreichend für die Existenz von $\\lim_{x \\to x_0} f(x)$ ist die Gleichheit beider einseitigen Grenzwerte: $\\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) \\in \\mathbb{R}$. Die bloße Existenz von $f(x_0)$ ist weder notwendig noch hinreichend.',
          fehlerquellen: [
            'Null-durch-Null-Form ($\\frac{0}{0}$) vorschnell als Polstelle deuten statt erst zu faktorisieren und zu kürzen (hebbare Definitionslücke!).',
            'Bei $x \\to -\\infty$ das Vorzeichen ungerader Potenzen vergessen oder $e^x \\to 0$ mit $e^{-x} \\to +\\infty$ verwechseln.',
            'Den Quotienten-Grenzwertsatz anwenden, obwohl der Grenzwert des Nenners $0$ ist.',
          ],
          formulas: [
            {
              label: 'Grenzwertsätze (falls $\\lim f = a$, $\\lim g = b$)',
              latex: '\\lim (f \\pm g) = a \\pm b,\\quad \\lim (f \\cdot g) = a \\cdot b,\\quad \\lim \\frac{f}{g} = \\frac{a}{b}\\;(b \\neq 0)',
            },
            {
              label: 'Standard-Grenzwerte',
              latex: '\\lim_{x \\to \\infty} \\frac{1}{x^k} = 0\\;(k > 0),\\quad \\lim_{x \\to -\\infty} e^x = 0,\\quad \\lim_{x \\to \\infty} \\frac{x^n}{e^x} = 0',
            },
            {
              label: 'Einseitige Grenzwerte',
              latex: '\\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = g \\iff \\lim_{x \\to x_0} f(x) = g',
            },
          ],
        },
        musterbeispiel: {
          title: 'Hebbare Lücke & abschnittsweise definierte Funktion',
          task: 'Untersuche $f(x) = \\frac{x^2 - 9}{x - 3}$ für $x \\to 3$ sowie $g(x) = \\begin{cases} 2x + 1 & x < 1 \\\\ x^2 + 3 & x \\ge 1 \\end{cases}$ an $x_0 = 1$.',
          steps: [
            {
              title: 'Zähler faktorisieren (Typ 0/0)',
              explanation: 'Einsetzen von $x = 3$ ergibt $\\frac{0}{0}$. Nutze die 3. binomische Formel.',
              math: '\\lim_{x \\to 3} \\frac{(x - 3)(x + 3)}{x - 3} = \\lim_{x \\to 3} (x + 3) = 6',
            },
            {
              title: 'Linksseitiger Grenzwert von g',
              explanation: 'Für $x < 1$ gilt der obere Funktionsterm.',
              math: '\\lim_{x \\to 1^-} g(x) = \\lim_{x \\to 1^-} (2x + 1) = 3',
            },
            {
              title: 'Rechtsseitiger Grenzwert von g',
              explanation: 'Für $x \\ge 1$ gilt der untere Funktionsterm.',
              math: '\\lim_{x \\to 1^+} g(x) = \\lim_{x \\to 1^+} (x^2 + 3) = 4',
            },
          ],
          result:
            '$\\lim_{x \\to 3} f(x) = 6$ (hebbare Lücke bei $x=3$). Bei $g$ gilt $3 \\neq 4$, also existiert $\\lim_{x \\to 1} g(x)$ nicht.',
        },
        drills: [
          {
            id: 'd-1-1-a',
            mode: 'ohne-hilfsmittel',
            title: 'Grenzwert mit Faktorisierung & e-Funktion',
            prompt:
              'Bestimme ohne Hilfsmittel:\na) $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$\nb) $\\lim_{x \\to \\infty} \\left(4 - \\frac{3}{e^x}\\right)$',
            hint: 'In a) die 3. binomische Formel anwenden und kürzen; in b) beachten, dass $e^x \\to \\infty$.',
            steps: [
              {
                title: 'Teilaufgabe a)',
                explanation: 'Faktorisieren und für $x \\neq 2$ kürzen:',
                math: '\\lim_{x \\to 2} \\frac{(x-2)(x+2)}{x-2} = \\lim_{x \\to 2} (x+2) = 4',
              },
              {
                title: 'Teilaufgabe b)',
                explanation: 'Grenzwertsatz der Differenz anwenden:',
                math: '\\lim_{x \\to \\infty} 4 - \\lim_{x \\to \\infty} \\frac{3}{e^x} = 4 - 0 = 4',
              },
            ],
            finalAnswer: 'a) $4$, b) $4$',
          },
          {
            id: 'd-1-1-b',
            mode: 'mit-hilfsmitteln',
            title: 'Asymptote & Übergangsstelle (CAS / Formelsammlung)',
            prompt:
              'Gegeben ist $h(x) = \\frac{2x^2 - x + 1}{x^2 + 4}$ und $p(x) = \\begin{cases} a \\cdot x + 2 & x < 2 \\\\ x^2 - 1 & x \\ge 2 \\end{cases}$. Bestimme $\\lim_{x \\to \\pm\\infty} h(x)$ und den Parameter $a$, sodass $\\lim_{x \\to 2} p(x)$ existiert.',
            hint: 'Setze den links- und rechtsseitigen Grenzwert an $x_0 = 2$ gleich.',
            steps: [
              {
                title: 'Globalverhalten von h',
                explanation: 'Ausklammern von $x^2$ (bzw. CAS `limit`):',
                math: '\\lim_{x \\to \\pm\\infty} \\frac{2 - \\frac{1}{x} + \\frac{1}{x^2}}{1 + \\frac{4}{x^2}} = 2',
              },
              {
                title: 'Einseitige Grenzwerte von p an x = 2',
                explanation: 'Linksseitiger gleich rechtsseitiger Grenzwert:',
                math: '2a + 2 = 2^2 - 1 = 3 \\implies 2a = 1 \\implies a = \\frac{1}{2}',
              },
            ],
            finalAnswer: '$\\lim_{x \\to \\pm\\infty} h(x) = 2$ und $a = 0{,}5$',
          },
        ],
        zusatzaufgabe: {
          id: 'z-1-1',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Einseitiger Grenzwert & Dominanz',
          prompt:
            'Bestimme ohne Hilfsmittel $\\lim_{x \\to -\\infty} (2x + 1)e^x$ und $\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1}$.',
          steps: [
            {
              title: 'Erster Grenzwert',
              explanation: 'Für $x \\to -\\infty$ dominiert $e^x \\to 0$ gegenüber jedem linearen Term.',
              math: '\\lim_{x \\to -\\infty} (2x + 1)e^x = 0',
            },
            {
              title: 'Zweiter Grenzwert',
              explanation: '3. binomische Formel kürzen.',
              math: '\\lim_{x \\to 1} \\frac{(x-1)(x+1)}{x-1} = 2',
            },
          ],
          finalAnswer: '$0$ bzw. $2$',
        },
      },
      {
        id: 'lb-1-2',
        lbId: 'lb-1',
        stepCode: '1.2',
        title: 'Stetigkeit einer Funktion',
        subtitle: 'Stetigkeit an einer Stelle, in einem Intervall und im gesamten Definitionsbereich',
        kurzCheck: [
          {
            id: 'kc-1-2-1',
            question: 'Ist $f(x) = \\frac{1}{x}$ auf ihrem Definitionsbereich $D = \\mathbb{R} \\setminus \\{0\\}$ stetig?',
            options: [
              { id: 'a', label: 'Ja, da $x=0$ nicht im Definitionsbereich liegt.' },
              { id: 'b', label: 'Nein, wegen der Polstelle bei $x=0$.' },
            ],
            correctOptionId: 'a',
            expectedAnswer: 'Ja, auf $D = \\mathbb{R} \\setminus \\{0\\}$ ist $f$ stetig.',
            feedback:
              'Achtung LK-Falle! Stetigkeit wird nur in Punkten des Definitionsbereichs $D$ geprüft. Bei $x = 0$ ist $f$ nicht definiert, daher bleibt $f$ auf ganz $D$ stetig (aber nicht auf $\\mathbb{R}$).',
          },
        ],
        erklaerung: {
          kern:
            'Eine Funktion $f$ heißt stetig an einer Stelle $x_0 \\in D_f$, wenn der Grenzwert dort existiert und mit dem Funktionswert übereinstimmt. Sie heißt stetig in einem Intervall $I$ (bzw. auf $D_f$), wenn sie an jeder Stelle in $I$ (bzw. $D_f$) stetig ist.',
          herleitung:
            'Durch die Bedingung $\\lim_{x \\to x_0} f(x) = f(x_0)$ lassen sich Grenzwertbildung und Einsetzen vertauschen. Elementare Funktionen (Polynome, rationale Funktionen auf $D$, $e^x$, $\\ln x$ auf $\\mathbb{R}^+$, $\\sin x$, $\\cos x$, $\\sqrt{x}$ auf $\\mathbb{R}_0^+$) sowie deren Summen, Produkte, Quotienten und Verkettungen sind auf ihrem Definitionsbereich stetig.',
          notwendigVsHinreichend:
            'Für Stetigkeit an $x_0$ sind drei Bedingungen gemeinsam notwendig und hinreichend: (1) $x_0 \\in D_f$, (2) $\\lim_{x \\to x_0} f(x)$ existiert in $\\mathbb{R}$, (3) $\\lim_{x \\to x_0} f(x) = f(x_0)$.',
          fehlerquellen: [
            'Sprungstellen oder hebbare Lücken mit fehlender Prüfung des tatsächlichen Funktionswerts $f(x_0)$ übersehen.',
            '„Durchgängig zeichnen ohne Absetzen“ als Beweis verwenden – auf LK-Niveau muss rechnerisch über links-/rechtsseitigen Grenzwert und Funktionswert argumentiert werden.',
          ],
          formulas: [
            {
              label: 'Stetigkeitsdefinition an $x_0 \\in D_f$',
              latex: '\\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = f(x_0)',
            },
            {
              label: 'Folgerung (Zwischenwertsatz-Idee)',
              latex: 'f\\text{ stetig auf }[a;b],\\; f(a)\\cdot f(b) < 0 \\implies \\exists\\, x_0 \\in (a;b): f(x_0) = 0',
            },
          ],
        },
        musterbeispiel: {
          title: 'Parameter für Stetigkeit bestimmen',
          task: 'Bestimme $c \\in \\mathbb{R}$, sodass $f(x) = \\begin{cases} x^2 + c & x < 2 \\\\ 3x - 1 & x \\ge 2 \\end{cases}$ auf ganz $\\mathbb{R}$ stetig ist.',
          steps: [
            {
              title: 'Teilintervalle begründen',
              explanation: 'Für $x < 2$ und $x > 2$ ist $f$ jeweils eine ganzrationale Funktion und somit dort stetig.',
            },
            {
              title: 'Übergangsstelle x = 2 prüfen',
              explanation: 'Linksseitigen Grenzwert, rechtsseitigen Grenzwert und Funktionswert $f(2)$ gleichsetzen.',
              math: '\\lim_{x \\to 2^-} (x^2 + c) = 4 + c,\\quad \\lim_{x \\to 2^+} (3x - 1) = f(2) = 5',
            },
            {
              title: 'Nach c auflösen',
              explanation: 'Gleichsetzen liefert den eindeutigen Parameter.',
              math: '4 + c = 5 \\implies c = 1',
            },
          ],
          result: 'Für $c = 1$ ist $f$ an $x = 2$ und damit auf ganz $\\mathbb{R}$ stetig.',
        },
        drills: [
          {
            id: 'd-1-2-a',
            mode: 'ohne-hilfsmittel',
            title: 'Nahtstelle stetig machen',
            prompt:
              'Untersuche $f(x) = \\begin{cases} k x^2 & x \\le 1 \\\\ 2x + 3 & x > 1 \\end{cases}$ ohne Hilfsmittel. Für welches $k \\in \\mathbb{R}$ ist $f$ auf ganz $\\mathbb{R}$ stetig?',
            steps: [
              {
                title: 'Grenzwerte & Funktionswert bei x = 1',
                explanation: 'Es gilt $f(1) = k \\cdot 1^2 = k$ und $\\lim_{x \\to 1^+} f(x) = 2(1)+3 = 5$.',
                math: 'k = 5',
              },
            ],
            finalAnswer: '$k = 5$',
          },
          {
            id: 'd-1-2-b',
            mode: 'mit-hilfsmitteln',
            title: 'Stetigkeit prüfen & skizzieren (CAS)',
            prompt:
              'Prüfe für $g(x) = \\begin{cases} e^{x-1} & x \\le 1 \\\\ \\ln(x) + 1 & x > 1 \\end{cases}$ die Stetigkeit bei $x_0 = 1$ und begründe anhand von CAS-Werten/Graphen das Verhalten auf ganz $\\mathbb{R}$.',
            steps: [
              {
                title: 'Werte an x = 1',
                explanation: 'Alle drei Werte vergleichen.',
                math: 'g(1) = e^0 = 1,\\quad \\lim_{x \\to 1^-} e^{x-1} = 1,\\quad \\lim_{x \\to 1^+} (\\ln x + 1) = 0 + 1 = 1',
              },
            ],
            finalAnswer: 'Ja, $g$ ist bei $x = 1$ und damit auf ganz $\\mathbb{R}$ stetig.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-1-2',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Funktionswert an Übergangsstelle',
          prompt:
            'Ist $h(x) = \\begin{cases} \\frac{x^2 - 1}{x - 1} & x \\neq 1 \\\\ 3 & x = 1 \\end{cases}$ an $x_0 = 1$ stetig? Begründe rechnerisch.',
          steps: [
            {
              title: 'Grenzwert vs. Funktionswert',
              explanation: 'Erst kürzen, dann mit $h(1) = 3$ vergleichen.',
              math: '\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1} = \\lim_{x \\to 1}(x+1) = 2 \\neq 3 = h(1)',
            },
          ],
          finalAnswer: 'Nein, da der Grenzwert $2$ vom Funktionswert $3$ abweicht.',
        },
      },
      {
        id: 'lb-1-3',
        lbId: 'lb-1',
        stepCode: '1.3',
        title: 'Ableitungsbegriff',
        subtitle: 'Lineare Approximation, Differenzenquotient (Sekante) & Differentialquotient (Tangente)',
        relatedTopicId: 'ana-1',
        relatedQuestionIds: ['q-ana-1b'],
        kurzCheck: [
          {
            id: 'kc-1-3-1',
            question: 'Was beschreibt der Differenzenquotient $\\frac{f(b) - f(a)}{b - a}$ geometrisch und in Anwendungen?',
            options: [
              { id: 'a', label: 'Tangentensteigung und lokale Änderungsrate an der Stelle $a$.' },
              { id: 'b', label: 'Sekantensteigung und mittlere Änderungsrate im Intervall $[a; b]$.' },
            ],
            correctOptionId: 'b',
            expectedAnswer: 'Sekantensteigung / mittlere Änderungsrate auf $[a; b]$.',
            feedback:
              'Erst durch den Grenzübergang $b \\to a$ (bzw. $h \\to 0$) wird daraus der Differentialquotient = Tangentensteigung = lokale/momentane Änderungsrate.',
          },
        ],
        erklaerung: {
          kern:
            'Der Differenzenquotient $\\frac{f(x_0+h)-f(x_0)}{h}$ misst die mittlere Änderungsrate (Sekantenanstieg). Der Differentialquotient $f\'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0+h)-f(x_0)}{h}$ existiert genau dann, wenn $f$ an $x_0$ differenzierbar ist, und liefert den Tangentenanstieg sowie die beste lineare Approximation um $x_0$.',
          herleitung:
            'Stellt man die Tangente $t(x) = f(x_0) + f\'(x_0)(x - x_0)$ auf, so gilt für kleine $|x - x_0|$: $f(x) \\approx t(x)$, wobei der Fehler schneller als linear gegen $0$ geht.',
          notwendigVsHinreichend:
            'Stetigkeit ist NOTWENDIG für Differenzierbarkeit, aber NICHT hinreichend! Gegenbeispiel: $f(x) = |x|$ ist an $x_0 = 0$ stetig, aber nicht differenzierbar (Knick: linksseitiger Grenzwert $-1 \\neq +1$ rechtsseitiger Grenzwert).',
          fehlerquellen: [
            'Differenzenquotient und Differentialquotient in Sachaufgaben verwechseln (Zeitraum vs. Zeitpunkt!).',
            'Beim Aufstellen der Tangente $f\'(x)$ statt der Zahl $f\'(x_0)$ als Steigung einsetzen.',
            'Einen Knick im Graphen als differenzierbar ansehen.',
          ],
          formulas: [
            {
              label: 'Differenzenquotient (mittlere Änderungsrate)',
              latex: '\\frac{\\Delta y}{\\Delta x} = \\frac{f(b) - f(a)}{b - a} = \\frac{f(x_0 + h) - f(x_0)}{h}',
            },
            {
              label: 'Differentialquotient (lokale Änderungsrate)',
              latex: "f'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0)}{h}",
            },
            {
              label: 'Lineare Approximation / Tangente an $x_0$',
              latex: "t(x) = f(x_0) + f'(x_0)\\cdot(x - x_0)",
            },
          ],
        },
        musterbeispiel: {
          title: 'Sekantensteigung vs. Tangentenapproximation',
          task: 'Für $f(x) = x^2$ berechne die mittlere Änderungsrate auf $[1; 3]$, die lokale Änderungsrate an $x_0 = 1$ und die lineare Näherung für $f(1{,}05)$.',
          steps: [
            {
              title: 'Mittlere Änderungsrate auf [1; 3]',
              explanation: 'Differenzenquotient berechnen.',
              math: '\\frac{f(3) - f(1)}{3 - 1} = \\frac{9 - 1}{2} = 4',
            },
            {
              title: 'Lokale Änderungsrate & Tangente an x = 1',
              explanation: 'Mit $f\'(1) = 2$ ergibt sich die Tangente.',
              math: 't(x) = 1 + 2(x - 1) = 2x - 1',
            },
            {
              title: 'Lineare Approximation',
              explanation: 'Einsetzen von $x = 1{,}05$ in $t(x)$ (exakt wäre $1{,}1025$).',
              math: 'f(1{,}05) \\approx t(1{,}05) = 2(1{,}05) - 1 = 1{,}10',
            },
          ],
          result: 'Mittlere Rate: $4$, Tangente: $t(x) = 2x - 1$, Näherung: $f(1{,}05) \\approx 1{,}10$.',
        },
        drills: [
          {
            id: 'd-1-3-a',
            mode: 'ohne-hilfsmittel',
            title: 'Tangente und Normale bestimmen',
            prompt:
              'Bestimme für $f(x) = x^3 - 2x$ an $x_0 = 1$ ohne Hilfsmittel die mittlere Änderungsrate auf $[0; 2]$ sowie die Tangentengleichung an $x_0 = 1$.',
            steps: [
              {
                title: 'Mittlere Änderungsrate',
                explanation: '$f(0) = 0$ und $f(2) = 8 - 4 = 4$.',
                math: '\\frac{4 - 0}{2 - 0} = 2',
              },
              {
                title: 'Tangente an x = 1',
                explanation: '$f(1) = -1$ und $f\'(x) = 3x^2 - 2 \\implies f\'(1) = 1$.',
                math: 't(x) = -1 + 1(x - 1) = x - 2',
              },
            ],
            finalAnswer: 'Mittlere Rate: $2$; Tangente: $t(x) = x - 2$',
            relatedQuestionId: 'q-ana-1b',
          },
          {
            id: 'd-1-3-b',
            mode: 'mit-hilfsmitteln',
            title: 'Differenzierbarkeit prüfen (CAS)',
            prompt:
              'Untersuche $f(x) = \\begin{cases} x^2 & x \\le 1 \\\\ 2x - 1 & x > 1 \\end{cases}$ an der Stelle $x_0 = 1$ auf Stetigkeit und Differenzierbarkeit.',
            steps: [
              {
                title: 'Stetigkeit',
                explanation: 'Links- und rechtsseitiger Grenzwert stimmen mit $f(1)=1$ überein.',
                math: '\\lim_{x \\to 1^-} x^2 = 1 = \\lim_{x \\to 1^+} (2x-1)',
              },
              {
                title: 'Einseitige Ableitungen',
                explanation: 'Linksseitig $2x|_{x=1} = 2$, rechtsseitig $2$.',
                math: "f'_-(1) = 2 = f'_+(1)",
              },
            ],
            finalAnswer: 'An $x_0 = 1$ sowohl stetig als auch differenzierbar ($f\'(1) = 2$).',
          },
        ],
        zusatzaufgabe: {
          id: 'z-1-3',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Gegenbeispiel Stetigkeit ≠ Differenzierbarkeit',
          prompt: 'Zeige über die einseitigen Differenzenquotienten, warum $f(x) = |x|$ an $x_0 = 0$ nicht differenzierbar ist.',
          steps: [
            {
              title: 'Einseitige Grenzwerte',
              explanation: 'Für $h > 0$ ist $\\frac{|h|}{h} = +1$, für $h < 0$ ist $\\frac{|h|}{h} = -1$.',
              math: '\\lim_{h \\to 0^-} \\frac{|h|}{h} = -1 \\neq +1 = \\lim_{h \\to 0^+} \\frac{|h|}{h}',
            },
          ],
          finalAnswer: 'Der beidseitige Grenzwert des Differenzenquotienten existiert nicht.',
        },
      },
      {
        id: 'lb-1-4',
        lbId: 'lb-1',
        stepCode: '1.4',
        title: 'Ableitungsfunktionen nach Definition & Herleitung',
        subtitle: 'Ableiten per h-Methode (z. B. $f(x)=x^2$, $f(x)=a^x$) und Beweisen einer Ableitungsregel',
        kurzCheck: [
          {
            id: 'kc-1-4-1',
            question: 'Warum darf man in $\\lim_{h \\to 0} \\frac{(x+h)^2 - x^2}{h}$ zunächst nicht einfach $h = 0$ einsetzen?',
            expectedAnswer: 'Weil im Nenner $0$ entsteht (unbestimmter Ausdruck $\\frac{0}{0}$). Erst muss $h$ ausgeklammert und gekürzt werden.',
            feedback: 'Erst für $h \\neq 0$ ist das Kürzen durch $h$ erlaubt – danach darf $h \\to 0$ ausgewertet werden.',
          },
        ],
        erklaerung: {
          kern:
            'Das Ableiten nach Definition bedeutet, den Grenzwert $f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h)-f(x)}{h}$ algebraisch so umzuformen, dass das $h$ im Nenner gekürzt wird. Im sächsischen LK wird außerdem das Herleiten/Beweisen von Ableitungsregeln (z. B. Faktor-, Summen- oder Produktregel) erwartet.',
          herleitung:
            'Beweisidee der Summenregel: $\\frac{(u+v)(x+h)-(u+v)(x)}{h} = \\frac{u(x+h)-u(x)}{h} + \\frac{v(x+h)-v(x)}{h} \\xrightarrow{h\\to 0} u\'(x) + v\'(x)$ nach dem Grenzwertsatz für Summen.',
          notwendigVsHinreichend:
            'Für die Produktregel addiert und subtrahiert man im Zähler den Trickterm $u(x+h)v(x)$. Wichtig: dabei nutzt man, dass eine differenzierbare Funktion $u$ stetig ist ($\\lim_{h\\to 0} u(x+h) = u(x)$).',
          fehlerquellen: [
            'Bei der Produktregel fälschlich $(u \\cdot v)\' = u\' \\cdot v\'$ annehmen.',
            'Den $\\lim_{h \\to 0}$-Operator während der Umformung zu früh weglassen.',
            'Bei $f(x) = a^x$ den Faktor $\\ln(a)$ vergessen: $(a^x)\' = a^x \\cdot \\ln(a)$.',
          ],
          formulas: [
            {
              label: 'Potenzfunktion per h-Methode',
              latex: "(x^2)' = \\lim_{h \\to 0} \\frac{2xh + h^2}{h} = \\lim_{h \\to 0}(2x + h) = 2x",
            },
            {
              label: 'Exponentialfunktion nach Definition',
              latex: "(a^x)' = a^x \\cdot \\lim_{h \\to 0} \\frac{a^h - 1}{h} = a^x \\cdot \\ln(a)",
            },
            {
              label: 'Produktregel-Herleitung',
              latex: "(u \\cdot v)' = u' \\cdot v + u \\cdot v'",
            },
          ],
        },
        musterbeispiel: {
          title: 'Herleitung von f\'(x) für f(x) = x² + 3x',
          task: 'Ermittle die Ableitungsfunktion von $f(x) = x^2 + 3x$ vollständig mithilfe des Differentialquotienten.',
          steps: [
            {
              title: 'Differenzenquotient aufstellen',
              explanation: 'Setze $x + h$ ein und vereinfache den Zähler.',
              math: '\\frac{(x+h)^2 + 3(x+h) - (x^2 + 3x)}{h} = \\frac{x^2 + 2xh + h^2 + 3x + 3h - x^2 - 3x}{h}',
            },
            {
              title: 'h ausklammern und kürzen (h ≠ 0)',
              explanation: 'Alle Terme ohne $h$ heben sich auf.',
              math: '\\frac{h(2x + h + 3)}{h} = 2x + h + 3',
            },
            {
              title: 'Grenzwert h → 0 bilden',
              explanation: 'Den Term $h$ gegen $0$ laufen lassen.',
              math: "f'(x) = \\lim_{h \\to 0}(2x + h + 3) = 2x + 3",
            },
          ],
          result: '$f\'(x) = 2x + 3$.',
        },
        drills: [
          {
            id: 'd-1-4-a',
            mode: 'ohne-hilfsmittel',
            title: 'h-Methode für f(x) = 1/x',
            prompt: 'Leite $f(x) = \\frac{1}{x}$ ($x \\neq 0$) ohne Hilfsmittel direkt über den Differentialquotienten her.',
            hint: 'Bringe $\\frac{1}{x+h} - \\frac{1}{x}$ auf den Hauptnenner $x(x+h)$.',
            steps: [
              {
                title: 'Hauptnenner bilden',
                explanation: 'Zähler zusammenfassen.',
                math: '\\frac{\\frac{x - (x+h)}{x(x+h)}}{h} = \\frac{-h}{h \\cdot x(x+h)} = \\frac{-1}{x(x+h)}',
              },
              {
                title: 'Grenzwert h → 0',
                explanation: 'Jetzt darf $h \\to 0$ gesetzt werden.',
                math: "f'(x) = \\lim_{h \\to 0} \\frac{-1}{x(x+h)} = -\\frac{1}{x^2}",
              },
            ],
            finalAnswer: '$f\'(x) = -\\frac{1}{x^2}$',
          },
          {
            id: 'd-1-4-b',
            mode: 'mit-hilfsmitteln',
            title: 'Definition für a^x numerisch bestätigen (CAS)',
            prompt: 'Bestätige mit dem CAS für $a = 2$ und $a = e$, welchem Wert $\\lim_{h \\to 0} \\frac{a^h - 1}{h}$ entspricht, und formuliere die allgemeine Ableitung von $f(x) = a^x$.',
            steps: [
              {
                title: 'Grenzwert ermitteln',
                explanation: 'Für $a = 2$ ergibt sich $\\approx 0{,}6931 = \\ln(2)$, für $a = e$ exakt $1 = \\ln(e)$.',
                math: "\\lim_{h \\to 0} \\frac{a^h - 1}{h} = \\ln(a) \\implies (a^x)' = a^x \\cdot \\ln(a)",
              },
            ],
            finalAnswer: '$(a^x)\' = a^x \\cdot \\ln(a)$; speziell $(e^x)\' = e^x$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-1-4',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Faktorregel beweisen',
          prompt: 'Beweise die Faktorregel $(c \\cdot u(x))\' = c \\cdot u\'(x)$ mit dem Differentialquotienten.',
          steps: [
            {
              title: 'Faktor c aus dem Grenzwert ziehen',
              explanation: 'Nach dem Grenzwertsatz für konstante Faktoren gilt:',
              math: "\\lim_{h \\to 0} \\frac{c\\,u(x+h)-c\\,u(x)}{h} = c \\cdot \\lim_{h \\to 0}\\frac{u(x+h)-u(x)}{h} = c \\cdot u'(x)",
            },
          ],
          finalAnswer: '$(c \\cdot u)\' = c \\cdot u\'$ bewiesen.',
        },
      },
      {
        id: 'lb-1-5',
        lbId: 'lb-1',
        stepCode: '1.5',
        title: 'Ableitungen ohne & mit Hilfsmitteln',
        subtitle:
          'Ganzrationale, rationale Potenzen, $e^x$, $\\ln x$, $\\sin x$, Verkettungen/Verknüpfungen (keine hilfsmittelfreie Quotientenregel)',
        relatedTopicId: 'ana-2',
        relatedQuestionIds: ['q-ana-2'],
        kurzCheck: [
          {
            id: 'kc-1-5-1',
            question: 'Wie lautet die Ableitung von $f(x) = \\sin(3x)$?',
            options: [
              { id: 'a', label: '$\\cos(3x)$' },
              { id: 'b', label: '$3\\cos(3x)$' },
              { id: 'c', label: '$-3\\cos(3x)$' },
            ],
            correctOptionId: 'b',
            expectedAnswer: '$3\\cos(3x)$',
            feedback: 'Äußere Ableitung $\\cos(3x)$ mal innere Ableitung $3$ (Kettenregel!).',
          },
        ],
        erklaerung: {
          kern:
            'Ohne Hilfsmittel musst du sicher ableiten: ganzrationale Funktionen, Potenzfunktionen mit rationalen Exponenten ($\\sqrt{x} = x^{1/2}$, $\\frac{1}{x^n} = x^{-n}$), $e^x$, $\\ln x$, $\\sin x$ (und $\\cos x$) sowie einfache Produkt- und Kettenregel-Kombinationen. Wichtig: Die Quotientenregel wird im hilfsmittelfreien Teil NICHT verlangt (Brüche ggf. umschreiben). Mit CAS kannst du beliebige Funktionen ableiten.',
          herleitung:
            'Potenzen mit rationalen Exponenten schreibt man zuerst in Potenzschreibweise um, dann greift die allgemeine Potenzregel $(x^q)\' = q\\,x^{q-1}$. Bei $e^{g(x)}$ liefert die Kettenregel $g\'(x)e^{g(x)}$; bei $\\ln(g(x))$ erhält man $\\frac{g\'(x)}{g(x)}$.',
          notwendigVsHinreichend:
            'Prüfe bei jeder Funktion zuerst die Struktur (Summe, Produkt, Verkettung) — erst dann die Regel wählen.',
          fehlerquellen: [
            'Innere Ableitung bei Kettenregel vergessen (besonders bei negativem Vorzeichen wie $e^{-2x}$).',
            'Bei Produktregel nur die Faktoren einzeln ableiten statt $u\'v + uv\'$.',
            '$(\\ln x)\' = \\frac{1}{x}$ mit $(\\sin x)\' = \\cos x$ oder den Vorzeichen von $(\\cos x)\' = -\\sin x$ verwechseln.',
          ],
          formulas: [
            { label: 'Grundableitungen', latex: "(x^q)' = qx^{q-1},\\quad (e^x)' = e^x,\\quad (\\ln x)' = \\frac{1}{x},\\quad (\\sin x)' = \\cos x" },
            { label: 'Produktregel', latex: "(u \\cdot v)' = u' \\cdot v + u \\cdot v'" },
            { label: 'Kettenregel', latex: "(u(v(x)))' = u'(v(x)) \\cdot v'(x)" },
          ],
        },
        musterbeispiel: {
          title: 'Produkt- und Kettenregel kombiniert',
          task: 'Leite $f(x) = (2x - 1) \\cdot e^{-3x}$ vollständig ab und fasse zusammen.',
          steps: [
            {
              title: 'Teilfunktionen bestimmen',
              explanation: '$u(x) = 2x - 1$ und $v(x) = e^{-3x}$ (mit innerer Ableitung $-3$).',
              math: "u'(x) = 2,\\qquad v'(x) = -3e^{-3x}",
            },
            {
              title: 'Produktregel anwenden',
              explanation: '$e^{-3x}$ direkt ausklammern.',
              math: "f'(x) = 2e^{-3x} + (2x - 1)(-3e^{-3x}) = (2 - 6x + 3)e^{-3x} = (5 - 6x)e^{-3x}",
            },
          ],
          result: '$f\'(x) = (5 - 6x)e^{-3x}$.',
        },
        drills: [
          {
            id: 'd-1-5-a',
            mode: 'ohne-hilfsmittel',
            title: 'Produkt-, Ketten- & Potenzregel',
            prompt:
              'Bilde ohne Hilfsmittel die erste Ableitung von:\na) $f(x) = \\sqrt{x} + \\frac{2}{x^3}$\nb) $g(x) = x \\cdot e^{2x}$\nc) $h(x) = \\ln(4x + 1)$',
            steps: [
              {
                title: 'a) Potenzschreibweise',
                explanation: '$f(x) = x^{1/2} + 2x^{-3}$.',
                math: "f'(x) = \\frac{1}{2\\sqrt{x}} - \\frac{6}{x^4}",
              },
              {
                title: 'b) Produkt- & Kettenregel',
                explanation: '$u=x,\\;v=e^{2x}$.',
                math: "g'(x) = (1 + 2x)e^{2x}",
              },
              {
                title: 'c) Kettenregel bei ln',
                explanation: 'Innere Ableitung $4$ durch inneres Argument teilen.',
                math: "h'(x) = \\frac{4}{4x + 1}",
              },
            ],
            finalAnswer: 'a) $\\frac{1}{2\\sqrt{x}} - \\frac{6}{x^4}$, b) $(1+2x)e^{2x}$, c) $\\frac{4}{4x+1}$',
            relatedQuestionId: 'q-ana-2',
          },
          {
            id: 'd-1-5-b',
            mode: 'mit-hilfsmitteln',
            title: 'Beliebige Verkettung mit CAS ableiten',
            prompt:
              'Bestimme mit CAS die Ableitung von $k(x) = \\frac{\\sin(x^2)}{e^{x} + 1}$ und werte $k\'(1)$ auf drei Nachkommastellen gerundet aus.',
            steps: [
              {
                title: 'CAS-Differentiation',
                explanation: 'Mit `diff(k(x), x)` erhält man über die Quotienten- und Kettenregel:',
                math: "k'(x) = \\frac{2x\\cos(x^2)(e^x+1) - \\sin(x^2)e^x}{(e^x+1)^2}",
              },
              {
                title: 'Auswertung an x = 1',
                explanation: 'CAS liefert numerisch (Bogenmaß!).',
                math: "k'(1) \\approx 0{,}124",
              },
            ],
            finalAnswer: '$k\'(1) \\approx 0{,}124$ (Bogenmaß beachten!)',
          },
        ],
        zusatzaufgabe: {
          id: 'z-1-5',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Innere Ableitung mit Vorzeichen',
          prompt: 'Leite $f(x) = (3 - 2x)^4$ ohne Hilfsmittel ab.',
          steps: [
            {
              title: 'Kettenregel anwenden',
              explanation: 'Äußere Ableitung $4(\\dots)^3$, innere Ableitung $-2$.',
              math: "f'(x) = 4(3-2x)^3 \\cdot (-2) = -8(3-2x)^3",
            },
          ],
          finalAnswer: '$f\'(x) = -8(3-2x)^3$',
        },
      },
      {
        id: 'lb-1-6',
        lbId: 'lb-1',
        stepCode: '1.6',
        title: 'Umkehrung des Differenzierens bei Potenzfunktionen',
        subtitle: 'Erste Antiderivative / Rückwärts-Ableiten als Vorbereitung auf die Integralrechnung',
        kurzCheck: [
          {
            id: 'kc-1-6-1',
            question: 'Welche Funktion $F$ erfüllt $F\'(x) = x^3$?',
            options: [
              { id: 'a', label: '$F(x) = 3x^2$' },
              { id: 'b', label: '$F(x) = \\frac{1}{4}x^4 + C$' },
              { id: 'c', label: '$F(x) = \\frac{1}{3}x^4$' },
            ],
            correctOptionId: 'b',
            expectedAnswer: '$F(x) = \\frac{1}{4}x^4 + C$',
            feedback: 'Exponent um $1$ erhöhen ($3 \\to 4$), durch den neuen Exponenten teilen und die Konstante $+C$ nicht vergessen!',
          },
        ],
        erklaerung: {
          kern:
            'Das Umkehren des Differenzierens (Aufleiten) sucht zu einer gegebenen Potenzfunktion $f(x) = a\\,x^n$ ($n \\neq -1$) eine Funktion $F$ mit $F\'(x) = f(x)$. Da Konstanten beim Ableiten wegfallen, unterscheiden sich alle Lösungen nur um eine additive Konstante $C \\in \\mathbb{R}$.',
          herleitung:
            'Probe durch Ableiten: $\\left(\\frac{a}{n+1}x^{n+1} + C\\right)\' = \\frac{a}{n+1}\\cdot(n+1)x^n = a\\,x^n$. Für den Sonderfall $n = -1$ ($x^{-1} = \\frac{1}{x}$) funktioniert die Regel wegen Division durch $0$ nicht – dort hilft $\\ln|x|$.',
          notwendigVsHinreichend:
            'Notwendig und hinreichend dafür, dass $F$ eine Stammfunktion von $f$ ist, lautet $F\'(x) = f(x)$ für alle $x \\in D_f$.',
          fehlerquellen: [
            'Die Konstante $+C$ bei der allgemeinen Lösung vergessen.',
            'Potenzregel bei $n = -1$ anwenden wollen.',
            'Bei rationalen Exponenten wie $x^{1/2}$ falsch durch $\\frac{3}{2}$ teilen (Kehrwert ist $\\frac{2}{3}$!).',
          ],
          formulas: [
            { label: 'Rückwärts-Potenzregel ($n \\neq -1$)', latex: "f(x) = x^n \\implies F(x) = \\frac{1}{n+1}x^{n+1} + C" },
            { label: 'Sonderfall $n = -1$', latex: "f(x) = \\frac{1}{x} \\implies F(x) = \\ln|x| + C" },
          ],
        },
        musterbeispiel: {
          title: 'Potenzfunktion mit Wurzel umgekehrt ableiten',
          task: 'Finde eine Funktion $F$ mit $F\'(x) = 6\\sqrt{x} - \\frac{2}{x^2}$ und $F(1) = 7$.',
          steps: [
            {
              title: 'Potenzschreibweise',
              explanation: 'Schreibe als Summe von Potenzen.',
              math: "f(x) = 6x^{1/2} - 2x^{-2}",
            },
            {
              title: 'Rückwärts ableiten',
              explanation: 'Exponent $+1$, dann durch neuen Exponenten dividieren.',
              math: 'F(x) = 6 \\cdot \\frac{2}{3}x^{3/2} - 2 \\cdot \\frac{1}{-1}x^{-1} + C = 4x^{3/2} + \\frac{2}{x} + C',
            },
            {
              title: 'Konstante C bestimmen',
              explanation: 'Bedingung $F(1) = 7$ einsetzen.',
              math: 'F(1) = 4 + 2 + C = 7 \\implies C = 1',
            },
          ],
          result: '$F(x) = 4x^{3/2} + \\frac{2}{x} + 1$.',
        },
        drills: [
          {
            id: 'd-1-6-a',
            mode: 'ohne-hilfsmittel',
            title: 'Rückwärts-Differenzieren',
            prompt: 'Bestimme ohne Hilfsmittel die allgemeine Funktion $F$ zu $f(x) = 5x^4 - 4x + \\frac{3}{x^2}$ und überprüfe dein Ergebnis durch Ableiten.',
            steps: [
              {
                title: 'Einzeln umkehren',
                explanation: 'Summenregel rückwärts anwenden.',
                math: 'F(x) = x^5 - 2x^2 - \\frac{3}{x} + C',
              },
            ],
            finalAnswer: '$F(x) = x^5 - 2x^2 - \\frac{3}{x} + C$',
          },
          {
            id: 'd-1-6-b',
            mode: 'mit-hilfsmitteln',
            title: 'Spezielle Lösung durch Punkt',
            prompt: 'Bestimme diejenige Funktion $F$ mit $F\'(x) = 3x^{1/2} + 2x^3$, deren Graph durch $P(4\\mid 150)$ verläuft.',
            steps: [
              {
                title: 'Allgemeine Lösung & Einsetzen',
                explanation: '$F(x) = 2x^{3/2} + \\frac{1}{2}x^4 + C$. Einsetzen von $x = 4$:',
                math: 'F(4) = 2\\cdot 8 + \\frac{1}{2}\\cdot 256 + C = 16 + 128 + C = 150 \\implies C = 6',
              },
            ],
            finalAnswer: '$F(x) = 2x^{3/2} + 0{,}5x^4 + 6$',
          },
        ],
        zusatzaufgabe: {
          id: 'z-1-6',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Gebrochener Exponent',
          prompt: 'Gib alle Funktionen $F$ mit $F\'(x) = x^{-1/2}$ an.',
          steps: [
            {
              title: 'Regel anwenden',
              explanation: '$-\\frac{1}{2} + 1 = \\frac{1}{2}$, Division durch $\\frac{1}{2}$ entspricht Multiplikation mit $2$.',
              math: 'F(x) = 2x^{1/2} + C = 2\\sqrt{x} + C',
            },
          ],
          finalAnswer: '$F(x) = 2\\sqrt{x} + C$',
        },
      },
      {
        id: 'lb-1-7',
        lbId: 'lb-1',
        stepCode: '1.7',
        title: 'Kurvendiskussion & graphisches Differenzieren',
        subtitle:
          'D/W in Intervall- & Mengenschreibweise, Extrema, Wendepunkte, Null-/Polstellen, Monotonie, Symmetrie, Asymptoten, f\'-Graph & Polynomdivision (CAS)',
        relatedTopicId: 'ana-1',
        relatedQuestionIds: ['q-ana-1', 'iqb-2026-ana-2-1'],
        kurzCheck: [
          {
            id: 'kc-1-7-1',
            question: 'Welche Aussage gilt für einen Wendepunkt bei $x_W$?',
            options: [
              { id: 'a', label: '$f\'\'(x_W) = 0$ reicht immer aus.' },
              { id: 'b', label: '$f\'\'(x_W) = 0$ ist notwendig; ein VZW von $f\'\'$ (oder $f\'\'\'(x_W) \\neq 0$) ist hinreichend.' },
            ],
            correctOptionId: 'b',
            expectedAnswer: '$f\'\'(x_W) = 0$ ist nur notwendig, nicht hinreichend.',
            feedback: 'Gegenbeispiel: $f(x) = x^4$ hat $f\'\'(0) = 0$, aber einen Tiefpunkt und KEINEN Wendepunkt!',
          },
        ],
        erklaerung: {
          kern:
            'Eine vollständige LK-Funktionsuntersuchung umfasst: Definitions- und Wertebereich (Intervall- und Mengenschreibweise), Symmetrie ($f(-x) = f(x)$ bzw. $-f(x)$), Verhalten im Unendlichen & Asymptoten, Polstellen, Nullstellen (bei Grad $\\ge 3$ Polynomdivision mit CAS), Monotonie, lokale UND globale Extrema (Randwerte prüfen!), Krümmung & Wendepunkte sowie das Skizzieren des Ableitungsgraphen.',
          herleitung:
            'Zusammenhang $f \\leftrightarrow f\'$: Nullstelle von $f\'$ mit VZW $+ \\to -$ bedeutet Hochpunkt von $f$; VZW $- \\to +$ bedeutet Tiefpunkt; Extrempunkt von $f\'$ entspricht Wendepunkt von $f$.',
          notwendigVsHinreichend:
            'Extremum: Notwendig $f\'(x_E)=0$; hinreichend VZW von $f\'$ oder $f\'\'(x_E) \\neq 0$. Wendepunkt: Notwendig $f\'\'(x_W)=0$; hinreichend VZW von $f\'\'$ oder $f\'\'\'(x_W) \\neq 0$. Bei globalen Extrema auf $[a;b]$ müssen zusätzlich die Randwerte $f(a), f(b)$ verglichen werden!',
          fehlerquellen: [
            'Bei globalen Extrema die Intervallränder vergessen.',
            'Nur $x_E$ angeben statt des kompletten Punkts $E(x_E \\mid f(x_E))$.',
            'Asymptote durch Polynomdivision (CAS) nicht vom gebrochenen Restterm trennen.',
          ],
          formulas: [
            { label: 'Symmetrie', latex: 'f(-x)=f(x)\\text{ (y-Achse)},\\quad f(-x)=-f(x)\\text{ (Ursprung)}' },
            { label: 'Lokales Extremum', latex: "f'(x_E)=0 \\;\\land\\; f''(x_E)\\lessgtr 0" },
            { label: 'Wendepunkt', latex: "f''(x_W)=0 \\;\\land\\; f'''(x_W)\\neq 0" },
          ],
        },
        musterbeispiel: {
          title: 'Vollständige Kurz-Diskussion von f(x) = x³ - 3x',
          task: 'Bestimme Symmetrie, lokale Extrema, globale Extrema auf $[-2; 3]$ und den Wendepunkt von $f(x) = x^3 - 3x$.',
          steps: [
            {
              title: 'Symmetrie & Ableitungen',
              explanation: 'Nur ungerade Exponenten $\\implies$ punktsymmetrisch zum Ursprung.',
              math: "f'(x) = 3x^2 - 3,\\quad f''(x) = 6x,\\quad f'''(x) = 6",
            },
            {
              title: 'Lokale Extrema',
              explanation: '$f\'(x) = 0 \\iff x = \\pm 1$; mit $f\'\'$ klassifizieren.',
              math: "f''(-1)=-6<0 \\Rightarrow H(-1\\mid 2);\\quad f''(1)=6>0 \\Rightarrow T(1\\mid -2)",
            },
            {
              title: 'Randwerte & globale Extrema auf [-2; 3]',
              explanation: '$f(-2)=-2$, $f(3)=18$. Vergleiche mit $H$ und $T$.',
              math: 'G_{\\max}(3\\mid 18),\\quad G_{\\min}(-2\\mid -2)\\text{ und }G_{\\min}(1\\mid -2)',
            },
            {
              title: 'Wendepunkt',
              explanation: '$f\'\'(x)=0 \\iff x=0$, $f\'\'\'(0)=6\\neq 0$.',
              math: 'W(0\\mid 0)',
            },
          ],
          result: 'Symmetrisch zum Ursprung; $H(-1|2)$, $T(1|-2)$, $W(0|0)$; auf $[-2;3]$ globales Max. bei $(3|18)$.',
        },
        drills: [
          {
            id: 'd-1-7-a',
            mode: 'ohne-hilfsmittel',
            title: 'Extrema & Wendepunkt ohne Hilfsmittel',
            prompt: 'Bestimme für $f(x) = \\frac{1}{3}x^3 - x^2 - 3x$ ohne Hilfsmittel lokale Extrema, den Wendepunkt sowie den Monotoniebereich, in dem $f$ streng monoton fällt.',
            steps: [
              {
                title: 'Ableitungen',
                explanation: 'Zweimal ableiten.',
                math: "f'(x) = x^2 - 2x - 3 = (x-3)(x+1),\\quad f''(x) = 2x - 2",
              },
              {
                title: 'Extrema & Monotonie',
                explanation: '$f\'(x) < 0$ zwischen den Nullstellen $-1$ und $3$.',
                math: 'H(-1\\mid \\tfrac{5}{3}),\\quad T(3\\mid -9),\\quad W(1\\mid -\\tfrac{11}{3})',
              },
            ],
            finalAnswer: '$H(-1|\\frac{5}{3})$, $T(3|-9)$, $W(1|-\\frac{11}{3})$; streng monoton fallend auf $[-1; 3]$.',
            relatedQuestionId: 'q-ana-1',
          },
          {
            id: 'd-1-7-b',
            mode: 'mit-hilfsmitteln',
            title: 'Polynomdivision & schräge Asymptote (CAS)',
            prompt: 'Führe für $g(x) = \\frac{x^3 + 2x}{x^2 - 1}$ mittels CAS eine Polynomdivision durch und gib Definitionsbereich, Polstellen und Gleichung der Asymptote an.',
            steps: [
              {
                title: 'Polstellen & Definitionsbereich',
                explanation: 'Nenner $x^2 - 1 = 0 \\iff x = \\pm 1$ (Zähler dort $\\neq 0$).',
                math: 'D_g = \\mathbb{R}\\setminus\\{-1; 1\\}',
              },
              {
                title: 'Polynomdivision',
                explanation: 'CAS `propFrac(g(x))` liefert Ganzteil plus Restterm:',
                math: 'g(x) = x + \\frac{3x}{x^2 - 1} \\implies a(x) = x',
              },
            ],
            finalAnswer: '$D_g = \\mathbb{R}\\setminus\\{-1;1\\}$, Polstellen $x=\\pm 1$, schräge Asymptote $y = x$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-1-7',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: f\'(x) = 0 ≠ immer Extrempunkt',
          prompt: 'Zeige für $f(x) = x^3$ an $x = 0$, dass $f\'(0)=0$ gilt, aber KEIN Extrempunkt vorliegt.',
          steps: [
            {
              title: 'VZW von f\' prüfen',
              explanation: '$f\'(x) = 3x^2 \\ge 0$ links und rechts von $0$. Kein Vorzeichenwechsel!',
              math: "f'(-1) = 3 > 0,\\; f'(0) = 0,\\; f'(1) = 3 > 0 \\Rightarrow \\text{Sattelpunkt } S(0\\mid 0)",
            },
          ],
          finalAnswer: 'Kein Extremum, sondern Sattelpunkt $S(0\\mid 0)$.',
        },
      },
      {
        id: 'lb-1-8',
        lbId: 'lb-1',
        stepCode: '1.8',
        title: 'Steckbriefaufgaben (Gleichungssysteme)',
        subtitle: 'Bestimmen ganzrationaler Funktionen: ohne Hilfsmittel bis 3 Unbekannte, mit CAS > 3 Unbekannte',
        relatedTopicId: 'ana-2',
        kurzCheck: [
          {
            id: 'kc-1-8-1',
            question: 'Welche zwei Gleichungen liefert „hat an $x = 2$ den Tiefpunkt $T(2\\mid -1)$“?',
            expectedAnswer: '$f(2) = -1$ und $f\'(2) = 0$.',
            feedback: 'Der Punkt liefert den Funktionswert, die Eigenschaft „Tiefpunkt“ liefert waagerechte Tangente $f\'(2) = 0$ (und zur Probe später $f\'\'(2) > 0$).',
          },
        ],
        erklaerung: {
          kern:
            'Eine ganzrationale Funktion $n$-ten Grades hat $n+1$ Parameter ($a_n, \\dots, a_0$). Jeder Hinweis aus dem Aufgabentext wird in eine lineare Gleichung übersetzt. Symmetrien reduzieren die Anzahl der Unbekannten sofort drastisch (z. B. Achsensymmetrie $\\implies$ nur gerade Exponenten).',
          herleitung:
            'Aus den Bedingungen entsteht ein lineares Gleichungssystem (LGS) $A\\cdot \\vec{x} = \\vec{b}$ — genau hier greift LB 2 (Matrizen / Gauß-Jordan)!',
          notwendigVsHinreichend:
            'Ein Wendepunkt $W(x_0|y_0)$ liefert $f(x_0)=y_0$ und $f\'\'(x_0)=0$ (notwendige Bedingung). Nach dem Lösen sollte man stets kurz prüfen, ob die gesuchte Eigenschaft tatsächlich erfüllt ist.',
          fehlerquellen: [
            'Bei „berührt die x-Achse bei $x_0$“ vergessen, dass das ZWEI Bedingungen sind: $f(x_0)=0$ UND $f\'(x_0)=0$.',
            '„Parallel zur Geraden $y=4x+2$“ fälschlich als $f(x_0)=4$ statt $f\'(x_0)=4$ übersetzen.',
          ],
          formulas: [
            { label: 'Wendetangente bei $(x_0|y_0)$ mit Steigung $m$', latex: "f(x_0)=y_0,\\quad f'(x_0)=m,\\quad f''(x_0)=0" },
            { label: 'Sattelpunkt bei $(x_0|y_0)$', latex: "f(x_0)=y_0,\\quad f'(x_0)=0,\\quad f''(x_0)=0" },
          ],
        },
        musterbeispiel: {
          title: 'Parabel mit 3 Bedingungen (ohne Hilfsmittel)',
          task: 'Bestimme die Parabel $f(x) = ax^2 + bx + c$, die durch $A(0\\mid 3)$ verläuft und den Scheitelpunkt $S(2\\mid -1)$ besitzt.',
          steps: [
            {
              title: 'Gleichungen aufstellen',
              explanation: '$f(0) = 3$, $f(2) = -1$ und $f\'(2) = 0$.',
              math: 'c = 3;\\quad 4a + 2b + 3 = -1;\\quad 4a + b = 0',
            },
            {
              title: 'LGS lösen',
              explanation: 'Aus $4a + b = 0$ folgt $b = -4a$. Einsetzen in Gleichung 2:',
              math: '4a - 8a = -4 \\implies a = 1,\\quad b = -4,\\quad c = 3',
            },
          ],
          result: '$f(x) = x^2 - 4x + 3$.',
        },
        drills: [
          {
            id: 'd-1-8-a',
            mode: 'ohne-hilfsmittel',
            title: 'Kubische Funktion mit Ursprungssymmetrie',
            prompt: 'Bestimme ohne Hilfsmittel eine zum Ursprung punktsymmetrische Funktion 3. Grades, die bei $H(1\\mid 2)$ einen Hochpunkt hat.',
            hint: 'Ansatz: $f(x) = ax^3 + bx$ (nur 2 Unbekannte!).',
            steps: [
              {
                title: 'Bedingungen einsetzen',
                explanation: '$f(1) = 2$ und $f\'(1) = 0$.',
                math: 'a + b = 2;\\quad 3a + b = 0 \\implies 2a = -2 \\implies a = -1,\\; b = 3',
              },
            ],
            finalAnswer: '$f(x) = -x^3 + 3x$',
          },
          {
            id: 'd-1-8-b',
            mode: 'mit-hilfsmitteln',
            title: 'Funktion 4. Grades mit CAS bestimmen',
            prompt: 'Eine ganzrationale Funktion 4. Grades hat einen Sattelpunkt im Ursprung $S(0\\mid 0)$ und bei $T(3\\mid -\\frac{27}{4})$ einen Tiefpunkt. Bestimme den Funktionsterm.',
            steps: [
              {
                title: '5 Bedingungen übersetzen',
                explanation: '$f(0)=0,\\; f\'(0)=0,\\; f\'\'(0)=0 \\implies c=d=e=0$, also $f(x)=ax^4+bx^3$.',
                math: '81a + 27b = -\\tfrac{27}{4};\\quad 108a + 27b = 0 \\implies a = \\tfrac{1}{4},\\; b = -1',
              },
            ],
            finalAnswer: '$f(x) = \\frac{1}{4}x^4 - x^3$',
          },
        ],
        zusatzaufgabe: {
          id: 'z-1-8',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Berührbedingung',
          prompt: 'Formuliere alle Gleichungen (ohne zu lösen) für: „Eine Funktion 3. Grades hat bei $x = 0$ eine Nullstelle, berührt dort die Gerade $y = 2x$ und hat bei $x = 2$ einen Extrempunkt.“',
          steps: [
            {
              title: 'Vier Gleichungen ablesen',
              explanation: 'Nullstelle, Steigung bei $0$, Extremstelle bei $2$. (Hinweis: 3 Gleichungen bestimmen 3 Parameter; falls Punkt $(2|y)$ fehlt, bleibt $f(0)=0, f\'(0)=2, f\'(2)=0$.)',
              math: "f(0) = 0,\\quad f'(0) = 2,\\quad f'(2) = 0",
            },
          ],
          finalAnswer: '$f(0)=0$, $f\'(0)=2$, $f\'(2)=0$ (für eindeutige Bestimmung fehlt noch eine 4. Angabe).',
        },
      },
      {
        id: 'lb-1-9',
        lbId: 'lb-1',
        stepCode: '1.9',
        title: 'Extremwertprobleme (inner- & außermathematisch)',
        subtitle: 'Zielfunktion, Nebenbedingung, Definitionsbereich, hinreichendes Kriterium & Randwertkontrolle',
        relatedTopicId: 'ana-2',
        relatedQuestionIds: ['q-ana-2b'],
        kurzCheck: [
          {
            id: 'kc-1-9-1',
            question: 'Welche 5 Schritte gehören zwingend zu jeder vollständigen Extremwertaufgabe im LK?',
            expectedAnswer: '1) Hauptbedingung/Zielfunktion, 2) Nebenbedingung, 3) Einsetzen + Definitionsbereich, 4) Extremwert bestimmen (notw. & hinr. Bed. + Ränder), 5) Rückrechnung & Antwortsatz.',
            feedback: 'Besonders der sinnvolle Definitionsbereich und die Randwertprüfung kosten im Abitur oft Punkte, wenn sie fehlen.',
          },
        ],
        erklaerung: {
          kern:
            'Bei Extremwertproblemen soll eine geometrische, physikalische oder ökonomische Größe unter einer Nebenbedingung maximiert oder minimiert werden. Nach Einsetzen der Nebenbedingung entsteht eine Zielfunktion $Z(x)$ in genau einer Variablen.',
          herleitung:
            'Das globale Extremum liegt entweder an einer inneren Extremstelle ($Z\'(x)=0$ mit hinr. Bedingung) oder an einem Randpunkt des zulässigen Definitionsbereichs.',
          notwendigVsHinreichend:
            '$Z\'(x)=0$ ist nur notwendig. Immer $Z\'\'(x)\\lessgtr 0$ (oder VZW) UND die Randwerte von $D_Z$ prüfen!',
          fehlerquellen: [
            'Keinen sinnvollen Definitionsbereich (z. B. Längen $> 0$) angeben.',
            'Am Ende nur $x$ berechnen statt alle gefragten Maße und den maximalen/minimalen Wert.',
          ],
          formulas: [
            { label: 'Optimierungsschema', latex: 'Z(x,y) \\xrightarrow{\\text{NB: }y=g(x)} Z(x),\\; x\\in D_Z \\implies Z\'(x)=0' },
          ],
        },
        musterbeispiel: {
          title: 'Maximales Rechteck mit festem Umfang',
          task: 'Ein $20\\,\\text{m}$ langer Zaun begrenzt ein rechteckiges Gehege. Bestimme die Seitenlängen für maximalen Flächeninhalt.',
          steps: [
            {
              title: 'Haupt- & Nebenbedingung',
              explanation: 'Fläche $A = a \\cdot b$, Umfang $2a + 2b = 20 \\implies b = 10 - a$.',
              math: 'A(a) = a(10 - a) = 10a - a^2,\\quad D_A = [0; 10]',
            },
            {
              title: 'Extremum bestimmen',
              explanation: 'Ableiten und prüfen.',
              math: "A'(a) = 10 - 2a = 0 \\implies a = 5;\\quad A''(5) = -2 < 0\\text{ (Max.)}",
            },
            {
              title: 'Randwerte & zweite Seite',
              explanation: '$A(0)=A(10)=0 < A(5)=25$; $b = 10 - 5 = 5$.',
              math: 'a = 5\\,\\text{m},\\; b = 5\\,\\text{m},\\; A_{\\max} = 25\\,\\text{m}^2',
            },
          ],
          result: 'Ein Quadrat mit $5\\,\\text{m} \\times 5\\,\\text{m}$ liefert $A_{\\max} = 25\\,\\text{m}^2$.',
        },
        drills: [
          {
            id: 'd-1-9-a',
            mode: 'ohne-hilfsmittel',
            title: 'Gehege an einer Hauswand',
            prompt: 'Ein $16\\,\\text{m}$ langer Zaun begrenzt ein rechteckiges Gehege an einer bestehenden Hauswand (nur 3 Seiten einzäunen!). Bestimme die Seitenlängen für maximalen Flächeninhalt.',
            steps: [
              {
                title: 'Zielfunktion',
                explanation: 'NB: $2a + b = 16 \\implies b = 16 - 2a$.',
                math: 'A(a) = a(16 - 2a) = 16a - 2a^2,\\quad D_A = [0; 8]',
              },
              {
                title: 'Ableiten & prüfen',
                explanation: '$A\'(a) = 16 - 4a = 0 \\implies a = 4$, $A\'\'(4) = -4 < 0$.',
                math: 'a = 4\\,\\text{m},\\quad b = 8\\,\\text{m},\\quad A_{\\max} = 32\\,\\text{m}^2',
              },
            ],
            finalAnswer: '$a = 4\\,\\text{m}$, $b = 8\\,\\text{m}$, $A_{\\max} = 32\\,\\text{m}^2$.',
            relatedQuestionId: 'q-ana-2b',
          },
          {
            id: 'd-1-9-b',
            mode: 'mit-hilfsmitteln',
            title: 'Zylindrische Dose mit minimalem Material (CAS)',
            prompt: 'Eine zylindrische Konservendose (mit Boden und Deckel) soll das Volumen $V = 1000\\,\\text{cm}^3$ haben. Bestimme Radius $r$ und Höhe $h$ für minimalen Oberflächeninhalt $O$.',
            steps: [
              {
                title: 'Zielfunktion aufstellen',
                explanation: 'Aus $V = \\pi r^2 h = 1000$ folgt $h = \\frac{1000}{\\pi r^2}$.',
                math: 'O(r) = 2\\pi r^2 + \\frac{2000}{r},\\quad r > 0',
              },
              {
                title: 'Extremum bestimmen',
                explanation: '$O\'(r) = 4\\pi r - \\frac{2000}{r^2} = 0$.',
                math: 'r = \\sqrt[3]{\\frac{500}{\\pi}} \\approx 5{,}42\\,\\text{cm},\\quad h = 2r \\approx 10{,}84\\,\\text{cm}',
              },
            ],
            finalAnswer: '$r \\approx 5{,}42\\,\\text{cm}$, $h \\approx 10{,}84\\,\\text{cm}$ ($O_{\\min} \\approx 553{,}6\\,\\text{cm}^2$).',
          },
        ],
        zusatzaufgabe: {
          id: 'z-1-9',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Maximales Produkt',
          prompt: 'Zwei nichtnegative Zahlen haben die Summe $12$. Bestimme die Zahlen so, dass ihr Produkt maximal wird.',
          steps: [
            {
              title: 'Zielfunktion',
              explanation: '$y = 12 - x$, $P(x) = x(12-x) = 12x - x^2$, $D_P = [0; 12]$.',
              math: "P'(x) = 12 - 2x = 0 \\implies x = 6,\\; P''(6) = -2 < 0",
            },
          ],
          finalAnswer: '$x = 6$ und $y = 6$ ($P_{\\max} = 36$).',
        },
      },
      {
        id: 'lb-1-10',
        lbId: 'lb-1',
        stepCode: '1.10',
        title: 'Regression mit dem CAS',
        subtitle: 'Bestimmen geeigneter Funktionsgleichungen aus Messwerttabellen (Methode der kleinsten Quadrate)',
        kurzCheck: [
          {
            id: 'kc-1-10-1',
            question: 'Was unterscheidet eine Regression von einer Steckbriefaufgabe (Interpolation)?',
            expectedAnswer: 'Bei der Steckbriefaufgabe liegen alle gegebenen Punkte exakt auf dem Graphen. Bei der Regression wird ein Modell optimal an (fehlerbehaftete) Messdaten angenähert.',
            feedback: 'Regression minimiert die Summe der quadrierten vertikalen Abweichungen (Residuen) und bewertet die Modellgüte z. B. über $R^2$.',
          },
        ],
        erklaerung: {
          kern:
            'In Sachkontexten (Bevölkerungswachstum, Abkühlung, Schwingung, Bremsweg) erhältst du Messpunkte. Mit dem CAS wählst du einen passenden Modelltyp (linear, quadratisch, kubisch, exponentiell, logarithmisch, sinusförmig) und berechnest die Ausgleichsfunktion.',
          herleitung:
            'Das CAS minimiert $S = \\sum_{i=1}^n (y_i - f(x_i))^2$. Das Bestimmtheitsmaß $R^2 \\in [0; 1]$ gibt an, wie gut das Modell die Streuung erklärt ($R^2 \\approx 1$ bedeutet sehr gute Passung).',
          notwendigVsHinreichend:
            'Ein hohes $R^2$ allein beweist noch nicht, dass das Modell außerhalb des Messintervalls (Extrapolation!) sinnvoll bleibt – stets Sachkontext und Globalverhalten prüfen!',
          fehlerquellen: [
            'Ohne Streudiagramm blind ein Polynom hohen Grades wählen (Overfitting!).',
            'Parameter im Ergebnis zu stark runden und dann mit den gerundeten Werten weiterrechnen.',
          ],
          formulas: [
            { label: 'Methode der kleinsten Quadrate', latex: 'S = \\sum_{i=1}^n \\bigl(y_i - f(x_i)\\bigr)^2 \\to \\min' },
            { label: 'Exponentielles Modell', latex: 'f(t) = a \\cdot b^t = a \\cdot e^{kt},\\quad k = \\ln(b)' },
          ],
        },
        musterbeispiel: {
          title: 'Modellwahl & exponentielle Regression',
          task: 'Gegeben sind Messwerte $(0\\mid 100)$, $(1\\mid 121)$, $(2\\mid 144)$, $(3\\mid 173)$. Welcher Modelltyp passt am besten und wie lautet die Prognose für $t = 5$?',
          steps: [
            {
              title: 'Wachstumsquotienten prüfen',
              explanation: '$\\frac{121}{100}=1{,}21$, $\\frac{144}{121}\\approx 1{,}19$, $\\frac{173}{144}\\approx 1{,}20$ $\\implies$ nahezu konstant $\\approx 1{,}2$!',
              math: 'f(t) \\approx 100 \\cdot 1{,}2^t',
            },
            {
              title: 'Prognose für t = 5',
              explanation: 'Wert berechnen und sachgerecht runden.',
              math: 'f(5) \\approx 100 \\cdot 1{,}2^5 \\approx 248{,}8',
            },
          ],
          result: 'Exponentielles Modell $f(t) \\approx 100 \\cdot 1{,}2^t$, Prognose $f(5) \\approx 249$.',
        },
        drills: [
          {
            id: 'd-1-10-a',
            mode: 'mit-hilfsmitteln',
            title: 'CAS-Regression & Modellkritik',
            prompt: 'Eine Bakterienkultur wächst von $t=0$ ($200$) über $t=2$ ($312$), $t=4$ ($488$) zu $t=6$ ($762$). Führe im CAS eine exponentielle Regression durch und bewerte, warum ein kubisches Polynom trotz $R^2=1$ für $t=20$ ungeeignet sein kann.',
            steps: [
              {
                title: 'Exponentielle Regression',
                explanation: 'Wachstumsfaktor pro 2 h ist $\\approx 1{,}56$, also pro Stunde $\\sqrt{1{,}56} \\approx 1{,}25$.',
                math: 'N(t) \\approx 200 \\cdot 1{,}25^t',
              },
              {
                title: 'Modellkritik',
                explanation: 'Ein Polynom 3. Grades interpoliert 4 Punkte immer mit $R^2 = 1$, kann aber außerhalb des Datenbereichs stark abfallen oder oszillieren (Overfitting).',
              },
            ],
            finalAnswer: '$N(t) \\approx 200 \\cdot 1{,}25^t$; Modellgüte niemals nur über $R^2$ beurteilen.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-1-10',
          mode: 'mit-hilfsmitteln',
          title: 'Zusatz-Gate: Linear vs. Quadratisch erkennen',
          prompt: 'Prüfe für die Tabelle $(0|1), (1|3), (2|9), (3|19)$ anhand der Differenzen, ob ein lineares oder quadratisches Modell exakt passt.',
          steps: [
            {
              title: '1. und 2. Differenzen bilden',
              explanation: '1. Differenzen: $2, 6, 10$ (nicht konstant). 2. Differenzen: $4, 4$ (konstant!).',
              math: 'f(x) = 2x^2 + 1',
            },
          ],
          finalAnswer: 'Konstante 2. Differenzen $\\implies$ exakt quadratisch: $f(x) = 2x^2 + 1$.',
        },
      },
    ],
  },
  {
    id: 'lb-2',
    code: 'LB 2',
    title: 'Matrizen',
    hoursLabel: '6 Ustd.',
    isOptional: false,
    area: 'geometrie',
    shortDescription:
      'LGS in Matrizenschreibweise, Matrizenmultiplikation (inkl. Nicht-Kommutativität), Gauß-Jordan-Verfahren & Einsatzbeispiele.',
    prerequisiteHint: 'Empfohlen vorzuziehen, falls du beim Lösen von LGS (3 Unbekannte) sofort absolut sicher sein willst.',
    steps: [
      {
        id: 'lb-2-1',
        lbId: 'lb-2',
        stepCode: '2.1',
        title: 'LGS in Matrizenschreibweise',
        subtitle: 'Darstellen linearer Gleichungssysteme mit drei Unbekannten als $A \\cdot \\vec{x} = \\vec{b}$',
        relatedTopicId: 'geo-1',
        relatedQuestionIds: ['iqb-2026-agla1-2-1'],
        kurzCheck: [
          {
            id: 'kc-2-1-1',
            question: 'Welche Einträge stehen in der Koeffizientenmatrix $A$, wenn in einer Gleichung die Variable $y$ fehlt?',
            options: [
              { id: 'a', label: 'Eine $1$' },
              { id: 'b', label: 'Eine $0$' },
              { id: 'c', label: 'Die Spalte wird weggelassen' },
            ],
            correctOptionId: 'b',
            expectedAnswer: 'Eine $0$.',
            feedback: 'Jede fehlende Variable entspricht dem Koeffizienten $0$ und darf nicht einfach weggelassen werden!',
          },
        ],
        erklaerung: {
          kern:
            'Ein lineares Gleichungssystem mit 3 Gleichungen und 3 Unbekannten wird kompakt als $A \\cdot \\vec{x} = \\vec{b}$ bzw. als erweiterte Koeffizientenmatrix $(A \\mid \\vec{b})$ notiert. Dabei stehen die Koeffizienten von $x, y, z$ streng spaltenweise geordnet.',
          herleitung:
            'Jede Zeile der Matrix-Vektor-Multiplikation $A\\cdot \\vec{x}$ reproduziert genau eine Gleichung des LGS: $a_{i1}x + a_{i2}y + a_{i3}z = b_i$.',
          notwendigVsHinreichend:
            'Alle Gleichungen müssen zuerst in die Normalform $a_1x + a_2y + a_3z = b$ gebracht werden (Variablen links geordnet, Konstanten rechts).',
          fehlerquellen: [
            'Vorzeichen beim Umsortieren von rechts nach links vergessen.',
            'Vertauschte Spaltenreihenfolge zwischen zwei Gleichungen.',
          ],
          formulas: [
            {
              label: 'Matrizengleichung',
              latex: '\\begin{pmatrix} a_{11} & a_{12} & a_{13} \\\\ a_{21} & a_{22} & a_{23} \\\\ a_{31} & a_{32} & a_{33} \\end{pmatrix} \\cdot \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = \\begin{pmatrix} b_1 \\\\ b_2 \\\\ b_3 \\end{pmatrix}',
            },
          ],
        },
        musterbeispiel: {
          title: 'LGS sauber in (A | b) übertragen',
          task: 'Stelle $2x - z = 5$, $y + 3x = 1$, $4z - 2y + x = 0$ in der Form $A\\cdot\\vec{x}=\\vec{b}$ dar.',
          steps: [
            {
              title: 'Gleichungen sortieren',
              explanation: 'Reihenfolge $x, y, z$ links, Konstanten rechts.',
              math: '\\begin{aligned} 2x + 0y - 1z &= 5 \\\\ 3x + 1y + 0z &= 1 \\\\ 1x - 2y + 4z &= 0 \\end{aligned}',
            },
            {
              title: 'Matrixschreibweise',
              explanation: 'Koeffizienten in $A$, rechte Seite in $\\vec{b}$.',
              math: '\\begin{pmatrix} 2 & 0 & -1 \\\\ 3 & 1 & 0 \\\\ 1 & -2 & 4 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 1 \\\\ 0 \\end{pmatrix}',
            },
          ],
          result: 'Saubere Darstellung mit expliziten Nullen für fehlende Variablen.',
        },
        drills: [
          {
            id: 'd-2-1-a',
            mode: 'ohne-hilfsmittel',
            title: 'LGS ↔ Matrixschreibweise',
            prompt: 'Übertrage das LGS $x + 2y = 4$, $3y - z = 2$, $2x + 5z = -1$ in die erweiterte Koeffizientenmatrix $(A \\mid \\vec{b})$.',
            steps: [
              {
                title: 'Koeffizienten ablesen',
                explanation: 'Fehlende Variablen mit $0$ besetzen.',
                math: '\\left(\\begin{array}{ccc|c} 1 & 2 & 0 & 4 \\\\ 0 & 3 & -1 & 2 \\\\ 2 & 0 & 5 & -1 \\end{array}\\right)',
              },
            ],
            finalAnswer: 'Zeilen: $(1,2,0|4)$, $(0,3,-1|2)$, $(2,0,5|-1)$.',
          },
          {
            id: 'd-2-1-b',
            mode: 'mit-hilfsmitteln',
            title: 'Matrixgleichung lesen & prüfen (CAS)',
            prompt: 'Prüfe durch Einsetzen von $\\vec{x} = (1; 2; -1)^T$, ob es Lösung des obigen LGS ist.',
            steps: [
              {
                title: 'Zeilenprobe',
                explanation: 'In alle drei Gleichungen einsetzen.',
                math: '1+4=5 \\neq 4',
              },
            ],
            finalAnswer: 'Nein, bereits die erste Gleichung ist verletzt ($5 \\neq 4$).',
          },
        ],
        zusatzaufgabe: {
          id: 'z-2-1',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Umgekehrte Richtung',
          prompt: 'Schreibe $\\left(\\begin{array}{ccc|c} 2 & 0 & -3 & 1 \\\\ 0 & 1 & 4 & -2 \\end{array}\\right)$ zurück als Gleichungssystem.',
          steps: [
            {
              title: 'Gleichungen auslesen',
              explanation: 'Spalten entsprechen $x, y, z$.',
              math: '\\begin{aligned} 2x - 3z &= 1 \\\\ y + 4z &= -2 \\end{aligned}',
            },
          ],
          finalAnswer: '$2x - 3z = 1$ und $y + 4z = -2$.',
        },
      },
      {
        id: 'lb-2-2',
        lbId: 'lb-2',
        stepCode: '2.2',
        title: 'Multiplizieren von Matrizen',
        subtitle: 'Typen $(m,n)\\cdot(n,1)$ und $(m,n)\\cdot(n,k)$ sowie Nachweis der Nicht-Kommutativität',
        relatedTopicId: 'geo-1',
        relatedQuestionIds: ['iqb-2026-agla1-2-1'],
        kurzCheck: [
          {
            id: 'kc-2-2-1',
            question: 'Welchen Typ hat das Produkt einer $(2\\times 3)$-Matrix mit einer $(3\\times 4)$-Matrix?',
            options: [
              { id: 'a', label: '$(3\\times 3)$' },
              { id: 'b', label: '$(2\\times 4)$' },
              { id: 'c', label: 'Nicht definiert' },
            ],
            correctOptionId: 'b',
            expectedAnswer: '$(2\\times 4)$.',
            feedback: 'Innere Dimensionen ($3$ und $3$) müssen gleich sein; die äußeren Dimensionen ($2$ und $4$) ergeben die Zielmatrix.',
          },
        ],
        erklaerung: {
          kern:
            'Das Produkt $C = A \\cdot B$ ist nur definiert, wenn die Spaltenzahl von $A$ gleich der Zeilenzahl von $B$ ist. Der Eintrag $c_{ij}$ ist das Skalarprodukt der $i$-ten Zeile von $A$ mit der $j$-ten Spalte von $B$ („Zeile mal Spalte“).',
          herleitung:
            'Durch die Definition als verkettete lineare Abbildungen gilt das Assoziativgesetz $(AB)C = A(BC)$ und Distributivgesetze, jedoch im Allgemeinen NICHT das Kommutativgesetz: $A\\cdot B \\neq B\\cdot A$.',
          notwendigVsHinreichend:
            'Gleichheit der inneren Dimensionen ist notwendig und hinreichend dafür, dass $A\\cdot B$ überhaupt existiert. Um $A\\cdot B \\neq B\\cdot A$ zu beweisen, genügt EIN konkretes Gegenbeispiel.',
          fehlerquellen: [
            'Elementweise multiplizieren statt „Zeile mal Spalte“.',
            'Reihenfolge zweier Matrizen einfach vertauschen.',
          ],
          formulas: [
            { label: 'Verkettungsregel', latex: 'A_{(m,n)} \\cdot B_{(n,k)} = C_{(m,k)},\\quad c_{ij} = \\sum_{r=1}^{n} a_{ir}\\,b_{rj}' },
            { label: 'Nicht-Kommutativität', latex: 'A \\cdot B \\neq B \\cdot A\\quad \\text{(im Allgemeinen)}' },
          ],
        },
        musterbeispiel: {
          title: 'Gegenbeispiel für Kommutativität',
          task: 'Berechne $A\\cdot B$ und $B\\cdot A$ für $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$ und $B = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$.',
          steps: [
            {
              title: 'A · B berechnen',
              explanation: 'Zeile von $A$ mal Spalte von $B$.',
              math: 'A\\cdot B = \\begin{pmatrix} 1\\cdot 0+2\\cdot 1 & 1\\cdot 1+2\\cdot 0 \\\\ 0\\cdot 0+1\\cdot 1 & 0\\cdot 1+1\\cdot 0 \\end{pmatrix} = \\begin{pmatrix} 2 & 1 \\\\ 1 & 0 \\end{pmatrix}',
            },
            {
              title: 'B · A berechnen',
              explanation: 'Reihenfolge umkehren.',
              math: 'B\\cdot A = \\begin{pmatrix} 0 & 1 \\\\ 1 & 2 \\end{pmatrix} \\neq A\\cdot B',
            },
          ],
          result: '$A\\cdot B \\neq B\\cdot A$ ist am Beispiel bewiesen.',
        },
        drills: [
          {
            id: 'd-2-2-a',
            mode: 'ohne-hilfsmittel',
            title: 'Matrix-Vektor- & Matrix-Matrix-Produkt',
            prompt: 'Berechne ohne Hilfsmittel:\na) $\\begin{pmatrix} 2 & -1 & 3 \\\\ 0 & 4 & 1 \\end{pmatrix} \\cdot \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}$\nb) $\\begin{pmatrix} 1 & 0 \\\\ 2 & 3 \\end{pmatrix} \\cdot \\begin{pmatrix} 4 & -1 \\\\ 0 & 2 \\end{pmatrix}$',
            steps: [
              {
                title: 'a) Typ (2,3) · (3,1) = (2,1)',
                explanation: 'Skalarprodukte je Zeile.',
                math: '\\begin{pmatrix} 2-2-3 \\\\ 0+8-1 \\end{pmatrix} = \\begin{pmatrix} -3 \\\\ 7 \\end{pmatrix}',
              },
              {
                title: 'b) Typ (2,2) · (2,2) = (2,2)',
                explanation: 'Zeile mal Spalte.',
                math: '\\begin{pmatrix} 4 & -1 \\\\ 8 & 4 \\end{pmatrix}',
              },
            ],
            finalAnswer: 'a) $(-3; 7)^T$, b) $\\begin{pmatrix} 4 & -1 \\\\ 8 & 4 \\end{pmatrix}$',
          },
          {
            id: 'd-2-2-b',
            mode: 'mit-hilfsmitteln',
            title: 'Verkettung mehrerer Matrizen',
            prompt: 'Überprüfe für $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$, $B = \\begin{pmatrix} 0 & -1 \\\\ 2 & 1 \\end{pmatrix}$ mit dem CAS, dass $(A\\cdot B)^T = B^T \\cdot A^T$ gilt.',
            steps: [
              {
                title: 'Beide Seiten vergleichen',
                explanation: 'Beide Produkte liefern dieselbe $(2\\times 2)$-Matrix.',
                math: '(A\\cdot B)^T = \\begin{pmatrix} 4 & 8 \\\\ 1 & 1 \\end{pmatrix} = B^T\\cdot A^T',
              },
            ],
            finalAnswer: 'Identisch: $\\begin{pmatrix} 4 & 8 \\\\ 1 & 1 \\end{pmatrix}$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-2-2',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Einheitsmatrix & Dimension',
          prompt: 'Warum existiert $C \\cdot D$ nicht, wenn $C$ vom Typ $(3,2)$ und $D$ vom Typ $(3,2)$ ist?',
          steps: [
            {
              title: 'Innere Dimensionen vergleichen',
              explanation: 'Spaltenzahl von $C$ ($2$) $\\neq$ Zeilenzahl von $D$ ($3$).',
              math: '(3,2)\\cdot(3,2)\\text{ nicht definiert, da } 2 \\neq 3',
            },
          ],
          finalAnswer: 'Weil die Spaltenzahl von $C$ ($2$) ungleich der Zeilenzahl von $D$ ($3$) ist.',
        },
      },
      {
        id: 'lb-2-3',
        lbId: 'lb-2',
        stepCode: '2.3',
        title: 'Gauß-Jordan-Verfahren',
        subtitle: 'Systematisches Lösen linearer Gleichungssysteme bis zur reduzierten Stufenform',
        relatedTopicId: 'geo-1',
        kurzCheck: [
          {
            id: 'kc-2-3-1',
            question: 'Was bedeutet eine letzte Zeile $(0\\;0\\;0\\mid 5)$ im Gauß-Tableau?',
            options: [
              { id: 'a', label: 'Keine Lösung (Widerspruch $0 = 5$).' },
              { id: 'b', label: 'Unendlich viele Lösungen.' },
            ],
            correctOptionId: 'a',
            expectedAnswer: 'Keine Lösung (unlösbares LGS).',
            feedback: 'Nur eine Nullzeile $(0\\;0\\;0\\mid 0)$ führt (bei freier Variable) zu unendlich vielen Lösungen.',
          },
        ],
        erklaerung: {
          kern:
            'Das Gauß-Jordan-Verfahren überführt $(A\\mid\\vec{b})$ durch äquivalente Zeilenumformungen (Zeilen tauschen, mit Zahl $\\neq 0$ multiplizieren, Vielfaches einer Zeile zu einer anderen addieren) in die reduzierte Zeilenstufenform $(E\\mid\\vec{x})$ — im Idealfall steht links die Einheitsmatrix und rechts direkt die Lösung.',
          herleitung:
            'Jede der drei Elementarumformungen ist umkehrbar, verändert die Lösungsmenge des LGS also garantiert nicht.',
          notwendigVsHinreichend:
            'Lösungsfälle: (1) eindeutige Lösung (Rang $= n$), (2) unendlich viele Lösungen (Nullzeile / freie Variable $t \\in \\mathbb{R}$), (3) keine Lösung (Widerspruchszeile $(0\\;0\\;0\\mid c)$ mit $c\\neq 0$).',
          fehlerquellen: [
            'Eine Zeile mit einer Konstanten multiplizieren, aber die rechte Seite $\\vec{b}$ vergessen.',
            'Zwei Umformungen in einem Schritt mischen, bei denen eine gerade veränderte Zeile sich selbst überschreibt.',
          ],
          formulas: [
            { label: 'Zielform (eindeutiger Fall)', latex: '\\left(\\begin{array}{ccc|c} 1 & 0 & 0 & x \\\\ 0 & 1 & 0 & y \\\\ 0 & 0 & 1 & z \\end{array}\\right)' },
          ],
        },
        musterbeispiel: {
          title: 'Gauß-Jordan mit 3 Unbekannten',
          task: 'Löse $\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 2 & -1 & 1 & 3 \\\\ 1 & 2 & -1 & 2 \\end{array}\\right)$.',
          steps: [
            {
              title: '1. Spalte unterhalb ausräumen',
              explanation: '$II\' = II - 2I$ und $III\' = III - I$.',
              math: '\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & -3 & -1 & -9 \\\\ 0 & 1 & -2 & -4 \\end{array}\\right)',
            },
            {
              title: '2. Spalte eliminieren',
              explanation: 'Zeilen II und III tauschen, dann $III\'\' = III\' + 3II\'$.',
              math: '\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & 1 & -2 & -4 \\\\ 0 & 0 & -7 & -21 \\end{array}\\right)',
            },
            {
              title: 'Rückwärts ausräumen bis Einheitsmatrix',
              explanation: 'Aus $z = 3$ folgt $y = -4 + 6 = 2$ und $x = 6 - 2 - 3 = 1$.',
              math: '\\left(\\begin{array}{ccc|c} 1 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 2 \\\\ 0 & 0 & 1 & 3 \\end{array}\\right)',
            },
          ],
          result: '$\\mathbb{L} = \\{(1; 2; 3)\\}$.',
        },
        drills: [
          {
            id: 'd-2-3-a',
            mode: 'ohne-hilfsmittel',
            title: 'Eindeutiges LGS lösen',
            prompt: 'Löse ohne Hilfsmittel mit dem Gauß-Jordan-Verfahren:\n$x + y = 5$, $y + z = 7$, $x + z = 6$.',
            steps: [
              {
                title: 'Elimination',
                explanation: 'Aus $III - I$ folgt $z - y = 1$; addiere zu $II$: $2z = 8 \\implies z = 4$.',
                math: 'x = 2,\\quad y = 3,\\quad z = 4',
              },
            ],
            finalAnswer: '$\\mathbb{L} = \\{(2; 3; 4)\\}$',
          },
          {
            id: 'd-2-3-b',
            mode: 'mit-hilfsmitteln',
            title: 'LGS mit Parameter / unendlich vielen Lösungen (CAS)',
            prompt: 'Bestimme mit CAS (`rref`) die Lösungsmenge von $x + 2y - z = 1$, $2x + 4y - 2z = 2$, $x + y + z = 3$.',
            steps: [
              {
                title: 'Reduzierte Stufenform',
                explanation: 'Zeile 2 ist das Doppelte von Zeile 1 $\\implies$ freier Parameter $z = t \\in \\mathbb{R}$.',
                math: 'y = 2 - 2t,\\quad x = 5t - 3',
              },
            ],
            finalAnswer: '$\\mathbb{L} = \\{(5t - 3;\\; 2 - 2t;\\; t) \\mid t \\in \\mathbb{R}\\}$',
          },
        ],
        zusatzaufgabe: {
          id: 'z-2-3',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Lösbarkeitsfall erkennen',
          prompt: 'Entscheide ohne Rechnung eines Endwerts: Welche Lösungsmenge hat $x + y = 2$ und $2x + 2y = 5$?',
          steps: [
            {
              title: 'II - 2·I bilden',
              explanation: 'Es entsteht der Widerspruch $0 = 1$.',
              math: '0 = 1 \\implies \\mathbb{L} = \\emptyset',
            },
          ],
          finalAnswer: 'Keine Lösung ($\\mathbb{L} = \\emptyset$).',
        },
      },
      {
        id: 'lb-2-4',
        lbId: 'lb-2',
        stepCode: '2.4',
        title: 'Einsatzbeispiele von Matrizen',
        subtitle: 'Drehung geometrischer Objekte in Ebene/Raum oder mehrstufige Produktionsverflechtungen',
        relatedTopicId: 'geo-1',
        relatedQuestionIds: ['iqb-2026-agla1-2-2'],
        kurzCheck: [
          {
            id: 'kc-2-4-1',
            question: 'Welche Figur erhältst du, wenn du den Vektor $\\binom{1}{0}$ um $90^\\circ$ gegen den Uhrzeigersinn um den Ursprung drehst?',
            expectedAnswer: '$\\binom{0}{1}$.',
            feedback: 'Die Spalten einer Drehmatrix sind immer die Bilder der Basisvektoren $\\vec{e}_1$ und $\\vec{e}_2$!',
          },
        ],
        erklaerung: {
          kern:
            'Matrizen beschreiben lineare Abbildungen (z. B. Drehungen um den Ursprung) ebenso kompakt wie mehrstufige Produktionsverflechtungen (Rohstoffe $\\to$ Zwischenprodukte $\\to$ Endprodukte).',
          herleitung:
            'Für eine Drehung um den Winkel $\\alpha$ in der Ebene bildet $R_\\alpha$ den Vektor $\\binom{1}{0}$ auf $\\binom{\\cos\\alpha}{\\sin\\alpha}$ und $\\binom{0}{1}$ auf $\\binom{-\\sin\\alpha}{\\cos\\alpha}$ ab. Bei Verflechtungen multipliziert man die Stufenmatrizen: $M_{\\text{ges}} = M_{RZ} \\cdot M_{ZE}$.',
          notwendigVsHinreichend:
            'Achte auf die Reihenfolge der Matrixmultiplikation: Bei $\\vec{r} = M_{RZ}\\cdot(M_{ZE}\\cdot\\vec{e})$ wirkt $M_{ZE}$ zuerst auf den Endproduktvektor $\\vec{e}$.',
          fehlerquellen: [
            'Drehrichtung verwechseln (positiver Winkel = mathematisch positiv = gegen den Uhrzeigersinn!).',
            'Verflechtungsmatrizen transponiert oder in falscher Reihenfolge multiplizieren.',
          ],
          formulas: [
            { label: 'Drehmatrix Ebene (um Ursprung)', latex: 'R_\\alpha = \\begin{pmatrix} \\cos\\alpha & -\\sin\\alpha \\\\ \\sin\\alpha & \\cos\\alpha \\end{pmatrix}' },
            { label: 'Verflechtung (Rohstoffbedarf)', latex: '\\vec{r} = M_{RZ} \\cdot M_{ZE} \\cdot \\vec{e}' },
          ],
        },
        musterbeispiel: {
          title: 'Drehung eines Dreieckspunkts um 90°',
          task: 'Drehe $P(3\\mid 1)$ mit der Drehmatrix $R_{90^\\circ}$ um den Ursprung.',
          steps: [
            {
              title: 'Drehmatrix aufstellen',
              explanation: '$\\cos 90^\\circ = 0$, $\\sin 90^\\circ = 1$.',
              math: 'R_{90^\\circ} = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}',
            },
            {
              title: 'Bildpunkt berechnen',
              explanation: 'Multiplikation $R_{90^\\circ} \\cdot \\vec{p}$.',
              math: '\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ 3 \\end{pmatrix}',
            },
          ],
          result: 'Der Bildpunkt lautet $P\'(-1\\mid 3)$.',
        },
        drills: [
          {
            id: 'd-2-4-a',
            mode: 'ohne-hilfsmittel',
            title: 'Zweistufige Verflechtung',
            prompt: 'Für 1 Endprodukt $E$ braucht man 2 $Z_1$ und 3 $Z_2$. Für 1 $Z_1$ braucht man 4 $R$, für 1 $Z_2$ braucht man 1 $R$. Berechne den gesamten Rohstoffbedarf für $5$ Einheiten $E$ als Matrizenprodukt.',
            steps: [
              {
                title: 'Produkt bilden',
                explanation: '$M_{RZ} = (4\\;1)$, $M_{ZE} = \\binom{2}{3}$.',
                math: '(4\\;1)\\cdot\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}\\cdot 5 = 11 \\cdot 5 = 55',
              },
            ],
            finalAnswer: '$55$ Rohstoffeinheiten $R$.',
          },
          {
            id: 'd-2-4-b',
            mode: 'mit-hilfsmitteln',
            title: 'Drehung um die z-Achse im Raum',
            prompt: 'Bestimme das Bild von $A(2\\mid 0\\mid 5)$ bei Drehung um $60^\\circ$ um die $z$-Achse mit dem CAS.',
            steps: [
              {
                title: 'Räumliche Drehmatrix (z-Achse)',
                explanation: '$z$-Koordinate bleibt unverändert.',
                math: '\\begin{pmatrix} 0{,}5 & -\\frac{\\sqrt{3}}{2} & 0 \\\\ \\frac{\\sqrt{3}}{2} & 0{,}5 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}\\begin{pmatrix} 2 \\\\ 0 \\\\ 5 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ \\sqrt{3} \\\\ 5 \\end{pmatrix}',
              },
            ],
            finalAnswer: '$A\'(1\\mid \\sqrt{3}\\mid 5)$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-2-4',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Zweifache 90°-Drehung',
          prompt: 'Berechne $R_{90^\\circ} \\cdot R_{90^\\circ}$ und deute das Ergebnis geometrisch.',
          steps: [
            {
              title: 'Matrixprodukt',
              explanation: 'Zweimal $90^\\circ$ ergibt $180^\\circ$ = Punktspiegelung am Ursprung.',
              math: '\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}^2 = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix} = -E',
            },
          ],
          finalAnswer: '$-E$ (Punktspiegelung am Ursprung / Drehung um $180^\\circ$).',
        },
      },
    ],
  },
  {
    id: 'lb-3',
    code: 'LB 3',
    title: 'Vektoren, Geraden und Ebenen',
    hoursLabel: '32 Ustd.',
    isOptional: false,
    area: 'geometrie',
    shortDescription:
      'Räumliches Koordinatensystem, Vektorrechnung, lineare (Un-)Abhängigkeit, Geraden- & Ebenengleichungen und Lagebeziehungen.',
    steps: [
      {
        id: 'lb-3-1',
        lbId: 'lb-3',
        stepCode: '3.1',
        title: 'Räumliches kartesisches Koordinatensystem',
        subtitle: 'Darstellung von Punkten, Strecken, Figuren und Körpern im $\\mathbb{R}^3$',
        relatedTopicId: 'geo-1',
        kurzCheck: [
          {
            id: 'kc-3-1-1',
            question: 'In welcher Koordinatenebene liegt der Punkt $P(4\\mid 0\\mid -2)$?',
            options: [
              { id: 'a', label: '$xy$-Ebene' },
              { id: 'b', label: '$xz$-Ebene' },
              { id: 'c', label: '$yz$-Ebene' },
            ],
            correctOptionId: 'b',
            expectedAnswer: '$xz$-Ebene (weil $y = 0$).',
            feedback: 'Merksatz: Die fehlende Koordinate ist $0$! ($y=0 \\implies xz$-Ebene).',
          },
        ],
        erklaerung: {
          kern:
            'Im räumlichen kartesischen Koordinatensystem (Rechtssystem) wird jeder Punkt durch drei Koordinaten $P(x\\mid y\\mid z)$ festgelegt. Auf Papier verkürzt man die $x$-Achse (nach vorn links) um Faktor $\\frac{\\sqrt{2}}{2} \\approx 0{,}7$ (1 Kästchendiagonale pro Einheit).',
          herleitung:
            'Spiegelungen an Koordinatenebenen kehren genau das Vorzeichen der fehlenden Koordinate um (z. B. $xy$-Ebene: $z \\to -z$).',
          notwendigVsHinreichend:
            'Wichtig für LK-Beweise: Allein aus einer 2D-Schrägbildzeichnung darf man Koordinaten eines Punktes nicht eindeutig ablesen — immer rechnerisch bestätigen!',
          fehlerquellen: [
            '$x$-, $y$- und $z$-Achse gegen das Rechtssystem beschriften.',
            'Koordinatenebenen verwechseln ($z=0$ ist die $xy$-Ebene, nicht die $z$-Achse!).',
          ],
          formulas: [
            { label: 'Mittelpunkt einer Strecke AB', latex: 'M\\left(\\frac{x_A+x_B}{2}\\,\\middle|\\,\\frac{y_A+y_B}{2}\\,\\middle|\\,\\frac{z_A+z_B}{2}\\right)' },
            { label: 'Ortsvektor vs. Richtungsvektor', latex: '\\overrightarrow{AB} = \\vec{b} - \\vec{a}' },
          ],
        },
        musterbeispiel: {
          title: 'Fehlender Eckpunkt eines Parallelogramms',
          task: 'Gegeben sind $A(1|0|2)$, $B(4|1|2)$, $C(3|5|4)$. Bestimme $D$ so, dass $ABCD$ ein Parallelogramm ist.',
          steps: [
            {
              title: 'Gegenüberliegende Seiten gleichsetzen',
              explanation: '$\\overrightarrow{AD} = \\overrightarrow{BC}$.',
              math: '\\vec{d} = \\vec{a} + (\\vec{c} - \\vec{b}) = \\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix} + \\begin{pmatrix}-1\\\\4\\\\2\\end{pmatrix} = \\begin{pmatrix}0\\\\4\\\\4\\end{pmatrix}',
            },
          ],
          result: '$D(0\\mid 4\\mid 4)$.',
        },
        drills: [
          {
            id: 'd-3-1-a',
            mode: 'ohne-hilfsmittel',
            title: 'Mittelpunkt & Spiegelung an Koordinatenebene',
            prompt: 'Bestimme für $A(2|-4|6)$ und $B(0|2|-2)$ den Mittelpunkt $M_{AB}$ und die Spiegelung von $A$ an der $yz$-Ebene.',
            steps: [
              {
                title: 'Mittelpunkt & Spiegelung',
                explanation: 'An der $yz$-Ebene wird nur das Vorzeichen von $x$ umgekehrt.',
                math: 'M(1\\mid -1\\mid 2),\\qquad A\'(-2\\mid -4\\mid 6)',
              },
            ],
            finalAnswer: '$M(1|-1|2)$ und $A\'(-2|-4|6)$.',
          },
          {
            id: 'd-3-1-b',
            mode: 'mit-hilfsmitteln',
            title: 'Prüfen spezieller Lage im Koordinatensystem',
            prompt: 'Begründe für $P(0|0|7)$, $Q(2|3|0)$ und $R(0|4|-1)$, auf welcher Achse bzw. in welcher Koordinatenebene sie liegen.',
            steps: [
              {
                title: 'Koordinaten auswerten',
                explanation: 'Null-Koordinaten ablesen.',
                math: 'P\\in z\\text{-Achse},\\quad Q\\in xy\\text{-Ebene},\\quad R\\in yz\\text{-Ebene}',
              },
            ],
            finalAnswer: '$P$ auf $z$-Achse, $Q$ in $xy$-Ebene, $R$ in $yz$-Ebene.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-3-1',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Verbindungsvektor',
          prompt: 'Berechne $\\overrightarrow{PQ}$ für $P(3|-1|4)$ und $Q(1|5|2)$.',
          steps: [
            {
              title: 'Spitze minus Fuß',
              explanation: '$\\vec{q} - \\vec{p}$ berechnen.',
              math: '\\overrightarrow{PQ} = \\begin{pmatrix}1-3\\\\5-(-1)\\\\2-4\\end{pmatrix} = \\begin{pmatrix}-2\\\\6\\\\-2\\end{pmatrix}',
            },
          ],
          finalAnswer: '$\\overrightarrow{PQ} = (-2; 6; -2)^T$.',
        },
      },
      {
        id: 'lb-3-2',
        lbId: 'lb-3',
        stepCode: '3.2',
        title: 'Rechenoperationen & Rechengesetze für Vektoren',
        subtitle: 'Addition, Subtraktion, Skalarmultiplikation, Betrag, Einheitsvektor & Vektorraum-Gesetze',
        relatedTopicId: 'geo-1',
        relatedQuestionIds: ['q-geo-1b'],
        kurzCheck: [
          {
            id: 'kc-3-2-1',
            question: 'Welche Länge hat der Einheitsvektor $\\vec{v}_0 = \\frac{1}{|\\vec{v}|}\\vec{v}$ für jeden Vektor $\\vec{v} \\neq \\vec{0}$?',
            expectedAnswer: 'Immer genau $1$.',
            feedback: 'Normieren bedeutet, einen Vektor durch seinen Betrag zu dividieren, sodass seine Länge $1$ wird und seine Richtung erhalten bleibt.',
          },
        ],
        erklaerung: {
          kern:
            'Vektoren werden komponentenweise addiert, subtrahiert und mit reellen Skalaren multipliziert. Es gelten Kommutativ-, Assoziativ- und Distributivgesetze. Der Betrag $|\\vec{v}| = \\sqrt{v_1^2+v_2^2+v_3^2}$ misst die Länge eines Vektors.',
          herleitung:
            'Aus dem Satz des Pythagoras im Raum folgt zweimal angewandt $|\\vec{v}|^2 = v_1^2 + v_2^2 + v_3^2$.',
          notwendigVsHinreichend:
            'Für das Normieren muss $\\vec{v} \\neq \\vec{0}$ gelten (durch $0$ darf nicht geteilt werden).',
          fehlerquellen: [
            'Minus-Zeichen beim Quadrat im Betrag mitnehmen: $(-3)^2 = +9$, nicht $-9$!',
            '$\\overrightarrow{AB} = \\vec{a} - \\vec{b}$ statt „Spitze minus Fuß“ $\\vec{b} - \\vec{a}$ rechnen.',
          ],
          formulas: [
            { label: 'Betrag', latex: '|\\vec{v}| = \\sqrt{v_1^2 + v_2^2 + v_3^2}' },
            { label: 'Einheitsvektor', latex: '\\vec{v}_0 = \\frac{1}{|\\vec{v}|}\\vec{v}' },
            { label: 'Schwerpunkt eines Dreiecks', latex: '\\vec{s} = \\frac{1}{3}(\\vec{a} + \\vec{b} + \\vec{c})' },
          ],
        },
        musterbeispiel: {
          title: 'Vektor normieren & Punkt verlängern',
          task: 'Gegeben sind $A(1|2|0)$ und $B(3|4|1)$. Berechne den Einheitsvektor zu $\\overrightarrow{AB}$ und einen Punkt $C$ im Abstand $6$ von $A$ in Richtung $B$.',
          steps: [
            {
              title: 'Verbindungsvektor & Betrag',
              explanation: '$\\overrightarrow{AB} = (2; 2; 1)^T$.',
              math: '|\\overrightarrow{AB}| = \\sqrt{4+4+1} = \\sqrt{9} = 3',
            },
            {
              title: 'Normieren & verlängern',
              explanation: 'Mit $6$ multiplizieren und an $\\vec{a}$ ansetzen.',
              math: '\\vec{c} = \\begin{pmatrix}1\\\\2\\\\0\\end{pmatrix} + 6 \\cdot \\frac{1}{3}\\begin{pmatrix}2\\\\2\\\\1\\end{pmatrix} = \\begin{pmatrix}5\\\\6\\\\2\\end{pmatrix}',
            },
          ],
          result: '$\\vec{v}_0 = \\frac{1}{3}(2;2;1)^T$ und $C(5\\mid 6\\mid 2)$.',
        },
        drills: [
          {
            id: 'd-3-2-a',
            mode: 'ohne-hilfsmittel',
            title: 'Betrag & Schwerpunkt berechnen',
            prompt: 'Berechne für $A(1|2|3)$, $B(4|0|3)$ und $C(1|4|0)$ den Schwerpunkt $S$ des Dreiecks und den Betrag $|\\overrightarrow{AB}|$.',
            steps: [
              {
                title: 'Schwerpunkt & Betrag',
                explanation: 'Mittelwert der Koordinaten und Pythagoras.',
                math: 'S(2\\mid 2\\mid 2),\\qquad |\\overrightarrow{AB}| = \\sqrt{3^2 + (-2)^2 + 0^2} = \\sqrt{13}',
              },
            ],
            finalAnswer: '$S(2|2|2)$ und $|\\overrightarrow{AB}| = \\sqrt{13}$.',
            relatedQuestionId: 'q-geo-1b',
          },
          {
            id: 'd-3-2-b',
            mode: 'mit-hilfsmitteln',
            title: 'Vektorgleichung lösen',
            prompt: 'Finde $r, s \\in \\mathbb{R}$, sodass $r\\begin{pmatrix}1\\\\2\\\\0\\end{pmatrix} + s\\begin{pmatrix}0\\\\1\\\\3\\end{pmatrix} = \\begin{pmatrix}3\\\\4\\\\-6\\end{pmatrix}$.',
            steps: [
              {
                title: 'Komponentenweise vergleichen',
                explanation: 'Zeile 1 liefert $r=3$, Zeile 3 liefert $3s=-6 \\implies s=-2$. Probe Zeile 2: $6-2=4$.',
                math: 'r = 3,\\quad s = -2',
              },
            ],
            finalAnswer: '$r = 3$, $s = -2$ (Zeile 2 passt!).',
          },
        ],
        zusatzaufgabe: {
          id: 'z-3-2',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Einheitsvektor',
          prompt: 'Normiere $\\vec{u} = (-4; 0; 3)^T$.',
          steps: [
            {
              title: 'Betrag berechnen',
              explanation: '$|\\vec{u}| = \\sqrt{16 + 0 + 9} = 5$.',
              math: '\\vec{u}_0 = \\frac{1}{5}\\begin{pmatrix}-4\\\\0\\\\3\\end{pmatrix} = \\begin{pmatrix}-0{,}8\\\\0\\\\0{,}6\\end{pmatrix}',
            },
          ],
          finalAnswer: '$\\vec{u}_0 = (-0{,}8;\\; 0;\\; 0{,}6)^T$.',
        },
      },
      {
        id: 'lb-3-3',
        lbId: 'lb-3',
        stepCode: '3.3',
        title: 'Lineare Abhängigkeit und Unabhängigkeit',
        subtitle: 'Kollinearität (2 Vektoren), Komplanarität (3 Vektoren) und Basisprüfung im $\\mathbb{R}^3$',
        relatedTopicId: 'geo-1',
        relatedQuestionIds: ['q-geo-1'],
        kurzCheck: [
          {
            id: 'kc-3-3-1',
            question: 'Wann heißen die Vektoren $\\vec{a}, \\vec{b}, \\vec{c}$ linear unabhängig?',
            options: [
              { id: 'a', label: 'Wenn $r\\vec{a}+s\\vec{b}+t\\vec{c}=\\vec{0}$ NUR die triviale Lösung $r=s=t=0$ hat.' },
              { id: 'b', label: 'Wenn keiner der Vektoren der Nullvektor ist.' },
            ],
            correctOptionId: 'a',
            expectedAnswer: 'Nur die triviale Lösung $r=s=t=0$ existiert.',
            feedback: 'Kein Nullvektor allein genügt nicht – drei von null verschiedene Vektoren können trotzdem in derselben Ebene liegen (komplanar)!',
          },
        ],
        erklaerung: {
          kern:
            'Zwei Vektoren sind linear abhängig (kollinear), wenn einer ein Vielfaches des anderen ist ($\\vec{b} = r\\vec{a}$). Drei Vektoren sind linear abhängig (komplanar), wenn sich einer als Linearkombination der anderen beiden darstellen lässt (gleichbedeutend: Spatprodukt $= 0$).',
          herleitung:
            'Prüft man die Vektorgleichung $r\\vec{a} + s\\vec{b} + t\\vec{c} = \\vec{0}$, entsteht ein homogenes LGS. Hat es nur $(0,0,0)$ als Lösung, sind die Vektoren linear unabhängig und bilden eine Basis des $\\mathbb{R}^3$.',
          notwendigVsHinreichend:
            'Vier oder mehr Vektoren im $\\mathbb{R}^3$ sind immer linear abhängig. Ist der Nullvektor in einer Menge enthalten, ist sie sofort linear abhängig.',
          fehlerquellen: [
            'Bei der Kollinearitätsprüfung nach der ersten Koordinate abbrechen statt alle drei Koordinaten zu prüfen!',
          ],
          formulas: [
            { label: 'Definition lineare Unabhängigkeit', latex: 'r\\vec{a} + s\\vec{b} + t\\vec{c} = \\vec{0} \\implies r = s = t = 0' },
            { label: 'Kollinearität', latex: '\\vec{b} = k \\cdot \\vec{a}\\quad (k \\in \\mathbb{R})' },
          ],
        },
        musterbeispiel: {
          title: 'Kollinearität mit Parameter k',
          task: 'Für welchen Wert von $k$ sind $\\vec{u} = (2; -4; 6)^T$ und $\\vec{v} = (-3; 6; k)^T$ kollinear?',
          steps: [
            {
              title: 'Faktor r bestimmen',
              explanation: 'Aus $x$-Koordinate: $-3 = r\\cdot 2 \\implies r = -1{,}5$.',
              math: 'y\\text{-Probe: } (-1{,}5)\\cdot(-4) = 6\\;\\checkmark',
            },
            {
              title: 'Parameter k bestimmen',
              explanation: '$z$-Koordinate berechnen.',
              math: 'k = (-1{,}5)\\cdot 6 = -9',
            },
          ],
          result: 'Für $k = -9$ sind $\\vec{u}$ und $\\vec{v}$ kollinear.',
        },
        drills: [
          {
            id: 'd-3-3-a',
            mode: 'ohne-hilfsmittel',
            title: 'Prüfung auf lineare Unabhängigkeit',
            prompt: 'Prüfe ohne Hilfsmittel, ob $\\vec{a}=(1;0;1)^T$, $\\vec{b}=(0;2;1)^T$ und $\\vec{c}=(1;2;2)^T$ linear unabhängig sind.',
            steps: [
              {
                title: 'Kombination erkennen / LGS lösen',
                explanation: 'Addiere $\\vec{a}$ und $\\vec{b}$:',
                math: '\\vec{a} + \\vec{b} = \\begin{pmatrix}1\\\\2\\\\2\\end{pmatrix} = \\vec{c} \\implies 1\\cdot\\vec{a}+1\\cdot\\vec{b}-1\\cdot\\vec{c}=\\vec{0}',
              },
            ],
            finalAnswer: 'Linear ABHÄNGIG (komplanar), da $\\vec{c} = \\vec{a} + \\vec{b}$.',
            relatedQuestionId: 'q-geo-1',
          },
          {
            id: 'd-3-3-b',
            mode: 'mit-hilfsmitteln',
            title: 'Parameterbestimmung für Komplanarität (CAS)',
            prompt: 'Bestimme $t \\in \\mathbb{R}$, sodass $\\vec{a}=(1;2;3)^T$, $\\vec{b}=(2;1;0)^T$ und $\\vec{c}=(4;5;t)^T$ linear abhängig sind.',
            steps: [
              {
                title: 'LGS lösen',
                explanation: 'Aus $r + 2s = 4$ und $2r + s = 5$ folgt $r = 2, s = 1$.',
                math: 't = 3r + 0s = 6',
              },
            ],
            finalAnswer: '$t = 6$ (dann gilt $\\vec{c} = 2\\vec{a} + \\vec{b}$).',
          },
        ],
        zusatzaufgabe: {
          id: 'z-3-3',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Alle 3 Koordinaten prüfen',
          prompt: 'Sind $\\vec{u}=(2; 4; 6)^T$ und $\\vec{v}=(1; 2; 4)^T$ kollinear?',
          steps: [
            {
              title: 'Faktorvergleich',
              explanation: '$x$ und $y$ liefern $r=0{,}5$, aber $z$: $0{,}5\\cdot 6 = 3 \\neq 4$.',
              math: '\\text{Widerspruch in } z \\implies \\text{nicht kollinear}',
            },
          ],
          finalAnswer: 'Nein, linear unabhängig (nicht kollinear).',
        },
      },
      {
        id: 'lb-3-4',
        lbId: 'lb-3',
        stepCode: '3.4',
        title: 'Gleichungen von Geraden und Ebenen',
        subtitle: 'Parameterform und parameterfreie Form (Koordinatenform & Normalenform)',
        relatedTopicId: 'geo-3',
        relatedQuestionIds: ['q-geo-3a', 'q-geo-3b'],
        kurzCheck: [
          {
            id: 'kc-3-4-1',
            question: 'Welche Bedingung müssen die beiden Spannvektoren $\\vec{u}, \\vec{v}$ einer Ebene in Parameterform erfüllen?',
            expectedAnswer: 'Sie dürfen nicht kollinear (nicht linear abhängig) sein.',
            feedback: 'Sind $\\vec{u}$ und $\\vec{v}$ kollinear, spannen sie nur eine Gerade auf, keine Ebene!',
          },
        ],
        erklaerung: {
          kern:
            'Eine Gerade wird im $\\mathbb{R}^3$ durch Stützvektor und einen Richtungsvektor beschrieben. Eine Ebene hat entweder eine Parameterform (Stützvektor + 2 nicht-kollineare Spannvektoren) oder eine parameterfreie Koordinatenform $n_1x + n_2y + n_3z = d$ (bzw. Normalenform $(\\vec{x}-\\vec{p})\\cdot\\vec{n}=0$).',
          herleitung:
            'Um von der Parameterform in die Koordinatenform zu gelangen, bestimmt man einen Normalenvektor $\\vec{n}$ senkrecht zu beiden Spannvektoren (Kreuzprodukt $\\vec{u}\\times\\vec{v}$) und setzt den Stützpunkt ein, um $d = \\vec{n}\\cdot\\vec{p}$ zu erhalten.',
          notwendigVsHinreichend:
            'Ein Punkt $Q$ liegt genau dann in $E$, wenn seine Koordinaten die Ebenengleichung erfüllen.',
          fehlerquellen: [
            'Aus Versehen die Koordinatenform ohne rechte Seite $d$ hinschreiben.',
            'Beim Umwandeln in die Achsenabschnittsform durch $d = 0$ teilen wollen (Ursprungsebene hat keine Achsenabschnittsform!).',
          ],
          formulas: [
            { label: 'Gerade (Parameterform)', latex: 'g:\\;\\vec{x} = \\vec{p} + r\\cdot\\vec{u}\\;(r\\in\\mathbb{R})' },
            { label: 'Ebene (Parameterform)', latex: 'E:\\;\\vec{x} = \\vec{p} + r\\vec{u} + s\\vec{v}\\;(r,s\\in\\mathbb{R})' },
            { label: 'Ebene (Koordinatenform)', latex: 'E:\\;n_1 x + n_2 y + n_3 z = d' },
          ],
        },
        musterbeispiel: {
          title: 'Parameterform in Koordinatenform umwandeln',
          task: 'Wandle $E:\\;\\vec{x}=\\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix} + r\\begin{pmatrix}2\\\\1\\\\0\\end{pmatrix} + s\\begin{pmatrix}0\\\\1\\\\-1\\end{pmatrix}$ in die Koordinatenform um.',
          steps: [
            {
              title: 'Normalenvektor per Kreuzprodukt',
              explanation: '$\\vec{n} = \\vec{u} \\times \\vec{v}$.',
              math: '\\vec{n} = \\begin{pmatrix}1(-1)-0(1)\\\\0(0)-2(-1)\\\\2(1)-1(0)\\end{pmatrix} = \\begin{pmatrix}-1\\\\2\\\\2\\end{pmatrix}',
            },
            {
              title: 'Konstante d berechnen',
              explanation: 'Stützpunkt $P(1|0|2)$ einsetzen.',
              math: 'd = (-1)(1) + 2(0) + 2(2) = 3',
            },
          ],
          result: '$E:\\;-x + 2y + 2z = 3$.',
        },
        drills: [
          {
            id: 'd-3-4-a',
            mode: 'ohne-hilfsmittel',
            title: 'Koordinatenform & Achsenspurpunkte',
            prompt: 'Bestimme ohne Hilfsmittel die drei Achsenspurpunkte von $E:\\;2x + 3y - z = 6$.',
            steps: [
              {
                title: 'Je zwei Koordinaten null setzen',
                explanation: 'Direkt auflösen.',
                math: 'S_x(3\\mid 0\\mid 0),\\quad S_y(0\\mid 2\\mid 0),\\quad S_z(0\\mid 0\\mid -6)',
              },
            ],
            finalAnswer: '$S_x(3|0|0)$, $S_y(0|2|0)$, $S_z(0|0|-6)$.',
            relatedQuestionId: 'q-geo-3b',
          },
          {
            id: 'd-3-4-b',
            mode: 'mit-hilfsmitteln',
            title: 'Koordinatenform zurück in Parameterform',
            prompt: 'Gib eine Parameterform der Ebene $E:\\;x - 2y + z = 4$ an und prüfe deinen Ansatz mit einem vierten Punkt.',
            steps: [
              {
                title: 'Drei einfache Punkte wählen',
                explanation: 'Z. B. $A(4|0|0)$, $B(0|-2|0)$, $C(0|0|4)$.',
                math: 'E:\\;\\vec{x} = \\begin{pmatrix}4\\\\0\\\\0\\end{pmatrix} + r\\begin{pmatrix}-4\\\\-2\\\\0\\end{pmatrix} + s\\begin{pmatrix}-4\\\\0\\\\4\\end{pmatrix}',
              },
            ],
            finalAnswer: 'Parameterform gültig (Normalenvektor $(1;-2;1)^T$ steht senkrecht auf beiden Spannvektoren).',
          },
        ],
        zusatzaufgabe: {
          id: 'z-3-4',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Punktprobe an Gerade',
          prompt: 'Liegt $P(5|1|-2)$ auf $g:\\;\\vec{x}=(1;3;0)^T + r(2;-1;-1)^T$?',
          steps: [
            {
              title: 'Parameter r vergleichen',
              explanation: '$x$: $1+2r=5\\Rightarrow r=2$; $y$: $3-2=1\\checkmark$; $z$: $0-2=-2\\checkmark$.',
              math: 'r = 2\\text{ in allen 3 Zeilen} \\implies P \\in g',
            },
          ],
          finalAnswer: 'Ja, $P \\in g$ für $r = 2$.',
        },
      },
      {
        id: 'lb-3-5',
        lbId: 'lb-3',
        stepCode: '3.5',
        title: 'Lagebeziehungen, Schnittpunkte & Schnittgeraden',
        subtitle: 'Gerade–Gerade, Gerade–Ebene und Ebene–Ebene',
        relatedTopicId: 'geo-4',
        relatedQuestionIds: ['q-geo-3', 'iqb-2026-agla2-2-2'],
        kurzCheck: [
          {
            id: 'kc-3-5-1',
            question: 'Welche 4 Lagebeziehungen gibt es für zwei Geraden $g$ und $h$ im Raum $\\mathbb{R}^3$?',
            expectedAnswer: 'Identisch, echt parallel, schneiden sich in einem Punkt, oder windschief.',
            feedback: 'Windschief (Richtungsvektoren nicht kollinear, aber kein Schnittpunkt) gibt es nur im Raum, nicht in der Ebene!',
          },
        ],
        erklaerung: {
          kern:
            'Lagebeziehungen werden systematisch in zwei Schritten untersucht: erst die Richtungs-/Normalenvektoren vergleichen (kollinear?), danach auf gemeinsame Punkte prüfen (Gleichsetzen / Einsetzen).',
          herleitung:
            'Bei Gerade–Ebene (Koordinatenform) setzt man $x(r), y(r), z(r)$ direkt in $n_1x+n_2y+n_3z=d$ ein: eine Lösung $\\implies$ Durchstoßpunkt; wahre Aussage ($0=0$) $\\implies$ $g\\subset E$; falsche Aussage $\\implies$ $g\\parallel E$.',
          notwendigVsHinreichend:
            'Beim Schnitt zweier Ebenen in Koordinatenform sind sie genau dann parallel/identisch, wenn $\\vec{n}_1$ und $\\vec{n}_2$ kollinear sind; andernfalls entsteht immer eine Schnittgerade!',
          fehlerquellen: [
            'Bei Gerade–Gerade für beide Geraden denselben Parameter $r$ verwenden statt $r$ und $s$!',
            'Den gefundenen Parameter $r$ am Ende als Koordinate ausgeben statt ihn in die Geradengleichung einzusetzen.',
          ],
          formulas: [
            { label: 'Gerade – Ebene', latex: '\\vec{u}\\cdot\\vec{n} = 0 \\iff g \\parallel E \\text{ oder } g \\subset E' },
            { label: 'Ebene – Ebene', latex: '\\vec{n}_1 \\parallel \\vec{n}_2 \\iff E_1 \\parallel E_2 \\text{ oder } E_1 = E_2' },
          ],
        },
        musterbeispiel: {
          title: 'Durchstoßpunkt Gerade – Ebene',
          task: 'Bestimme die Lage und ggf. den Schnittpunkt von $g:\\;\\vec{x}=(1;2;0)^T + r(2;-1;3)^T$ und $E:\\;x + y + z = 7$.',
          steps: [
            {
              title: 'g in E einsetzen',
              explanation: '$x=1+2r$, $y=2-r$, $z=3r$.',
              math: '(1+2r)+(2-r)+(3r)=7 \\implies 3 + 4r = 7 \\implies r = 1',
            },
            {
              title: 'Schnittpunkt berechnen',
              explanation: '$r = 1$ in $g$ einsetzen.',
              math: '\\vec{s} = (1;2;0)^T + 1\\cdot(2;-1;3)^T = (3;1;3)^T',
            },
          ],
          result: '$g$ durchstößt $E$ im Punkt $S(3\\mid 1\\mid 3)$.',
        },
        drills: [
          {
            id: 'd-3-5-a',
            mode: 'ohne-hilfsmittel',
            title: 'Durchstoßpunkt bestimmen',
            prompt: 'Berechne ohne Hilfsmittel den Schnittpunkt von $g:\\;\\vec{x}=(0;1;2)^T + r(1;1;-1)^T$ mit $E:\\;2x - y + z = 3$.',
            steps: [
              {
                title: 'Einsetzen',
                explanation: '$2r - (1+r) + (2-r) = 3 \\implies 1 = 3$ (Widerspruch!).',
                math: '1 \\neq 3 \\implies g \\parallel E',
              },
            ],
            finalAnswer: 'Kein Schnittpunkt: $g$ ist echt parallel zu $E$.',
            relatedQuestionId: 'q-geo-3',
          },
          {
            id: 'd-3-5-b',
            mode: 'mit-hilfsmitteln',
            title: 'Schnittgerade zweier Ebenen',
            prompt: 'Bestimme die Schnittgerade von $E_1:\\;x + y + z = 4$ und $E_2:\\;x - y + 2z = 2$.',
            steps: [
              {
                title: 'Parameter z = t setzen & auflösen',
                explanation: 'Addition: $2x + 3t = 6 \\implies x = 3 - 1{,}5t$. Subtraktion: $2y - t = 2 \\implies y = 1 + 0{,}5t$.',
                math: 'g_s:\\;\\vec{x} = \\begin{pmatrix}3\\\\1\\\\0\\end{pmatrix} + t\\begin{pmatrix}-1{,}5\\\\0{,}5\\\\1\\end{pmatrix}',
              },
            ],
            finalAnswer: 'Schnittgerade $g_s:\\;\\vec{x}=(3;1;0)^T + t(-3;1;2)^T$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-3-5',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Echt parallel vs. identisch',
          prompt: 'Entscheide für $g:\\;\\vec{x}=(1;0;2)^T + r(2;1;1)^T$ und $E:\\;x - y - z = -1$, ob $g \\parallel E$ (echt) oder $g \\subset E$ gilt.',
          steps: [
            {
              title: 'Richtungsvektor & Stützpunkt prüfen',
              explanation: '$\\vec{u}\\cdot\\vec{n} = 2 - 1 - 1 = 0$. Stützpunkt in $E$: $1 - 0 - 2 = -1 \\checkmark$.',
              math: 'g \\subset E',
            },
          ],
          finalAnswer: 'Die Gerade $g$ liegt vollständig in der Ebene $E$ ($g \\subset E$).',
        },
      },
    ],
  },
];
