import { Question } from '../types';

export const QUESTIONS: Question[] = [
  // =========================================================================
  // ANALYSIS (12 Aufgaben: exakt 2 je Teilthema ana-1 bis ana-6)
  // =========================================================================
  {
    id: 'q-ana-1',
    title: 'Lokale Extrema einer kubischen Funktion',
    category: 'analysis',
    examPart: 'teil-a',
    difficulty: 1,
    difficultyLabel: 'Leicht',
    type: 'multiple-choice',
    relatedTopicId: 'ana-1',
    prompt:
      'Gegeben ist die Funktion $f(x) = x^3 - 3x$. Welche Aussage zu den lokalen Extrempunkten des Graphen von $f$ trifft zu?',
    hint: 'Bilde $f\'(x) = 0$ und überprüfe das Vorzeichen von $f\'\'(x)$ an den gefundenen Stellen.',
    options: [
      { id: 'a', label: 'Hochpunkt bei $(-1 \\mid 2)$ und Tiefpunkt bei $(1 \\mid -2)$' },
      { id: 'b', label: 'Tiefpunkt bei $(-1 \\mid 2)$ und Hochpunkt bei $(1 \\mid -2)$' },
      { id: 'c', label: 'Nur ein Sattelpunkt bei $(0 \\mid 0)$' },
      { id: 'd', label: 'Hochpunkt bei $(1 \\mid 2)$ und Tiefpunkt bei $(-1 \\mid -2)$' },
    ],
    correctOptionId: 'a',
    solutionSteps: [
      {
        title: 'Erste und zweite Ableitung bilden',
        explanation: 'Potenzregel gliedweise anwenden:',
        math: 'f\'(x) = 3x^2 - 3, \\quad f\'\'(x) = 6x',
      },
      {
        title: 'Notwendige Bedingung f\'(x) = 0',
        explanation: 'Nach $x$ auflösen:',
        math: '3x^2 - 3 = 0 \\iff x^2 = 1 \\implies x_1 = -1, \\; x_2 = 1',
      },
      {
        title: 'Hinreichende Bedingung & Funktionswerte',
        explanation: 'Einsetzen in $f\'\'(x)$ und $f(x)$:',
        math: 'f\'\'(-1) = -6 < 0 \\Rightarrow \\text{HP}(-1 \\mid 2), \\quad f\'\'(1) = 6 > 0 \\Rightarrow \\text{TP}(1 \\mid -2)',
      },
    ],
    finalAnswer: 'Hochpunkt $\\text{HP}(-1 \\mid 2)$ und Tiefpunkt $\\text{TP}(1 \\mid -2)$ (Antwort A).',
  },
  {
    id: 'q-ana-1b',
    title: 'Tangenten- und Normalengleichung bestimmen',
    category: 'analysis',
    examPart: 'teil-a',
    difficulty: 1,
    difficultyLabel: 'Leicht',
    type: 'free-text',
    relatedTopicId: 'ana-1',
    prompt:
      'Gegeben ist $f(x) = \\frac{1}{2}x^2 + 1$. Bestimmen Sie die Gleichung der Tangente $t$ und der Normale $n$ an den Graphen von $f$ an der Stelle $x_0 = 2$.',
    hint: 'Berechne $f(2)$ und $f\'(2)$. Für die Normale gilt $m_n = -\\frac{1}{f\'(2)}$.',
    solutionSteps: [
      {
        title: 'Berührpunkt und Tangentensteigung berechnen',
        explanation: 'Funktionswert und erste Ableitung $f\'(x) = x$ bei $x_0 = 2$:',
        math: 'f(2) = \\frac{1}{2}\\cdot 4 + 1 = 3, \\qquad m_t = f\'(2) = 2',
      },
      {
        title: 'Tangentengleichung aufstellen',
        explanation: 'Einsetzen in $t(x) = f\'(x_0)(x - x_0) + f(x_0)$:',
        math: 't(x) = 2(x - 2) + 3 = 2x - 1',
      },
      {
        title: 'Normalengleichung aufstellen',
        explanation: 'Normalensteigung $m_n = -\\frac{1}{2}$:',
        math: 'n(x) = -\\frac{1}{2}(x - 2) + 3 = -\\frac{1}{2}x + 4',
      },
    ],
    finalAnswer: 'Tangente $t(x) = 2x - 1$; Normale $n(x) = -\\frac{1}{2}x + 4$.',
  },
  {
    id: 'q-ana-2',
    title: 'Produkt- & Kettenregel bei e-Funktion',
    category: 'analysis',
    examPart: 'teil-a',
    difficulty: 1,
    difficultyLabel: 'Leicht',
    type: 'multiple-choice',
    relatedTopicId: 'ana-2',
    prompt:
      'Bestimmen Sie die erste Ableitung $f\'(x)$ der Funktion $f(x) = (2x + 1) \\cdot e^{-x}$ ohne Hilfsmittel.',
    hint: 'Wende die Produktregel mit $u(x) = 2x+1$ und $v(x) = e^{-x}$ an und klammere $e^{-x}$ aus.',
    options: [
      { id: 'a', label: '$f\'(x) = (2x + 3) \\cdot e^{-x}$' },
      { id: 'b', label: '$f\'(x) = (1 - 2x) \\cdot e^{-x}$' },
      { id: 'c', label: '$f\'(x) = -2 \\cdot e^{-x}$' },
      { id: 'd', label: '$f\'(x) = (2x - 1) \\cdot e^{-x}$' },
    ],
    correctOptionId: 'b',
    solutionSteps: [
      {
        title: 'Teilfunktionen ableiten',
        explanation: 'Mit $u(x) = 2x + 1$ und $v(x) = e^{-x}$ (Kettenregel für $v\'$):',
        math: 'u\'(x) = 2, \\quad v\'(x) = -e^{-x}',
      },
      {
        title: 'Produktregel einsetzen & vereinfachen',
        explanation: 'Nach $f\'(x) = u\'(x)v(x) + u(x)v\'(x)$:',
        math: 'f\'(x) = 2e^{-x} + (2x + 1)(-e^{-x}) = (2 - 2x - 1)e^{-x} = (1 - 2x)e^{-x}',
      },
    ],
    finalAnswer: '$f\'(x) = (1 - 2x) \\cdot e^{-x}$ (Antwort B).',
  },
  {
    id: 'q-ana-2b',
    title: 'Extremwertproblem mit Nebenbedingung',
    category: 'analysis',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'free-text',
    relatedTopicId: 'ana-2',
    prompt:
      'Aus einem $40\\text{ cm}$ langen Draht soll ein geschlossenes Rechteck mit möglichst großem Flächeninhalt gebogen werden. Bestimmen Sie die optimalen Seitenlängen $a$ und $b$ sowie den maximalen Flächeninhalt.',
    hint: 'Hauptbedingung: $A = a \\cdot b$. Nebenbedingung: Umfang $2a + 2b = 40$.',
    solutionSteps: [
      {
        title: 'Nebenbedingung in Zielfunktion einsetzen',
        explanation: 'Aus $2a + 2b = 40$ folgt $b = 20 - a$ ($0 < a < 20$):',
        math: 'A(a) = a(20 - a) = 20a - a^2',
      },
      {
        title: 'Ableiten & Extremstelle bestimmen',
        explanation: 'Notwendige und hinreichende Bedingung:',
        math: 'A\'(a) = 20 - 2a = 0 \\implies a = 10\\text{ cm}, \\qquad A\'\'(10) = -2 < 0 \\; (\\text{Maximum})',
      },
      {
        title: 'Zweite Seite & maximaler Flächeninhalt',
        explanation: 'Einsetzen liefert ein Quadrat:',
        math: 'b = 20 - 10 = 10\\text{ cm}, \\qquad A_{\\max} = 10 \\cdot 10 = 100\\text{ cm}^2',
      },
    ],
    finalAnswer: 'Quadrat mit $a = b = 10\\text{ cm}$; maximaler Flächeninhalt $A_{\\max} = 100\\text{ cm}^2$.',
  },
  {
    id: 'q-ana-3b',
    title: 'Exponentialgleichung exakt lösen & Asymptotik',
    category: 'analysis',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'free-text',
    relatedTopicId: 'ana-3',
    prompt:
      '1. Lösen Sie die Gleichung $2 \\cdot e^{3x - 1} - 6 = 0$ exakt nach $x$ auf.\n2. Geben Sie den Grenzwert $\\lim_{x \\to \\infty} (x^2 \\cdot e^{-x})$ an und begründen Sie kurz.',
    hint: 'Isoliere zuerst $e^{3x-1}$ und wende dann den natürlichen Logarithmus $\\ln$ an.',
    solutionSteps: [
      {
        title: 'Exponentialgleichung umformen',
        explanation: 'Addiere $6$, teile durch $2$ und logarithmiere beide Seiten:',
        math: '2e^{3x-1} = 6 \\iff e^{3x-1} = 3 \\iff 3x - 1 = \\ln(3) \\iff x = \\frac{1 + \\ln(3)}{3}',
      },
      {
        title: 'Grenzwert für x gegen unendlich',
        explanation: 'Die Exponentialfunktion wächst im Nenner ($e^x$) schneller als jede Potenzfunktion ($x^2$):',
        math: '\\lim_{x \\to \\infty} \\frac{x^2}{e^x} = 0',
      },
    ],
    finalAnswer: '1. $x = \\frac{1 + \\ln(3)}{3}$; 2. Der Grenzwert ist $0$.',
  },
  {
    id: 'q-ana-4',
    title: 'Exponentielles Wachstum & Zeitberechnung',
    category: 'analysis',
    examPart: 'teil-b',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'multiple-choice',
    relatedTopicId: 'ana-3',
    prompt:
      'Eine Zellkultur wächst nach dem Gesetz $N(t) = 500 \\cdot e^{0{,}2 t}$ ($t$ in Stunden). Nach wie vielen Stunden hat sich die Anfangspopulation vervierfacht?',
    hint: 'Setze $N(t) = 4 \\cdot 500 = 2000$ und löse die Exponentialgleichung mithilfe von $\\ln$.',
    options: [
      { id: 'a', label: '$t = \\frac{\\ln(4)}{0{,}2} \\approx 6{,}93\\text{ h}$' },
      { id: 'b', label: '$t = \\frac{\\ln(2)}{0{,}2} \\approx 3{,}47\\text{ h}$' },
      { id: 'c', label: '$t = 20\\text{ h}$' },
      { id: 'd', label: '$t = \\frac{4}{0{,}2 \\cdot e} \\approx 7{,}36\\text{ h}$' },
    ],
    correctOptionId: 'a',
    solutionSteps: [
      {
        title: 'Gleichung aufstellen',
        explanation: 'Vervierfachung von $N_0 = 500$ bedeutet $N(t) = 2000$:',
        math: '500 \\cdot e^{0{,}2t} = 2000 \\iff e^{0{,}2t} = 4',
      },
      {
        title: 'Logarithmieren',
        explanation: 'Beide Seiten mit dem natürlichen Logarithmus $\\ln$ umformen:',
        math: '0{,}2t = \\ln(4) \\iff t = \\frac{\\ln(4)}{0{,}2} = 5\\ln(4) \\approx 6{,}93\\text{ h}',
      },
    ],
    finalAnswer: 'Nach $t = 5\\ln(4) \\approx 6{,}93\\text{ Stunden}$ (Antwort A).',
  },
  {
    id: 'q-ana-3',
    title: 'Fläche zwischen Parabel und Ursprungsgerade',
    category: 'analysis',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'free-text',
    relatedTopicId: 'ana-4',
    prompt:
      'Berechnen Sie den Inhalt der Fläche, die von den Graphen von $f(x) = x^2$ und $g(x) = 2x$ vollständig eingeschlossen wird.',
    hint: 'Bestimme zuerst die beiden Schnittstellen via $x^2 = 2x$ und integriere die Differenzfunktion.',
    solutionSteps: [
      {
        title: 'Schnittstellen ermitteln',
        explanation: 'Gleichsetzen von $f(x)$ und $g(x)$:',
        math: 'x^2 = 2x \\iff x(x - 2) = 0 \\implies x_1 = 0, \\; x_2 = 2',
      },
      {
        title: 'Differenzfunktion integrieren',
        explanation: 'Auf $[0; 2]$ gilt $g(x) \\ge f(x)$, also integrieren wir $2x - x^2$:',
        math: 'A = \\int_0^2 (2x - x^2)\\,dx = \\left[ x^2 - \\frac{1}{3}x^3 \\right]_0^2 = \\left(4 - \\frac{8}{3}\\right) - 0 = \\frac{4}{3}',
      },
    ],
    finalAnswer: 'Der eingeschlossene Flächeninhalt beträgt $A = \\frac{4}{3}\\text{ FE} \\approx 1{,}33\\text{ FE}$.',
  },
  {
    id: 'q-ana-4b',
    title: 'Mittelwert einer Funktion im Intervall',
    category: 'analysis',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'multiple-choice',
    relatedTopicId: 'ana-4',
    prompt:
      'Welchen mittleren Funktionswert $\\bar{y}$ nimmt die Funktion $f(x) = 3x^2 + 1$ auf dem Intervall $[0; 2]$ an?',
    hint: 'Nutze die Mittelwertformel $\\bar{y} = \\frac{1}{b - a} \\int_a^b f(x)\\,dx$.',
    options: [
      { id: 'a', label: '$\\bar{y} = 10$' },
      { id: 'b', label: '$\\bar{y} = 5$' },
      { id: 'c', label: '$\\bar{y} = 7$' },
      { id: 'd', label: '$\\bar{y} = 4$' },
    ],
    correctOptionId: 'b',
    solutionSteps: [
      {
        title: 'Mittelwert-Integral ansetzen',
        explanation: 'Mit $a = 0$ und $b = 2$ beträgt die Intervallbreite $b - a = 2$:',
        math: '\\bar{y} = \\frac{1}{2 - 0} \\int_0^2 (3x^2 + 1)\\,dx',
      },
      {
        title: 'Stammfunktion bilden und auswerten',
        explanation: 'Stammfunktion ist $F(x) = x^3 + x$:',
        math: '\\bar{y} = \\frac{1}{2} \\Big[ x^3 + x \\Big]_0^2 = \\frac{1}{2} (8 + 2 - 0) = 5',
      },
    ],
    finalAnswer: 'Der mittlere Funktionswert beträgt $\\bar{y} = 5$ (Antwort B).',
  },
  {
    id: 'q-ana-5a',
    title: 'Uneigentliches Integral einer Potenzfunktion',
    category: 'analysis',
    examPart: 'teil-a',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'multiple-choice',
    relatedTopicId: 'ana-5',
    prompt:
      'Untersuchen Sie das uneigentliche Integral $\\int_1^{\\infty} \\frac{2}{x^3}\\,dx$ auf Konvergenz und bestimmen Sie ggf. seinen Wert.',
    hint: 'Schreibe $\\frac{2}{x^3} = 2x^{-3}$, integriere bis $u$ und bilde $\\lim_{u\\to\\infty}$.',
    options: [
      { id: 'a', label: 'Konvergent mit Wert $1$' },
      { id: 'b', label: 'Konvergent mit Wert $2$' },
      { id: 'c', label: 'Konvergent mit Wert $\\frac{1}{2}$' },
      { id: 'd', label: 'Divergent ($+\\infty$)' },
    ],
    correctOptionId: 'a',
    solutionSteps: [
      {
        title: 'Stammfunktion & bestimmte Integration bis u',
        explanation: 'Stammfunktion zu $2x^{-3}$ ist $\\frac{2}{-2}x^{-2} = -\\frac{1}{x^2}$:',
        math: '\\int_1^u 2x^{-3}\\,dx = \\left[-\\frac{1}{x^2}\\right]_1^u = -\\frac{1}{u^2} - (-1) = 1 - \\frac{1}{u^2}',
      },
      {
        title: 'Grenzwert bilden',
        explanation: 'Für $u \\to \\infty$ geht $\\frac{1}{u^2} \\to 0$:',
        math: '\\lim_{u \\to \\infty} \\left(1 - \\frac{1}{u^2}\\right) = 1',
      },
    ],
    finalAnswer: 'Das uneigentliche Integral konvergiert gegen $1$ (Antwort A).',
  },
  {
    id: 'q-ana-5b',
    title: 'Volumen eines Rotationskörpers um die x-Achse',
    category: 'analysis',
    examPart: 'teil-a',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'free-text',
    relatedTopicId: 'ana-5',
    prompt:
      'Der Graph der Funktion $f(x) = \\sqrt{2x}$ rotiert über dem Intervall $[0; 3]$ um die $x$-Achse. Berechnen Sie das Volumen $V$ des entstehenden Rotationskörpers exakt in Abhängigkeit von $\\pi$.',
    hint: 'Setze in $V = \\pi \\int_0^3 (f(x))^2\\,dx$ ein – durch das Quadrieren fällt die Wurzel weg.',
    solutionSteps: [
      {
        title: 'Rotationsformel ansetzen',
        explanation: 'Es gilt $(f(x))^2 = (\\sqrt{2x})^2 = 2x$ für $x \\ge 0$:',
        math: 'V = \\pi \\int_0^3 2x\\,dx',
      },
      {
        title: 'Integral auswerten',
        explanation: 'Stammfunktion zu $2x$ ist $x^2$:',
        math: 'V = \\pi \\Big[ x^2 \\Big]_0^3 = \\pi (9 - 0) = 9\\pi',
      },
    ],
    finalAnswer: 'Das Rotationsvolumen beträgt exakt $V = 9\\pi\\text{ VE} \\approx 28{,}27\\text{ VE}$.',
  },
  {
    id: 'q-ana-5',
    title: 'Kurvenschar & Ortskurve der Tiefpunkte',
    category: 'analysis',
    examPart: 'teil-b',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'free-text',
    relatedTopicId: 'ana-6',
    prompt:
      'Gegeben ist die Funktionsschar $f_a(x) = x^3 - 3ax^2$ mit $a > 0$. Bestimmen Sie die Koordinaten des lokalen Tiefpunktes in Abhängigkeit von $a$ und leiten Sie die Gleichung der Ortskurve aller Tiefpunkte her.',
    hint: 'Löse $f_a\'(x)=0$, prüfe mit $f_a\'\'(x) > 0$ ($a>0$) welcher Punkt der Tiefpunkt ist und eliminiere $a$ aus $(x(a) \\mid y(a))$.',
    solutionSteps: [
      {
        title: 'Ableitungen nach x bilden',
        explanation: 'Der Parameter $a$ wird wie eine Konstante behandelt:',
        math: 'f_a\'(x) = 3x^2 - 6ax = 3x(x - 2a), \\quad f_a\'\'(x) = 6x - 6a',
      },
      {
        title: 'Tiefpunkt identifizieren',
        explanation: 'Aus $f_a\'(x) = 0$ folgen $x_1 = 0$ und $x_2 = 2a$. Mit $a > 0$ gilt:',
        math: 'f_a\'\'(2a) = 12a - 6a = 6a > 0 \\implies \\text{Tiefpunkt bei } x = 2a',
      },
      {
        title: 'y-Koordinate & Ortskurve bestimmen',
        explanation: 'Einsetzen von $x = 2a$ liefert $y = (2a)^3 - 3a(2a)^2 = -4a^3$. Mit $a = \\frac{x}{2}$:',
        math: 'y_{\\text{Ort}}(x) = -4\\left(\\frac{x}{2}\\right)^3 = -\\frac{1}{2}x^3 \\quad (x > 0)',
      },
    ],
    finalAnswer: 'Tiefpunkt $\\text{TP}_a(2a \\mid -4a^3)$; Ortskurve $y = -\\frac{1}{2}x^3$ für $x > 0$.',
  },
  {
    id: 'q-ana-6b',
    title: 'Gemeinsame Punkte (Fixpunkte) einer Kurvenschar',
    category: 'analysis',
    examPart: 'teil-a',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'multiple-choice',
    relatedTopicId: 'ana-6',
    prompt:
      'Welcher Punkt $P$ liegt auf allen Graphen der Funktionsschar $f_k(x) = x^2 - k(x - 2) + 1$ ($k \\in \\mathbb{R}$)?',
    hint: 'Wann verschwindet der Term mit dem Parameter $k$ unabhängig davon, welchen Wert $k$ hat?',
    options: [
      { id: 'a', label: '$P(0 \\mid 1)$' },
      { id: 'b', label: '$P(2 \\mid 5)$' },
      { id: 'c', label: '$P(-2 \\mid 5)$' },
      { id: 'd', label: '$P(2 \\mid 1)$' },
    ],
    correctOptionId: 'b',
    solutionSteps: [
      {
        title: 'Parameterterm eliminieren',
        explanation: 'Der Wert $f_k(x)$ ist genau dann unabhängig von $k$, wenn der Faktor bei $k$ gleich Null ist:',
        math: 'x - 2 = 0 \\iff x = 2',
      },
      {
        title: 'Zugehörige y-Koordinate berechnen',
        explanation: 'Einsetzen von $x = 2$ in $f_k(x)$:',
        math: 'f_k(2) = 2^2 - k(2 - 2) + 1 = 4 - 0 + 1 = 5 \\implies P(2 \\mid 5)',
      },
    ],
    finalAnswer: 'Alle Graphen verlaufen durch den Fixpunkt $P(2 \\mid 5)$ (Antwort B).',
  },

  // =========================================================================
  // ANALYTISCHE GEOMETRIE (10 Aufgaben: exakt 2 je Teilthema geo-1 bis geo-5)
  // =========================================================================
  {
    id: 'q-geo-1',
    title: 'Kollinearität zweier Vektoren',
    category: 'geometrie',
    examPart: 'teil-a',
    difficulty: 1,
    difficultyLabel: 'Leicht',
    type: 'multiple-choice',
    relatedTopicId: 'geo-1',
    prompt:
      'Für welchen Wert des Parameters $k \\in \\mathbb{R}$ sind die Vektoren $\\vec{a} = \\begin{pmatrix}2\\\\-4\\\\6\\end{pmatrix}$ und $\\vec{b} = \\begin{pmatrix}-1\\\\k\\\\-3\\end{pmatrix}$ kollinear (linear abhängig)?',
    hint: 'Prüfe, mit welchem Faktor $r$ die erste und dritte Komponente von $\\vec{b}$ multipliziert werden müssen, um $\\vec{a}$ zu erhalten.',
    options: [
      { id: 'a', label: '$k = -2$' },
      { id: 'b', label: '$k = 2$' },
      { id: 'c', label: '$k = 4$' },
      { id: 'd', label: '$k = -8$' },
    ],
    correctOptionId: 'b',
    solutionSteps: [
      {
        title: 'Kollinearitätsbedingung ansetzen',
        explanation: 'Es muss ein $r \\in \\mathbb{R}$ existieren mit $\\vec{a} = r \\cdot \\vec{b}$:',
        math: '\\begin{pmatrix}2\\\\-4\\\\6\\end{pmatrix} = r \\cdot \\begin{pmatrix}-1\\\\k\\\\-3\\end{pmatrix}',
      },
      {
        title: 'Faktor r bestimmen & k berechnen',
        explanation: 'Aus Zeile 1 ($2 = -r$) und Zeile 3 ($6 = -3r$) folgt $r = -2$. Einsetzen in Zeile 2:',
        math: '-4 = (-2) \\cdot k \\iff k = 2',
      },
    ],
    finalAnswer: 'Für $k = 2$ gilt $\\vec{a} = -2\\vec{b}$ (Antwort B).',
  },
  {
    id: 'q-geo-1b',
    title: 'Dreiecksschwerpunkt & Einheitsvektor',
    category: 'geometrie',
    examPart: 'teil-a',
    difficulty: 1,
    difficultyLabel: 'Leicht',
    type: 'free-text',
    relatedTopicId: 'geo-1',
    prompt:
      'Gegeben sind die Punkte $A(1|2|0)$, $B(3|4|1)$ und $C(2|0|5)$. Bestimmen Sie die Koordinaten des Dreiecksschwerpunkts $S$ sowie den Einheitsvektor $\\vec{u}_0$ in Richtung $\\vec{AB}$.',
    hint: 'Schwerpunkt: $\\vec{OS} = \\frac{1}{3}(\\vec{OA} + \\vec{OB} + \\vec{OC})$. Einheitsvektor: $\\vec{u}_0 = \\frac{1}{|\\vec{AB}|}\\vec{AB}$.',
    solutionSteps: [
      {
        title: 'Schwerpunkt S berechnen',
        explanation: 'Mittelwert der drei Ortsvektoren:',
        math: '\\vec{OS} = \\frac{1}{3}\\left(\\begin{pmatrix}1\\\\2\\\\0\\end{pmatrix} + \\begin{pmatrix}3\\\\4\\\\1\\end{pmatrix} + \\begin{pmatrix}2\\\\0\\\\5\\end{pmatrix}\\right) = \\frac{1}{3}\\begin{pmatrix}6\\\\6\\\\6\\end{pmatrix} = \\begin{pmatrix}2\\\\2\\\\2\\end{pmatrix}',
      },
      {
        title: 'Verbindungsvektor AB & Betrag',
        explanation: 'Spitze minus Fuß:',
        math: '\\vec{AB} = \\begin{pmatrix}2\\\\2\\\\1\\end{pmatrix}, \\qquad |\\vec{AB}| = \\sqrt{2^2 + 2^2 + 1^2} = \\sqrt{9} = 3',
      },
      {
        title: 'Einheitsvektor normieren',
        explanation: 'Teilen durch die Länge $3$:',
        math: '\\vec{u}_0 = \\frac{1}{3}\\begin{pmatrix}2\\\\2\\\\1\\end{pmatrix}',
      },
    ],
    finalAnswer: 'Schwerpunkt $S(2 \\mid 2 \\mid 2)$; Einheitsvektor $\\vec{u}_0 = \\frac{1}{3}\\begin{pmatrix}2\\\\2\\\\1\\end{pmatrix}$.',
  },
  {
    id: 'q-geo-2',
    title: 'Orthogonalität via Skalarprodukt',
    category: 'geometrie',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'multiple-choice',
    relatedTopicId: 'geo-2',
    prompt:
      'Für welchen Parameterwert $t \\in \\mathbb{R}$ stehen die Vektoren $\\vec{u} = \\begin{pmatrix}t\\\\2\\\\-1\\end{pmatrix}$ und $\\vec{v} = \\begin{pmatrix}3\\\\t\\\\5\\end{pmatrix}$ senkrecht aufeinander?',
    hint: 'Zwei Vektoren sind genau dann orthogonal, wenn ihr Skalarprodukt $\\vec{u} \\cdot \\vec{v} = 0$ ist.',
    options: [
      { id: 'a', label: '$t = 0$' },
      { id: 'b', label: '$t = -1$' },
      { id: 'c', label: '$t = 1$' },
      { id: 'd', label: '$t = 5$' },
    ],
    correctOptionId: 'c',
    solutionSteps: [
      {
        title: 'Skalarprodukt gleich Null setzen',
        explanation: 'Komponentenweise multiplizieren und addieren:',
        math: '\\vec{u} \\cdot \\vec{v} = t \\cdot 3 + 2 \\cdot t + (-1) \\cdot 5 = 5t - 5 = 0',
      },
      {
        title: 'Nach t auflösen',
        explanation: 'Umstellen der linearen Gleichung:',
        math: '5t = 5 \\iff t = 1',
      },
    ],
    finalAnswer: 'Für $t = 1$ stehen die Vektoren senkrecht aufeinander (Antwort C).',
  },
  {
    id: 'q-geo-4',
    title: 'Pyramiden-Volumen mit dem Spatprodukt',
    category: 'geometrie',
    examPart: 'teil-b',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'multiple-choice',
    relatedTopicId: 'geo-2',
    prompt:
      'Eine dreiseitige Pyramide besitzt die Eckpunkte $A(0|0|0)$, $B(2|0|0)$, $C(0|3|0)$ und die Spitze $D(0|0|4)$. Welches Volumen besitzt die Pyramide?',
    hint: 'Nutze die Volumenformel für eine Dreieckspyramide: $V = \\frac{1}{6} |(\\vec{AB} \\times \\vec{AC}) \\cdot \\vec{AD}|$.',
    options: [
      { id: 'a', label: '$V = 24\\text{ VE}$' },
      { id: 'b', label: '$V = 8\\text{ VE}$' },
      { id: 'c', label: '$V = 4\\text{ VE}$' },
      { id: 'd', label: '$V = 12\\text{ VE}$' },
    ],
    correctOptionId: 'c',
    solutionSteps: [
      {
        title: 'Kantenvektoren von A aus bilden',
        explanation: 'Da $A$ der Ursprung ist, entsprechen die Kantenvektoren den Ortsvektoren:',
        math: '\\vec{AB} = \\begin{pmatrix}2\\\\0\\\\0\\end{pmatrix}, \\quad \\vec{AC} = \\begin{pmatrix}0\\\\3\\\\0\\end{pmatrix}, \\quad \\vec{AD} = \\begin{pmatrix}0\\\\0\\\\4\\end{pmatrix}',
      },
      {
        title: 'Kreuz- und Spatprodukt auswerten',
        explanation: 'Einsetzen in $V = \\frac{1}{6} |(\\vec{AB} \\times \\vec{AC}) \\cdot \\vec{AD}|$:',
        math: '\\vec{AB} \\times \\vec{AC} = \\begin{pmatrix}0\\\\0\\\\6\\end{pmatrix} \\implies V = \\frac{1}{6} \\left| \\begin{pmatrix}0\\\\0\\\\6\\end{pmatrix} \\cdot \\begin{pmatrix}0\\\\0\\\\4\\end{pmatrix} \\right| = \\frac{24}{6} = 4\\text{ VE}',
      },
    ],
    finalAnswer: 'Das Volumen der Dreieckspyramide beträgt $V = 4\\text{ VE}$ (Antwort C).',
  },
  {
    id: 'q-geo-3a',
    title: 'Parameterform in Koordinatenform umwandeln',
    category: 'geometrie',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'multiple-choice',
    relatedTopicId: 'geo-3',
    prompt:
      'Welche Koordinatenform beschreibt die Ebene $E: \\vec{x} = \\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix} + r\\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix} + s\\begin{pmatrix}0\\\\1\\\\1\\end{pmatrix}$?',
    hint: 'Bilde $\\vec{n} = \\vec{u} \\times \\vec{v}$ und berechne $d = \\vec{n} \\cdot \\vec{p}$.',
    options: [
      { id: 'a', label: '$x_1 - x_2 + x_3 = 3$' },
      { id: 'b', label: '$x_1 + x_2 + x_3 = 3$' },
      { id: 'c', label: '$x_1 - x_2 - x_3 = -1$' },
      { id: 'd', label: '$2x_1 - x_2 + x_3 = 4$' },
    ],
    correctOptionId: 'a',
    solutionSteps: [
      {
        title: 'Normalenvektor über Kreuzprodukt',
        explanation: 'Kreuzprodukt der beiden Spannvektoren:',
        math: '\\vec{n} = \\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix} \\times \\begin{pmatrix}0\\\\1\\\\1\\end{pmatrix} = \\begin{pmatrix}1\\cdot 1 - 0 \\\\ 0 - 1\\cdot 1 \\\\ 1\\cdot 1 - 0\\end{pmatrix} = \\begin{pmatrix}1\\\\-1\\\\1\\end{pmatrix}',
      },
      {
        title: 'Konstante d berechnen',
        explanation: 'Stützvektor $\\vec{p} = (1|0|2)^T$ einsetzen:',
        math: 'd = 1\\cdot 1 + (-1)\\cdot 0 + 1\\cdot 2 = 3 \\implies x_1 - x_2 + x_3 = 3',
      },
    ],
    finalAnswer: 'Die Koordinatenform lautet $x_1 - x_2 + x_3 = 3$ (Antwort A).',
  },
  {
    id: 'q-geo-3b',
    title: 'Achsenspurpunkte & Achsenabschnittsform',
    category: 'geometrie',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'free-text',
    relatedTopicId: 'geo-3',
    prompt:
      'Gegeben ist die Ebene $E: 2x_1 + 3x_2 - 6x_3 = 6$. Bestimmen Sie die drei Achsenspurpunkte $S_1, S_2, S_3$ und geben Sie die Achsenabschnittsform der Ebene an.',
    hint: 'Für $S_1$ setzt man $x_2 = x_3 = 0$ usw. Für die Achsenabschnittsform teilt man durch $6$.',
    solutionSteps: [
      {
        title: 'Achsenspurpunkte ermitteln',
        explanation: 'Jeweils zwei Koordinaten gleich Null setzen:',
        math: '2x_1 = 6 \\Rightarrow S_1(3|0|0), \\quad 3x_2 = 6 \\Rightarrow S_2(0|2|0), \\quad -6x_3 = 6 \\Rightarrow S_3(0|0|-1)',
      },
      {
        title: 'Achsenabschnittsform notieren',
        explanation: 'Gleichung durch $6$ dividieren:',
        math: '\\frac{x_1}{3} + \\frac{x_2}{2} + \\frac{x_3}{-1} = 1',
      },
    ],
    finalAnswer: 'Spurpunkte $S_1(3|0|0)$, $S_2(0|2|0)$, $S_3(0|0|-1)$; Achsenabschnittsform $\\frac{x_1}{3} + \\frac{x_2}{2} - x_3 = 1$.',
  },
  {
    id: 'q-geo-3',
    title: 'Durchstoßpunkt Gerade – Ebene',
    category: 'geometrie',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'free-text',
    relatedTopicId: 'geo-4',
    prompt:
      'Bestimmen Sie den Durchstoßpunkt $S$ der Geraden $g: \\vec{x} = \\begin{pmatrix}0\\\\1\\\\2\\end{pmatrix} + r \\begin{pmatrix}1\\\\2\\\\-1\\end{pmatrix}$ durch die Ebene $E: 2x_1 + x_2 - 3x_3 = 9$.',
    hint: 'Setze die drei Koordinatenzeilen $x_1 = r$, $x_2 = 1 + 2r$ und $x_3 = 2 - r$ in die Ebenengleichung ein.',
    solutionSteps: [
      {
        title: 'Geradengleichung in Ebene einsetzen',
        explanation: 'Koordinatenzeilen in $E$ übertragen:',
        math: '2(r) + (1 + 2r) - 3(2 - r) = 9',
      },
      {
        title: 'Parameter r bestimmen',
        explanation: 'Klammern auflösen und zusammenfassen:',
        math: '2r + 1 + 2r - 6 + 3r = 9 \\iff 7r - 5 = 9 \\iff 7r = 14 \\iff r = 2',
      },
      {
        title: 'Schnittpunkt berechnen',
        explanation: 'Einsetzen von $r = 2$ in die Geradengleichung $g$:',
        math: '\\vec{OS} = \\begin{pmatrix}0\\\\1\\\\2\\end{pmatrix} + 2\\begin{pmatrix}1\\\\2\\\\-1\\end{pmatrix} = \\begin{pmatrix}2\\\\5\\\\0\\end{pmatrix}',
      },
    ],
    finalAnswer: 'Der Durchstoßpunkt lautet $S(2 \\mid 5 \\mid 0)$.',
  },
  {
    id: 'q-geo-4b',
    title: 'Spiegelung eines Punktes an einer Ebene (LK)',
    category: 'geometrie',
    examPart: 'teil-b',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'free-text',
    relatedTopicId: 'geo-4',
    prompt:
      'Spiegeln Sie den Punkt $P(3|1|2)$ an der Ebene $E: x_1 + 2x_2 + 2x_3 = 18$. Bestimmen Sie sowohl den Lotfußpunkt $F$ als auch den Spiegelpunkt $P\'$.',
    hint: 'Stelle die Lotgerade $l: \\vec{x} = \\vec{OP} + t\\vec{n}$ auf, schneide mit $E$ für $F$ ($t$) und verwende $2t$ für $P\'$.',
    solutionSteps: [
      {
        title: 'Lotgerade aufstellen & mit E schneiden',
        explanation: 'Mit $\\vec{n} = (1|2|2)^T$ lautet $l: \\vec{x} = (3|1|2)^T + t(1|2|2)^T$. Einsetzen in $E$:',
        math: '(3 + t) + 2(1 + 2t) + 2(2 + 2t) = 18 \\iff 9 + 9t = 18 \\iff t = 1',
      },
      {
        title: 'Lotfußpunkt F & Spiegelpunkt P\' berechnen',
        explanation: 'Einsetzen von $t = 1$ liefert $F$, doppelter Parameter $2t = 2$ liefert $P\'$:',
        math: '\\vec{OF} = \\begin{pmatrix}3\\\\1\\\\2\\end{pmatrix} + 1\\begin{pmatrix}1\\\\2\\\\2\\end{pmatrix} = \\begin{pmatrix}4\\\\3\\\\4\\end{pmatrix}, \\qquad \\vec{OP\'} = \\begin{pmatrix}3\\\\1\\\\2\\end{pmatrix} + 2\\begin{pmatrix}1\\\\2\\\\2\\end{pmatrix} = \\begin{pmatrix}5\\\\5\\\\6\\end{pmatrix}',
      },
    ],
    finalAnswer: 'Lotfußpunkt $F(4 \\mid 3 \\mid 4)$; Spiegelpunkt $P\'(5 \\mid 5 \\mid 6)$.',
  },
  {
    id: 'q-geo-5',
    title: 'Abstand Punkt–Ebene (HNF) & Schnittwinkel',
    category: 'geometrie',
    examPart: 'teil-b',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'free-text',
    relatedTopicId: 'geo-5',
    prompt:
      'Gegeben sind der Punkt $P(5|1|3)$, die Ebene $E: 2x_1 + x_2 - 2x_3 = 9$ sowie die Gerade $h: \\vec{x} = s\\begin{pmatrix}0\\\\1\\\\-1\\end{pmatrix}$. Berechnen Sie den Abstand $d(P; E)$ sowie den Schnittwinkel $\\alpha$ zwischen $h$ und $E$.',
    hint: 'Berechne zuerst $|\\vec{n}| = \\sqrt{2^2+1^2+(-2)^2}$ für die HNF und verwende für den Schnittwinkel Gerade–Ebene die Sinusformel.',
    solutionSteps: [
      {
        title: 'Abstand Punkt – Ebene mit der HNF',
        explanation: 'Mit $\\vec{n} = \\begin{pmatrix}2\\\\1\\\\-2\\end{pmatrix}$ ist $|\\vec{n}| = \\sqrt{4 + 1 + 4} = 3$:',
        math: 'd(P; E) = \\frac{|2\\cdot 5 + 1\\cdot 1 - 2\\cdot 3 - 9|}{3} = \\frac{|10 + 1 - 6 - 9|}{3} = \\frac{4}{3}\\text{ LE}',
      },
      {
        title: 'Schnittwinkel zwischen Gerade und Ebene',
        explanation: 'Mit Richtungsvektor $\\vec{u} = \\begin{pmatrix}0\\\\1\\\\-1\\end{pmatrix}$ ($|\\vec{u}| = \\sqrt{2}$) gilt die Sinusformel:',
        math: '\\sin(\\alpha) = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}| \\cdot |\\vec{n}|} = \\frac{|0\\cdot 2 + 1\\cdot 1 + (-1)\\cdot(-2)|}{\\sqrt{2} \\cdot 3} = \\frac{3}{3\\sqrt{2}} = \\frac{1}{\\sqrt{2}} \\implies \\alpha = 45^\\circ',
      },
    ],
    finalAnswer: 'Abstand $d(P; E) = \\frac{4}{3}\\text{ LE}$; Schnittwinkel $\\alpha = 45^\\circ$.',
  },
  {
    id: 'q-geo-5b',
    title: 'Abstand windschiefer Geraden',
    category: 'geometrie',
    examPart: 'teil-b',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'multiple-choice',
    relatedTopicId: 'geo-5',
    prompt:
      'Welchen kürzesten Abstand besitzen die beiden windschiefen Geraden $g: \\vec{x} = r\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}$ und $h: \\vec{x} = \\begin{pmatrix}2\\\\3\\\\4\\end{pmatrix} + s\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix}$?',
    hint: 'Nutze $d(g; h) = \\frac{|(\\vec{q} - \\vec{p}) \\cdot (\\vec{u} \\times \\vec{v})|}{|\\vec{u} \\times \\vec{v}|}$.',
    options: [
      { id: 'a', label: '$d = 2\\text{ LE}$' },
      { id: 'b', label: '$d = 3\\text{ LE}$' },
      { id: 'c', label: '$d = 4\\text{ LE}$' },
      { id: 'd', label: '$d = \\sqrt{29}\\text{ LE}$' },
    ],
    correctOptionId: 'c',
    solutionSteps: [
      {
        title: 'Gemeinsamen Normalenvektor bilden',
        explanation: 'Kreuzprodukt der Richtungsvektoren $\\vec{u} = (1|0|0)^T$ und $\\vec{v} = (0|1|0)^T$:',
        math: '\\vec{n} = \\vec{u} \\times \\vec{v} = \\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix}, \\qquad |\\vec{n}| = 1',
      },
      {
        title: 'Abstandsformel auswerten',
        explanation: 'Mit $\\vec{q} - \\vec{p} = (2|3|4)^T$:',
        math: 'd(g; h) = \\frac{\\left|\\begin{pmatrix}2\\\\3\\\\4\\end{pmatrix} \\cdot \\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix}\\right|}{1} = 4\\text{ LE}',
      },
    ],
    finalAnswer: 'Der Abstand beträgt $d = 4\\text{ LE}$ (Antwort C).',
  },

  // =========================================================================
  // STOCHASTIK (8 Aufgaben: exakt 2 je Teilthema sto-1 bis sto-4)
  // =========================================================================
  {
    id: 'q-sto-1',
    title: 'Bedingte Wahrscheinlichkeit & Unabhängigkeit',
    category: 'stochastik',
    examPart: 'teil-a',
    difficulty: 1,
    difficultyLabel: 'Leicht',
    type: 'multiple-choice',
    relatedTopicId: 'sto-1',
    prompt:
      'Für zwei Ereignisse $A$ und $B$ eines Zufallsexperiments gilt $P(A) = 0{,}4$, $P(B) = 0{,}5$ und $P(A \\cap B) = 0{,}2$. Welche Aussage ist korrekt?',
    hint: 'Berechne $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$ und prüfe $P(A \\cap B) \\stackrel{?}{=} P(A) \\cdot P(B)$.',
    options: [
      { id: 'a', label: '$P_A(B) = 0{,}5$; $A$ und $B$ sind stochastisch unabhängig.' },
      { id: 'b', label: '$P_A(B) = 0{,}4$; $A$ und $B$ sind stochastisch abhängig.' },
      { id: 'c', label: '$P_A(B) = 0{,}8$; $A$ und $B$ sind stochastisch unabhängig.' },
      { id: 'd', label: '$P_A(B) = 0{,}2$; $A$ und $B$ sind unvereinbar.' },
    ],
    correctOptionId: 'a',
    solutionSteps: [
      {
        title: 'Bedingte Wahrscheinlichkeit berechnen',
        explanation: 'Formel für $P_A(B)$ anwenden:',
        math: 'P_A(B) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0{,}2}{0{,}4} = 0{,}5',
      },
      {
        title: 'Unabhängigkeit prüfen',
        explanation: 'Produkt $P(A) \\cdot P(B)$ vergleichen:',
        math: 'P(A) \\cdot P(B) = 0{,}4 \\cdot 0{,}5 = 0{,}2 = P(A \\cap B) \\implies \\text{unabhängig}',
      },
    ],
    finalAnswer: '$P_A(B) = 0{,}5$; die Ereignisse sind stochastisch unabhängig (Antwort A).',
  },
  {
    id: 'q-sto-1b',
    title: 'Satz von Bayes (Medizinischer Test)',
    category: 'stochastik',
    examPart: 'teil-b',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'free-text',
    relatedTopicId: 'sto-1',
    prompt:
      'In einer Bevölkerung sind $2\\%$ der Personen infiziert ($I$). Ein Test erkennt $98\\%$ der Infizierten positiv ($T$), fällt aber auch bei $5\\%$ der Gesunden ($\\overline{I}$) fälschlich positiv aus. Berechnen Sie die Wahrscheinlichkeit $P_T(I)$, bei positivem Testergebnis tatsächlich infiziert zu sein.',
    hint: 'Nutze die totale Wahrscheinlichkeit $P(T) = P(I)P_I(T) + P(\\overline{I})P_{\\overline{I}}(T)$ und den Satz von Bayes.',
    solutionSteps: [
      {
        title: 'Totale Wahrscheinlichkeit für positives Ergebnis P(T)',
        explanation: 'Mit $P(I)=0{,}02$, $P(\\overline{I})=0{,}98$, $P_I(T)=0{,}98$ und $P_{\\overline{I}}(T)=0{,}05$:',
        math: 'P(T) = 0{,}02 \\cdot 0{,}98 + 0{,}98 \\cdot 0{,}05 = 0{,}0196 + 0{,}0490 = 0{,}0686',
      },
      {
        title: 'Satz von Bayes anwenden',
        explanation: 'Verhältnis von richtig-positiven zu allen positiven Tests:',
        math: 'P_T(I) = \\frac{0{,}0196}{0{,}0686} = \\frac{2}{7} \\approx 28{,}57\\%',
      },
    ],
    finalAnswer: '$P_T(I) = \\frac{2}{7} \\approx 28{,}57\\%$.',
  },
  {
    id: 'q-sto-2',
    title: 'Erwartungswert & Varianz einer Zufallsgröße',
    category: 'stochastik',
    examPart: 'teil-a',
    difficulty: 1,
    difficultyLabel: 'Leicht',
    type: 'free-text',
    relatedTopicId: 'sto-2',
    prompt:
      'Eine diskrete Zufallsgröße $X$ nimmt die Werte $-1$, $1$ und $3$ mit den Wahrscheinlichkeiten $P(X=-1)=0{,}5$, $P(X=1)=0{,}3$ und $P(X=3)=0{,}2$ an. Berechnen Sie den Erwartungswert $E(X)$ und die Varianz $\\text{Var}(X)$.',
    hint: 'Nutze $\\mu = \\sum x_i P(X=x_i)$ und anschließend $\\text{Var}(X) = \\sum (x_i - \\mu)^2 P(X=x_i)$ oder den Verschiebungssatz $E(X^2) - \\mu^2$.',
    solutionSteps: [
      {
        title: 'Erwartungswert berechnen',
        explanation: 'Werte mit ihren Wahrscheinlichkeiten multiplizieren und addieren:',
        math: '\\mu = E(X) = (-1)\\cdot 0{,}5 + 1\\cdot 0{,}3 + 3\\cdot 0{,}2 = -0{,}5 + 0{,}3 + 0{,}6 = 0{,}4',
      },
      {
        title: 'Varianz über den Verschiebungssatz bestimmen',
        explanation: 'Zunächst $E(X^2)$ berechnen und $\\mu^2$ abziehen:',
        math: 'E(X^2) = (-1)^2\\cdot 0{,}5 + 1^2\\cdot 0{,}3 + 3^2\\cdot 0{,}2 = 0{,}5 + 0{,}3 + 1{,}8 = 2{,}6',
      },
      {
        title: 'Varianz abschließen',
        explanation: 'Einsetzen in $\\text{Var}(X) = E(X^2) - \\mu^2$:',
        math: '\\text{Var}(X) = 2{,}6 - 0{,}4^2 = 2{,}6 - 0{,}16 = 2{,}44',
      },
    ],
    finalAnswer: '$E(X) = 0{,}4$ und $\\text{Var}(X) = 2{,}44$.',
  },
  {
    id: 'q-sto-2b',
    title: 'Lineare Transformation von Zufallsgrößen',
    category: 'stochastik',
    examPart: 'teil-a',
    difficulty: 1,
    difficultyLabel: 'Leicht',
    type: 'multiple-choice',
    relatedTopicId: 'sto-2',
    prompt:
      'Für eine Zufallsgröße $X$ sind $E(X) = 5$ und die Standardabweichung $\\sigma(X) = 2$ bekannt. Welche Werte besitzen Erwartungswert und Standardabweichung von $Y = 3X - 4$?',
    hint: 'Es gilt $E(aX + b) = a E(X) + b$ und $\\sigma(aX + b) = |a| \\cdot \\sigma(X)$.',
    options: [
      { id: 'a', label: '$E(Y) = 11$ und $\\sigma(Y) = 6$' },
      { id: 'b', label: '$E(Y) = 11$ und $\\sigma(Y) = 2$' },
      { id: 'c', label: '$E(Y) = 15$ und $\\sigma(Y) = 6$' },
      { id: 'd', label: '$E(Y) = 11$ und $\\sigma(Y) = 18$' },
    ],
    correctOptionId: 'a',
    solutionSteps: [
      {
        title: 'Erwartungswert transformieren',
        explanation: 'Die Verschiebung $-4$ wirkt direkt auf den Erwartungswert:',
        math: 'E(3X - 4) = 3 \\cdot E(X) - 4 = 3 \\cdot 5 - 4 = 11',
      },
      {
        title: 'Standardabweichung transformieren',
        explanation: 'Eine additive Verschiebung $-4$ ändert die Streuung nicht; Faktor $3$ skaliert linear:',
        math: '\\sigma(3X - 4) = |3| \\cdot \\sigma(X) = 3 \\cdot 2 = 6',
      },
    ],
    finalAnswer: '$E(Y) = 11$ und $\\sigma(Y) = 6$ (Antwort A).',
  },
  {
    id: 'q-sto-3',
    title: 'Bernoulli-Formel beim Würfelwurf',
    category: 'stochastik',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'multiple-choice',
    relatedTopicId: 'sto-3',
    prompt:
      'Ein fairer sechsseitiger Spielwürfel wird dreimal geworfen. Wie groß ist die Wahrscheinlichkeit, genau einmal eine „6“ zu werfen?',
    hint: 'Es liegt eine Bernoulli-Kette mit $n = 3$, $p = \\frac{1}{6}$ und $k = 1$ vor.',
    options: [
      { id: 'a', label: '$\\frac{1}{6}$' },
      { id: 'b', label: '$\\frac{25}{216}$' },
      { id: 'c', label: '$\\frac{25}{72}$' },
      { id: 'd', label: '$\\frac{125}{216}$' },
    ],
    correctOptionId: 'c',
    solutionSteps: [
      {
        title: 'Bernoulli-Formel ansetzen',
        explanation: 'Mit $n = 3$, $k = 1$ und $p = \\frac{1}{6}$:',
        math: 'P(X = 1) = \\binom{3}{1} \\cdot \\left(\\frac{1}{6}\\right)^1 \\cdot \\left(\\frac{5}{6}\\right)^2',
      },
      {
        title: 'Bruch exakt ausrechnen',
        explanation: 'Kürzen mit $3$:',
        math: 'P(X = 1) = 3 \\cdot \\frac{1}{6} \\cdot \\frac{25}{36} = \\frac{75}{216} = \\frac{25}{72}',
      },
    ],
    finalAnswer: 'Die Wahrscheinlichkeit beträgt $\\frac{25}{72} \\approx 34{,}7\\%$ (Antwort C).',
  },
  {
    id: 'q-sto-4',
    title: 'Mindeststichprobenumfang (3-mal-mindestens)',
    category: 'stochastik',
    examPart: 'teil-b',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'multiple-choice',
    relatedTopicId: 'sto-3',
    prompt:
      'In einer Produktion sind $5\\%$ der Bauteile fehlerhaft ($p = 0{,}05$). Wie viele Bauteile müssen mindestens entnommen werden, damit mit einer Wahrscheinlichkeit von mindestens $90\\%$ mindestens ein fehlerhaftes Bauteil dabei ist?',
    hint: 'Nutze das Gegenereignis: $1 - 0{,}95^n \\ge 0{,}90$.',
    options: [
      { id: 'a', label: '$n = 20$' },
      { id: 'b', label: '$n = 44$' },
      { id: 'c', label: '$n = 45$' },
      { id: 'd', label: '$n = 59$' },
    ],
    correctOptionId: 'c',
    solutionSteps: [
      {
        title: 'Ungleichung über das Gegenereignis',
        explanation: 'Mindestens ein fehlerhaftes Teil entspricht $1 - P(X = 0)$:',
        math: '1 - 0{,}95^n \\ge 0{,}90 \\iff 0{,}95^n \\le 0{,}10',
      },
      {
        title: 'Logarithmieren & Aufrunden',
        explanation: 'Division durch $\\ln(0{,}95) < 0$ kehrt das Relationszeichen um:',
        math: 'n \\ge \\frac{\\ln(0{,}10)}{\\ln(0{,}95)} \\approx 44{,}89 \\implies n_{\\min} = 45',
      },
    ],
    finalAnswer: 'Es müssen mindestens $n = 45$ Bauteile entnommen werden (Antwort C).',
  },
  {
    id: 'q-sto-5',
    title: 'Normalverteilung (Sigma-Regel) & Fehler 1. Art',
    category: 'stochastik',
    examPart: 'teil-b',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'free-text',
    relatedTopicId: 'sto-4',
    prompt:
      'Die Füllmenge einer Kaffeepackung ist normalverteilt mit $\\mu = 500\\text{ g}$ und $\\sigma = 4\\text{ g}$.\n1. Welcher prozentuale Anteil der Packungen wiegt nach der $2\\sigma$-Regel zwischen $492\\text{ g}$ und $508\\text{ g}$?\n2. Bei einem Hypothesentest zur Überprüfung von $H_0: \\mu = 500\\text{ g}$ tritt ein Fehler 1. Art auf. Erklären Sie diesen im Sachzusammenhang.',
    hint: 'Drücke die Grenzen $492$ und $508$ als $\\mu \\pm k \\cdot \\sigma$ aus und wiederhole die Definition des Fehlers 1. Art ($H_0$ irrtümlich ablehnen).',
    solutionSteps: [
      {
        title: 'Intervall in Standardabweichungen umrechnen',
        explanation: 'Mit $\\mu = 500$ und $\\sigma = 4$ gilt $492 = 500 - 2\\cdot 4$ und $508 = 500 + 2\\cdot 4$:',
        math: 'P(\\mu - 2\\sigma \\le X \\le \\mu + 2\\sigma) \\approx 95{,}4\\%',
      },
      {
        title: 'Fehler 1. Art im Sachzusammenhang deuten',
        explanation: 'Ein Fehler 1. Art liegt vor, wenn die Nullhypothese $H_0$ verworfen wird, obwohl sie in Wahrheit zutrifft:',
        math: '\\text{Die Anlage füllt korrekt mit } \\mu = 500\\text{ g ab, wird aber durch den Test fälschlich beanstandet.}',
      },
    ],
    finalAnswer:
      '1. Ca. $95{,}4\\%$ der Packungen wiegen zwischen $492\\text{ g}$ und $508\\text{ g}$.\n2. Fehler 1. Art: Eine korrekt arbeitende Abfüllanlage ($\\mu = 500\\text{ g}$) wird irrtümlich als fehlerhaft eingestuft.',
  },
  {
    id: 'q-sto-4b',
    title: 'Rechtsseitiger Signifikanztest (Ablehnungsbereich)',
    category: 'stochastik',
    examPart: 'teil-b',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'multiple-choice',
    relatedTopicId: 'sto-4',
    prompt:
      'Getestet wird $H_0: p = 0{,}2$ gegen $H_1: p > 0{,}2$ bei Stichprobenumfang $n = 50$ auf dem Signifikanzniveau $\\alpha = 5\\%$. Aus der Tabelle von $B_{50; 0{,}2}$ sind bekannt: $P(X \\le 14) \\approx 0{,}939$ und $P(X \\le 15) \\approx 0{,}969$. Wie lautet der Ablehnungsbereich $A$ von $H_0$?',
    hint: 'Für einen rechtsseitigen Test gilt $P(X \\ge k) = 1 - P(X \\le k - 1) \\le 0{,}05 \\iff P(X \\le k - 1) \\ge 0{,}95$.',
    options: [
      { id: 'a', label: '$A = \\{15; 16; \\dots; 50\\}$' },
      { id: 'b', label: '$A = \\{16; 17; \\dots; 50\\}$' },
      { id: 'c', label: '$A = \\{0; 1; \\dots; 15\\}$' },
      { id: 'd', label: '$A = \\{14; 15; \\dots; 50\\}$' },
    ],
    correctOptionId: 'b',
    solutionSteps: [
      {
        title: 'Gegenwahrscheinlichkeit auf <= 0,05 prüfen',
        explanation: 'Gesucht ist das kleinste $k$ mit $1 - P(X \\le k - 1) \\le 0{,}05 \\iff P(X \\le k - 1) \\ge 0{,}95$:',
        math: 'P(X \\le 14) = 0{,}939 < 0{,}95, \\qquad P(X \\le 15) = 0{,}969 \\ge 0{,}95',
      },
      {
        title: 'Kritischen Wert k bestimmen',
        explanation: 'Aus $k - 1 = 15$ folgt $k = 16$ ($P(X \\ge 16) \\approx 3{,}1\\% \\le 5\\%$):',
        math: 'A = \\{16; 17; \\dots; 50\\}',
      },
    ],
    finalAnswer: 'Der Ablehnungsbereich lautet $A = \\{16; 17; \\dots; 50\\}$ (Antwort B).',
  },

  // =========================================================================
  // IQB ABITURAUFGABENPOOL 2026 · ERHÖHTES ANFORDERUNGSNIVEAU (TEIL A)
  // =========================================================================
  {
    id: 'iqb-2026-ana-2-1',
    title: 'IQB 2026: Symmetrie & Wertemenge bei Transformation (Analysis 2.1)',
    category: 'analysis',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'free-text',
    relatedTopicId: 'ana-1',
    source: 'IQB Pool 2026 · eA',
    prompt:
      'Gegeben ist eine in $\\mathbb{R}$ definierte Funktion $f$ mit der Wertemenge $[-3;\\, 2[$.\n' +
      'a) Begründen Sie, dass der Graph von $f$ nicht symmetrisch bezüglich des Koordinatenursprungs ist.\n' +
      'b) Betrachtet wird die in $\\mathbb{R}$ definierte Funktion $h$ mit $h(x) = -2 \\cdot f(x - 5) + 1$. Geben Sie die Wertemenge von $h$ an und begründen Sie Ihre Angabe.',
    hint: 'Für Punktsymmetrie müsste zu jedem $y \\in W_f$ auch $-y$ in $W_f$ liegen. Bei b) verschiebt $(x-5)$ nur horizontal — betrachte schrittweise Spiegelung an der $x$-Achse, Streckung um $2$ und Verschiebung um $+1$ in $y$-Richtung.',
    solutionSteps: [
      {
        title: 'a) Punktsymmetrie über die Wertemenge widerlegen',
        explanation:
          'Wäre der Graph punktsymmetrisch zu $(0\\mid 0)$, müsste aus $f(x_0) = -3$ sofort $f(-x_0) = -f(x_0) = 3$ folgen.',
        math: '-3 \\in W_f, \\quad \\text{aber } 3 \\notin [-3;\\, 2[ \\implies \\text{nicht ursprungssymmetrisch}',
      },
      {
        title: 'b) Transformationen schrittweise auf die Wertemenge anwenden',
        explanation:
          'Die Verschiebung $x \\mapsto x - 5$ um $5$ in $x$-Richtung ändert die Wertemenge nicht ($[-3; 2[$). Danach wirken nacheinander:',
        math: '[-3;\\, 2[ \\xrightarrow{\\cdot(-1)} ]-2;\\, 3] \\xrightarrow{\\cdot 2} ]-4;\\, 6] \\xrightarrow{+1} ]-3;\\, 7]',
      },
    ],
    finalAnswer:
      'a) $-3 \\in W_f$, aber $3 \\notin W_f$.\nb) Die Wertemenge von $h$ ist $W_h = \\, ]-3;\\, 7]$.',
  },
  {
    id: 'iqb-2026-ana-2-2',
    title: 'IQB 2026: Waagerechte Tangente bei Schar h_a (Analysis 2.2)',
    category: 'analysis',
    examPart: 'teil-a',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'multiple-choice',
    relatedTopicId: 'ana-6',
    source: 'IQB Pool 2026 · eA',
    diagram: 'iqb-ana-2-2',
    prompt:
      'Die Abbildung zeigt den bezüglich des Koordinatenursprungs symmetrischen Graphen einer in $\\mathbb{R}$ definierten ganzrationalen Funktion $f$. Für jede reelle Zahl $a$ wird $h_a(x) = f(x) + a \\cdot x$ betrachtet. Der Graph von $h_a\'$ ist für jedes $a$ eine Parabel, deren Scheitelpunkt auf der $y$-Achse liegt. Es gibt genau einen ganzzahligen Wert von $a$, für den der Graph von $h_a$ genau eine waagerechte Tangente besitzt. Welcher Wert ist das?',
    hint: 'Bilde $h_a\'(x) = f\'(x) + a$. Da der Scheitelpunkt von $h_a\'$ auf der $y$-Achse ($x=0$) liegt, hat $h_a$ genau dann genau eine waagerechte Tangente, wenn $h_a\'(0) = 0$ gilt. Lies $f\'(0)$ aus dem Graphen ab!',
    options: [
      { id: 'a', label: '$a = -3$' },
      { id: 'b', label: '$a = 0$' },
      { id: 'c', label: '$a = 3$' },
      { id: 'd', label: '$a = 1$' },
    ],
    correctOptionId: 'c',
    solutionSteps: [
      {
        title: 'Ableitung der Schar h_a bilden',
        explanation: 'Ableiten nach $x$ liefert eine um $a$ vertikal verschobene Parabel:',
        math: 'h_a\'(x) = f\'(x) + a',
      },
      {
        title: 'Bedingung für genau eine waagerechte Tangente',
        explanation:
          'Eine Parabel mit Scheitel auf der $y$-Achse hat genau eine Nullstelle (Berührpunkt mit der $x$-Achse), wenn der Scheitelpunkt bei $x = 0$ auf der $x$-Achse liegt:',
        math: 'h_a\'(0) = 0 \\iff f\'(0) + a = 0 \\iff a = -f\'(0)',
      },
      {
        title: 'Steigung f\'(0) am Graphen im Ursprung ablesen',
        explanation:
          'Die Tangente an den Graphen von $f$ im Ursprung $(0\\mid 0)$ fällt durch $(1\\mid -3)$, hat also die Steigung $f\'(0) \\approx -3$:',
        math: 'a = -(-3) = 3',
      },
    ],
    finalAnswer: 'Der gesuchte ganzzahlige Parameterwert lautet $a = 3$ (Antwort C).',
  },
  {
    id: 'iqb-2026-ana-2-3',
    title: 'IQB 2026: Nullstellen einer Integralfunktion J(x) (Analysis 2.3)',
    category: 'analysis',
    examPart: 'teil-a',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'multiple-choice',
    relatedTopicId: 'ana-4',
    source: 'IQB Pool 2026 · eA',
    diagram: 'iqb-ana-2-3',
    prompt:
      'Die Abbildung zeigt den Graphen einer in $\\mathbb{R}$ definierten differenzierbaren Funktion $f$, die genau zwei Nullstellen hat: $-1{,}5$ und $0$. Betrachtet wird die in $\\mathbb{R}$ definierte Integralfunktion $J(x) = \\int_0^x f(t)\\,dt$. Wie viele Nullstellen besitzt $J$?',
    hint: 'Nutze $J(0) = 0$ und $J\'(x) = f(x)$. Prüfe getrennt die Bereiche $x > 0$ (Monotonie!) und $x < 0$ (Flächenausgleich links von $-1{,}5$ gegen die Fläche auf $[-1{,}5; 0]$).',
    options: [
      { id: 'a', label: 'Genau eine Nullstelle ($x = 0$).' },
      { id: 'b', label: 'Genau zwei Nullstellen ($x = 0$ und eine Stelle $a < -1{,}5$).' },
      { id: 'c', label: 'Genau drei Nullstellen ($x = 0$, $x = -1{,}5$ und eine Stelle $a > 0$).' },
      { id: 'd', label: 'Unendlich viele Nullstellen für $x < 0$.' },
    ],
    correctOptionId: 'b',
    solutionSteps: [
      {
        title: 'Untere Integrationsgrenze x = 0',
        explanation: 'Sind obere und untere Grenze gleich, ist das Integral stets $0$:',
        math: 'J(0) = \\int_0^0 f(t)\\,dt = 0 \\implies x_1 = 0 \\text{ ist Nullstelle}',
      },
      {
        title: 'Bereich x > 0 untersuchen',
        explanation:
          'Für $x > 0$ gilt laut Graph $J\'(x) = f(x) > 0$. Damit ist $J$ dort streng monoton steigend und stets positiv:',
        math: 'J(x) > J(0) = 0 \\; \\text{für alle } x > 0 \\implies \\text{keine weitere Nullstelle rechts}',
      },
      {
        title: 'Bereich x < 0 (Flächenausgleich) untersuchen',
        explanation:
          'Auf $[-1{,}5; 0]$ liegt $f$ oberhalb der $x$-Achse, wegen $x < 0$ ist $J(-1{,}5) = -\\int_{-1{,}5}^0 f(t)\\,dt < 0$. Links von $-1{,}5$ ist $f(t) < 0$ und wächst betragsmäßig stark an, sodass sich die orientierte Fläche genau einmal an einer Stelle $a < -1{,}5$ ausgleicht:',
        math: '\\int_{-1{,}5}^{a} f(t)\\,dt = -J(-1{,}5) \\iff J(a) = 0 \\quad (\\text{eindeutig wegen Monotonie auf } ]-\\infty; -1{,}5[)',
      },
    ],
    finalAnswer:
      'Die Integralfunktion $J$ hat genau zwei Nullstellen: $x = 0$ und eine Stelle $a < -1{,}5$ (Antwort B).',
  },
  {
    id: 'iqb-2026-agla1-2-1',
    title: 'IQB 2026: Matrixgleichung & Inverse ohne Invertieren (AG/LA A1 2.1)',
    category: 'geometrie',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'free-text',
    relatedTopicId: 'geo-1',
    source: 'IQB Pool 2026 · eA',
    prompt:
      'Gegeben ist die Matrix $A = \\begin{pmatrix} 6 & -2 & 0 \\\\ 4 & 0 & 0 \\\\ -4 & 4 & -2 \\end{pmatrix}$. Für eine reelle Zahl $a$ und den Vektor $\\vec{v_a} = \\begin{pmatrix} a \\\\ 1 \\\\ 0 \\end{pmatrix}$ gilt $A \\cdot \\vec{v_a} = 4 \\cdot \\vec{v_a}$.\n' +
      'a) Bestimmen Sie $a$.\n' +
      'b) Für jede reelle Zahl $c$ gibt es eine reelle Zahl $b$, sodass $A^{-1} \\cdot (b \\cdot \\vec{v_a}) = c \\cdot \\vec{v_a}$ gilt. Bestimmen Sie $b$ in Abhängigkeit von $c$, ohne die Matrix $A^{-1}$ zu berechnen.',
    hint: 'a) Vergleiche die 2. Komponente von $A \\cdot \\vec{v_a}$ und $4 \\cdot \\vec{v_a}$.\nb) Multipliziere die Gleichung von links mit $A$, um $A^{-1}$ aufzulösen, und nutze $A \\cdot \\vec{v_a} = 4\\vec{v_a}$.',
    solutionSteps: [
      {
        title: 'a) Parameter a über die zweite Zeile bestimmen',
        explanation:
          'Multiplikation der zweiten Zeile von $A$ mit $\\vec{v_a}$ liefert $4a + 0\\cdot 1 + 0\\cdot 0 = 4a$; auf der rechten Seite steht in der zweiten Komponente $4 \\cdot 1 = 4$:',
        math: '4a = 4 \\iff a = 1 \\quad \\text{(Probe: } A\\cdot (1|1|0)^T = (4|4|0)^T = 4\\vec{v_1}\\text{)}',
      },
      {
        title: 'b) Gleichung von links mit A multiplizieren',
        explanation: 'Wegen $A \\cdot A^{-1} = E$ fällt $A^{-1}$ sofort weg:',
        math: 'b \\cdot \\vec{v_a} = A \\cdot (c \\cdot \\vec{v_a}) = c \\cdot (A \\cdot \\vec{v_a}) = c \\cdot (4\\vec{v_a}) = 4c \\cdot \\vec{v_a}',
      },
      {
        title: 'Koeffizientenvergleich',
        explanation: 'Da $\\vec{v_a} = (1|1|0)^T \\neq \\vec{0}$ ist, müssen die Skalare übereinstimmen:',
        math: 'b = 4c',
      },
    ],
    finalAnswer: 'a) $a = 1$.\nb) $b = 4c$.',
  },
  {
    id: 'iqb-2026-agla1-2-2',
    title: 'IQB 2026: Orthogonale 2x2-Matrizen untersuchen (AG/LA A1 2.2)',
    category: 'geometrie',
    examPart: 'teil-a',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'free-text',
    relatedTopicId: 'geo-1',
    source: 'IQB Pool 2026 · eA',
    prompt:
      'Für jede Matrix $M = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ heißt $M^T = \\begin{pmatrix} a & c \\\\ b & d \\end{pmatrix}$ transponierte Matrix von $M$. Eine Matrix $M$ heißt orthogonal, wenn $M \\cdot M^T = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$ gilt.\n' +
      'a) Geben Sie eine orthogonale Matrix $M$ mit $a, b, c, d \\in \\{0;\\, 1\\}$ an, die sich von der Einheitsmatrix unterscheidet.\n' +
      'b) Beurteilen Sie die Aussage: „Es gibt orthogonale Matrizen der Form $M$ mit $a = d = \\frac{1}{3}\\sqrt{5}$, die ungleich sind.“',
    hint: 'a) Vertausche die Zeilen der Einheitsmatrix! b) Berechne $M \\cdot M^T$ mit $a=d=\\frac{1}{3}\\sqrt{5}$ und löse die entstehenden Gleichungen für $b$ und $c$.',
    solutionSteps: [
      {
        title: 'a) Orthogonale {0;1}-Matrix ungleich E',
        explanation: 'Die Spiegelungsmatrix an der Winkelhalbierenden erfüllt $M \\cdot M^T = E$:',
        math: 'M = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} \\implies \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}',
      },
      {
        title: 'b) Matrixprodukt M · M^T für a = d = 1/3·sqrt(5) ausmultiplizieren',
        explanation: 'Gleichsetzen aller Einträge von $M \\cdot M^T$ mit der Einheitsmatrix $E$:',
        math: '\\begin{pmatrix} \\frac{1}{3}\\sqrt{5} & b \\\\ c & \\frac{1}{3}\\sqrt{5} \\end{pmatrix} \\begin{pmatrix} \\frac{1}{3}\\sqrt{5} & c \\\\ b & \\frac{1}{3}\\sqrt{5} \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}',
      },
      {
        title: 'Gleichungssystem für b und c lösen',
        explanation:
          'Aus den Diagonaleinträgen folgt $\\frac{5}{9} + b^2 = 1 \\iff b^2 = \\frac{4}{9}$ und $c^2 + \\frac{5}{9} = 1 \\iff c^2 = \\frac{4}{9}$; aus dem Nebeneintrag $\\frac{1}{3}\\sqrt{5}(b + c) = 0 \\iff c = -b$:',
        math: '\\left(b = \\frac{2}{3} \\land c = -\\frac{2}{3}\\right) \\quad \\lor \\quad \\left(b = -\\frac{2}{3} \\land c = \\frac{2}{3}\\right)',
      },
    ],
    finalAnswer:
      'a) z. B. $M = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$.\nb) Die Aussage ist wahr: Es existieren zwei verschiedene Lösungen $(b=\\frac{2}{3}, c=-\\frac{2}{3})$ und $(b=-\\frac{2}{3}, c=\\frac{2}{3})$.',
  },
  {
    id: 'iqb-2026-agla2-2-3',
    title: 'IQB 2026: Symmetrieebenen einer Pyramidenschar (AG/LA A2 2.3)',
    category: 'geometrie',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'free-text',
    relatedTopicId: 'geo-3',
    source: 'IQB Pool 2026 · eA',
    prompt:
      'Für jedes $t \\in \\mathbb{R}^+$ ist die Pyramide $A_t B_t C D S_t$ mit $A_t(1\\mid 1+2t\\mid 0)$, $B_t(-1\\mid 1+2t\\mid 0)$, $C(-1\\mid -1\\mid 0)$, $D(1\\mid -1\\mid 0)$ und der Spitze $S_t(0\\mid t\\mid 6)$ gegeben. Jede Pyramide besitzt genau zwei Symmetrieebenen. Geben Sie für jeden Wert von $t$ Gleichungen für beide Symmetrieebenen an und begründen Sie Ihre Angaben.',
    hint: 'Vergleiche die $x$- und $y$-Koordinaten der Grundflächeneckpunkte und der Spitze $S_t$. Welche zwei zu den Koordinatenebenen parallelen Ebenen spiegeln die Punkte paarweise aufeinander?',
    solutionSteps: [
      {
        title: 'Erste Symmetrieebene: x = 0',
        explanation:
          'Die Punkte $D(1|-1|0)$ und $C(-1|-1|0)$ sowie $A_t(1|1+2t|0)$ und $B_t(-1|1+2t|0)$ unterscheiden sich jeweils nur im Vorzeichen der $x$-Koordinate. Die Spitze $S_t(0|t|6)$ hat $x = 0$:',
        math: 'E_1:\\; x = 0 \\quad (x_2x_3\\text{-Ebene})',
      },
      {
        title: 'Zweite Symmetrieebene: y = t',
        explanation:
          'Die Punkte $D$ und $A_t$ bzw. $C$ und $B_t$ stimmen in $x$- und $z$-Koordinate überein. Der Mittelwert ihrer $y$-Koordinaten ist jeweils $t$, und auch $S_t$ hat die $y$-Koordinate $t$:',
        math: '\\frac{(1 + 2t) + (-1)}{2} = t \\implies E_2:\\; y = t',
      },
    ],
    finalAnswer: 'Die beiden Symmetrieebenen lauten $E_1: x = 0$ und $E_2: y = t$.',
  },
  {
    id: 'iqb-2026-agla2-2-2',
    title: 'IQB 2026: Rechtwinklige & gleichschenklige Dreiecksschar (AG/LA A2 2.2)',
    category: 'geometrie',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'free-text',
    relatedTopicId: 'geo-4',
    source: 'IQB Pool 2026 · eA',
    diagram: 'iqb-agla-2-2',
    prompt:
      'Betrachtet werden die Dreiecke $A B_s C_t$ mit $A(0\\mid 0\\mid 0)$, $B_s(4s\\mid 3s\\mid 0)$ und $C_t(0\\mid 0\\mid t)$ mit $s, t \\in \\mathbb{R}^+$.\n' +
      'a) Begründen Sie, dass jedes Dreieck $A B_s C_t$ im Punkt $A$ rechtwinklig ist.\n' +
      'b) Zu jedem Wert von $s$ gibt es einen Wert von $t$, sodass das Dreieck $A B_s C_t$ gleichschenklig ist. Zeigen Sie, dass die zugehörigen Punkte $(s\\mid t)$ auf der in der Abbildung dargestellten Geraden liegen.',
    hint: 'a) Zeige $\\vec{AB_s} \\cdot \\vec{AC_t} = 0$ (bzw. $xy$-Ebene $\\perp$ $z$-Achse). b) Berechne $|\\overline{AB_s}| = |\\overline{AC_t}|$ und lies die Steigung der Geraden aus der Abbildung ab ($t = 5s$).',
    solutionSteps: [
      {
        title: 'a) Rechter Winkel im Ursprung A',
        explanation:
          'Die Seite $\\overline{AB_s}$ liegt in der $xy$-Ebene ($z=0$) und $\\overline{AC_t}$ auf der $z$-Achse. Per Skalarprodukt:',
        math: '\\vec{AB_s} \\cdot \\vec{AC_t} = \\begin{pmatrix}4s\\\\3s\\\\0\\end{pmatrix} \\cdot \\begin{pmatrix}0\\\\0\\\\t\\end{pmatrix} = 0 \\implies \\angle(B_s A C_t) = 90^\\circ',
      },
      {
        title: 'b) Bedingung für Gleichschenkligkeit',
        explanation:
          'Da bei $A$ ein rechter Winkel liegt, ist die Hypotenuse $\\overline{B_s C_t}$ stets länger als beide Katheten. Gleichschenklig bedeutet daher $|\\overline{AB_s}| = |\\overline{AC_t}|$:',
        math: '\\sqrt{(4s)^2 + (3s)^2 + 0^2} = \\sqrt{0^2 + 0^2 + t^2} \\iff 5s = t \\quad (\\text{da } s, t > 0)',
      },
      {
        title: 'Vergleich mit der abgebildeten Geraden',
        explanation:
          'Die dargestellte Ursprungsgerade verläuft durch $(0\\mid 0)$ und $(1\\mid 5)$, besitzt also die Gleichung $t = 5s$.',
        math: '(s\\mid 5s) \\text{ liegt auf der Geraden } t = 5s.',
      },
    ],
    finalAnswer:
      'a) $\\vec{AB_s} \\cdot \\vec{AC_t} = 0$.\nb) Gleichschenkligkeit liefert $t = 5s$, was exakt der Geradengleichung in der Abbildung entspricht.',
  },
  {
    id: 'iqb-2026-agla2-2-1',
    title: 'IQB 2026: Geradenschar in Ebene & gleicher Punktabstand (AG/LA A2 2.1)',
    category: 'geometrie',
    examPart: 'teil-a',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'free-text',
    relatedTopicId: 'geo-5',
    source: 'IQB Pool 2026 · eA',
    prompt:
      'Gegeben sind für $a \\in \\mathbb{R}$ die Geraden $g_a: \\vec{x} = \\begin{pmatrix}1\\\\-1\\\\-3\\end{pmatrix} + t\\cdot \\begin{pmatrix}1\\\\a\\\\-2a\\end{pmatrix}$ ($t \\in \\mathbb{R}$) sowie die Ebene $E: 2x_2 + x_3 = c$ ($c \\in \\mathbb{R}$). Jede Gerade $g_a$ liegt in $E$.\n' +
      'a) Bestimmen Sie $c$.\n' +
      'b) Beurteilen Sie ohne Abstände zu berechnen: „Der Punkt $P(1\\mid 3\\mid -1)$ hat zu jeder Geraden $g_a$ den gleichen Abstand.“',
    hint: 'a) Setze den gemeinsamen Stützpunkt $Q(1|-1|-3)$ in $E$ ein.\nb) Prüfe, ob $\\vec{PQ}$ kollinear zum Normalenvektor $\\vec{n}_E = (0|2|1)^T$ ist. Wenn $Q$ der Lotfußpunkt von $P$ auf $E$ ist, ist $d(P; g_a) = |\\vec{PQ}|$ für alle $a$!',
    solutionSteps: [
      {
        title: 'a) Konstante c der Ebene E bestimmen',
        explanation:
          'Da jede Gerade $g_a$ in $E$ liegt, muss der gemeinsame Stützpunkt $Q(1\\mid -1\\mid -3)$ in $E$ liegen:',
        math: '2 \\cdot (-1) + (-3) = c \\iff c = -5',
      },
      {
        title: 'b) Verbindungsvektor PQ mit Normalenvektor von E vergleichen',
        explanation:
          'Alle Geraden $g_a \\subset E$ verlaufen durch den Punkt $Q(1\\mid -1\\mid -3)$. Wir bilden $\\vec{PQ}$:',
        math: '\\vec{PQ} = \\begin{pmatrix}1-1\\\\-1-3\\\\-3-(-1)\\end{pmatrix} = \\begin{pmatrix}0\\\\-4\\\\-2\\end{pmatrix} = -2 \\cdot \\begin{pmatrix}0\\\\2\\\\1\\end{pmatrix} = -2\\vec{n}_E',
      },
      {
        title: 'Geometrische Schlussfolgerung (ohne Abstandsberechnung)',
        explanation:
          'Da $\\vec{PQ}$ senkrecht auf $E$ steht, ist $Q$ der Lotfußpunkt von $P$ auf $E$ und damit zugleich der Lotfußpunkt auf jede Gerade $g_a \\subset E$ durch $Q$. Der Abstand zu jeder $g_a$ ist also stets $|\\vec{PQ}|$.',
        math: '\\text{Die Aussage ist wahr.}',
      },
    ],
    finalAnswer:
      'a) $c = -5$.\nb) Die Aussage ist wahr, da $Q(1|-1|-3)$ gemeinsamer Punkt aller $g_a$ und zugleich Lotfußpunkt von $P$ auf $E$ ist ($\\vec{PQ} = -2\\vec{n}_E$).',
  },
  {
    id: 'iqb-2026-sto-2-1',
    title: 'IQB 2026: Zwei Würfelnetze & verschiedene Summen (Stochastik 2.1)',
    category: 'stochastik',
    examPart: 'teil-a',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'free-text',
    relatedTopicId: 'sto-1',
    source: 'IQB Pool 2026 · eA',
    diagram: 'iqb-sto-2-1',
    prompt:
      'Die Abbildung zeigt die Netze zweier Würfel A (dreimal $3$, dreimal $5$) und B (zweimal $1$, viermal $4$). Pro Spielrunde wird jeder Würfel einmal geworfen.\n' +
      'a) Es werden zwei Runden gespielt. Ermitteln Sie die Wahrscheinlichkeit dafür, dass bei beiden Runden mit Würfel A eine größere Zahl erzielt wird als mit Würfel B.\n' +
      'b) Nun werden vier Runden gespielt und jeweils die Summe der beiden Zahlen berechnet. Betrachtet wird das Ereignis „Alle vier Summen sind untereinander verschieden.“ Geben Sie natürliche Zahlen für $v$ und $w$ an, sodass $v \\cdot \\left(\\frac{1}{2}\\right)^w \\cdot \\left(\\frac{1}{3}\\right)^2 \\cdot \\left(\\frac{2}{3}\\right)^2$ die Wahrscheinlichkeit dieses Ereignisses beschreibt.',
    hint: 'a) Würfel A schlägt Würfel B bei $(3;1)$ oder $(5;1)$ oder $(5;4)$ — einfacher: bei $A=5$ immer ($\\frac{1}{2}$), bei $A=3$ nur wenn $B=1$ ($\\frac{1}{2}\\cdot\\frac{1}{3}$).\nb) Es gibt genau $4$ mögliche Summen ($4, 6, 7, 9$). In 4 Runden müssen alle 4 je einmal fallen ($4!$ Reihenfolgen).',
    solutionSteps: [
      {
        title: 'a) Wahrscheinlichkeit in einer Runde für A > B',
        explanation:
          'Mit Würfel A erhält man $3$ ($P=\\frac{1}{2}$) oder $5$ ($P=\\frac{1}{2}$). Bei $A=5$ ist man immer größer als B ($1$ oder $4$); bei $A=3$ nur, falls $B=1$ ($P=\\frac{1}{3}$):',
        math: 'P(A > B) = \\frac{1}{2} \\cdot 1 + \\frac{1}{2} \\cdot \\frac{1}{3} = \\frac{2}{3}',
      },
      {
        title: 'Zwei unabhängige Runden',
        explanation: 'Beide Runden gewinnen:',
        math: 'P(\\text{beide Male } A > B) = \\left(\\frac{2}{3}\\right)^2 = \\frac{4}{9}',
      },
      {
        title: 'b) Vier verschiedene Summen in vier Runden',
        explanation:
          'Mögliche Summen sind genau die $4$ Paare $(3+1)=4$, $(5+1)=6$, $(3+4)=7$ und $(5+4)=9$. Damit alle vier Summen verschieden sind, muss jede Kombination genau einmal auftreten — dafür gibt es $4! = 24$ Reihenfolgen. In jedem der $4$ Runden fällt Würfel A mit $P=\\frac{1}{2}$ ($w=4$), und zweimal $B=1$ ($(\\frac{1}{3})^2$) sowie zweimal $B=4$ ($(\\frac{2}{3})^2$):',
        math: '4! \\cdot \\left(\\frac{1}{2}\\right)^4 \\cdot \\left(\\frac{1}{3}\\right)^2 \\cdot \\left(\\frac{2}{3}\\right)^2 \\implies v = 24, \\quad w = 4',
      },
    ],
    finalAnswer: 'a) $\\frac{4}{9}$.\nb) $v = 24$ und $w = 4$.',
  },
  {
    id: 'iqb-2026-sto-2-2',
    title: 'IQB 2026: Zahlencodes & bedingte Wahrscheinlichkeit (Stochastik 2.2)',
    category: 'stochastik',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'multiple-choice',
    relatedTopicId: 'sto-1',
    source: 'IQB Pool 2026 · eA',
    prompt:
      'Ein Zufallsgenerator erzeugt Zahlencodes, die jeweils unabhängig mit Wahrscheinlichkeit $p$ ($0 < p < 1$) eine bestimmte Ziffernfolge enthalten.\n' +
      '1. Bei $p = 0{,}1$ werden zwei Codes erzeugt: Die Wahrscheinlichkeit, dass genau einer sie enthält, ist $0{,}18$.\n' +
      '2. Nun werden erneut zwei Codes erzeugt, wobei bekannt ist, dass mindestens einer der beiden die Ziffernfolge enthält. Mit welchem Term in Abhängigkeit von $p$ berechnet man die bedingte Wahrscheinlichkeit dafür, dass die Ziffernfolge nicht in beiden Codes enthalten ist?',
    hint: 'Bedingte Wahrscheinlichkeit: $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$. Ereignis $A$: „mindestens einer enthält sie“ ($1 - (1-p)^2$). Ereignis $A \\cap B$: „mindestens einer, aber nicht beide“ = „genau einer“!',
    options: [
      { id: 'a', label: '$\\dfrac{2p(1 - p)}{1 - (1 - p)^2}$' },
      { id: 'b', label: '$\\dfrac{1 - p^2}{1 - (1 - p)^2}$' },
      { id: 'c', label: '$\\dfrac{p(1 - p)}{1 - p^2}$' },
      { id: 'd', label: '$2p(1 - p)$' },
    ],
    correctOptionId: 'a',
    solutionSteps: [
      {
        title: 'Bedingung A („mindestens einer der beiden Codes“)',
        explanation: 'Über das Gegenereignis „keiner der beiden enthält die Folge“:',
        math: 'P(A) = 1 - (1 - p)^2',
      },
      {
        title: 'Schnitt A ∩ B („mindestens einer, aber nicht beide“)',
        explanation:
          'Wenn mindestens ein Code und nicht beide die Ziffernfolge enthalten, enthält genau ein Code die Folge:',
        math: 'P(A \\cap B) = p(1 - p) + (1 - p)p = 2p(1 - p)',
      },
      {
        title: 'Bedingte Wahrscheinlichkeit bilden',
        explanation: 'Division $P(A \\cap B) / P(A)$:',
        math: 'P_A(B) = \\frac{2p(1 - p)}{1 - (1 - p)^2}',
      },
    ],
    finalAnswer:
      'Der gesuchte Term lautet $\\dfrac{2p(1 - p)}{1 - (1 - p)^2}$ (Antwort A).',
  },
  {
    id: 'iqb-2026-sto-2-3',
    title: 'IQB 2026: Urne mit Unbekannten & Erwartungswert 16 (Stochastik 2.3)',
    category: 'stochastik',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'free-text',
    relatedTopicId: 'sto-2',
    source: 'IQB Pool 2026 · eA',
    prompt:
      'In einem Behälter befinden sich fünf Kugeln mit natürlichen Zahlen: Drei Kugeln tragen die Zahl $a$, zwei Kugeln tragen die Zahl $b$. Es gilt $a + b = 17$. Es werden zwei Kugeln gleichzeitig zufällig entnommen.\n' +
      'a) Geben Sie im Sachzusammenhang ein Ereignis an, dessen Wahrscheinlichkeit mit dem Term $1 - \\frac{2}{5} \\cdot \\frac{1}{4}$ berechnet wird.\n' +
      'b) Die Zufallsgröße $X$ beschreibt die Summe der Zahlen auf den beiden entnommenen Kugeln. Der Erwartungswert von $X$ ist $16$. Bestimmen Sie $a$ und $b$.',
    hint: 'a) $\\frac{2}{5}\\cdot\\frac{1}{4}$ ist die Wahrscheinlichkeit, zweimal die Zahl $b$ zu ziehen — was ist das Gegenereignis?\nb) Mögliche Summen sind $2a$, $a+b=17$ und $2b = 2(17-a)$. Stelle die Gleichung für $E(X) = 16$ auf.',
    solutionSteps: [
      {
        title: 'a) Ereignis zum Gegenereignis-Term',
        explanation:
          '$\\frac{2}{5} \\cdot \\frac{1}{4}$ berechnet die Wahrscheinlichkeit, dass beide entnommenen Kugeln die Zahl $b$ tragen. Das Gegenereignis „$1 - \\dots$“ lautet:',
        math: '\\text{„Es wird höchstens eine Kugel mit der Zahl } b \\text{ entnommen.“ (bzw. mindestens eine mit } a\\text{)}',
      },
      {
        title: 'b) Wahrscheinlichkeitsverteilung von X aufstellen',
        explanation:
          'Beim Ziehen ohne Zurücklegen gibt es für die Summe $X$ drei mögliche Werte mit $b = 17 - a$:',
        math: 'P(X=2a)=\\frac{3}{5}\\cdot\\frac{2}{4}, \\quad P(X=17)=2\\cdot\\frac{3}{5}\\cdot\\frac{2}{4}, \\quad P(X=2(17-a))=\\frac{2}{5}\\cdot\\frac{1}{4}',
      },
      {
        title: 'Erwartungswert E(X) = 16 nach a auflösen',
        explanation: 'Einsetzen in $E(X) = 16$ und Multiplikation mit $20$:',
        math: '6\\cdot 2a + 12\\cdot 17 + 2\\cdot 2(17-a) = 320 \\iff 8a + 16\\cdot 17 = 320 \\iff 8a = 48 \\implies a = 6,\\; b = 11',
      },
    ],
    finalAnswer:
      'a) Es wird höchstens eine Kugel mit der Zahl $b$ entnommen.\nb) $a = 6$ und $b = 11$.',
  },
  {
    id: 'ana-5-q3',
    title: 'Partielle Integration & Stammfunktion von x·e^x',
    category: 'analysis',
    examPart: 'teil-a',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'multiple-choice',
    relatedTopicId: 'ana-5',
    prompt:
      'Berechnen Sie mithilfe der partiellen Integration den exakten Wert des bestimmten Integrals $\\int_0^1 x \\cdot e^x\\,dx$.',
    hint: 'Wähle $u(x) = x$ ($u\' = 1$) und $v\'(x) = e^x$ ($v = e^x$), dann $\\int u\\cdot v\'\\,dx = [u\\cdot v] - \\int u\'\\cdot v\\,dx$.',
    options: [
      { id: 'a', label: '$1$' },
      { id: 'b', label: '$e - 1$' },
      { id: 'c', label: '$e$' },
      { id: 'd', label: '$2e - 1$' },
    ],
    correctOptionId: 'a',
    solutionSteps: [
      {
        title: 'Partielle Integration ansetzen',
        explanation: 'Mit $u(x) = x$ ($u\'(x) = 1$) und $v\'(x) = e^x$ ($v(x) = e^x$) ergibt sich:',
        math: '\\int_0^1 x\\cdot e^x\\,dx = \\Big[x\\cdot e^x\\Big]_0^1 - \\int_0^1 1\\cdot e^x\\,dx',
      },
      {
        title: 'Grenzen einsetzen und auswerten',
        explanation: 'Das verbleibende Integral über $e^x$ ist direkt $e^1 - e^0 = e - 1$:',
        math: '(1\\cdot e - 0) - (e - 1) = e - e + 1 = 1',
      },
    ],
    finalAnswer: 'Der Wert des Integrals ist $1$ (Antwort A).',
  },
  {
    id: 'geo-4-q3',
    title: 'Schattenwurf eines Mastes (Parallelprojektion)',
    category: 'geometrie',
    examPart: 'teil-a',
    difficulty: 2,
    difficultyLabel: 'Mittel',
    type: 'free-text',
    relatedTopicId: 'geo-4',
    prompt:
      'Ein Fahnenmast hat seine Spitze bei $S(2\\mid 3\\mid 6)$. Paralleles Sonnenlicht fällt in Richtung $\\vec{v} = \\begin{pmatrix}1\\\\-1\\\\-2\\end{pmatrix}$ ein. Bestimmen Sie den Schattenpunkt $S\'$ der Mastspitze auf dem horizontalen Boden ($x_1x_2$-Ebene, $x_3 = 0$).',
    hint: 'Stelle den Lichtstrahl $s: \\vec{x} = \\vec{OS} + t\\vec{v}$ auf und setze die $x_3$-Koordinate gleich $0$.',
    solutionSteps: [
      {
        title: 'Lichtstrahl durch S aufstellen',
        explanation: 'Gerade durch $S(2\\mid 3\\mid 6)$ mit Richtungsvektor $\\vec{v}$:',
        math: 's:\\; \\vec{x} = \\begin{pmatrix}2\\\\3\\\\6\\end{pmatrix} + t\\begin{pmatrix}1\\\\-1\\\\-2\\end{pmatrix}',
      },
      {
        title: 'Schnitt mit der Bodenebene x_3 = 0',
        explanation: 'Die dritte Koordinate muss $0$ sein:',
        math: '6 - 2t = 0 \\iff t = 3',
      },
      {
        title: 'Schattenpunkt S\' berechnen',
        explanation: 'Einsetzen von $t = 3$ in die Geradengleichung:',
        math: '\\vec{OS\'} = \\begin{pmatrix}2\\\\3\\\\6\\end{pmatrix} + 3\\begin{pmatrix}1\\\\-1\\\\-2\\end{pmatrix} = \\begin{pmatrix}5\\\\0\\\\0\\end{pmatrix}',
      },
    ],
    finalAnswer: 'Der Schattenpunkt der Mastspitze liegt bei $S\'(5\\mid 0\\mid 0)$.',
  },
  {
    id: 'sto-4-q3',
    title: 'Konfidenzintervall (95 %) bestimmen & interpretieren',
    category: 'stochastik',
    examPart: 'teil-b',
    difficulty: 3,
    difficultyLabel: 'Schwer',
    type: 'free-text',
    relatedTopicId: 'sto-4',
    prompt:
      'In einer Umfrage unter $n = 400$ zufällig ausgewählten Wahlberechtigten befürworten $k = 240$ Personen ein Projekt.\n' +
      'a) Bestimmen Sie näherungsweise das $95\\,\\%$-Konfidenzintervall ($z = 1{,}96$) für den wahren Anteil $p$ in der Bevölkerung.\n' +
      'b) Erläutern Sie, wie sich die Intervallbreite verändert, wenn statt $400$ nun $1600$ Personen befragt werden.',
    hint: 'a) Berechne $\\hat{p} = \\frac{240}{400} = 0{,}6$ und $\\hat{p} \\pm 1{,}96\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$.\nb) Im Nenner steht $\\sqrt{n}$: Vervierfachung von $n$ bedeutet Faktor $\\frac{1}{\\sqrt{4}} = \\frac{1}{2}$!',
    solutionSteps: [
      {
        title: 'a) Relative Häufigkeit und Standardfehler berechnen',
        explanation: 'Aus $n = 400$ und $k = 240$ folgt $\\hat{p} = 0{,}6$:',
        math: '\\sigma_{\\hat{p}} \\approx \\sqrt{\\frac{0{,}6\\cdot 0{,}4}{400}} = \\sqrt{\\frac{0{,}24}{400}} = \\frac{\\sqrt{0{,}24}}{20} \\approx 0{,}0245',
      },
      {
        title: '95 %-Konfidenzintervall aufstellen',
        explanation: 'Multiplikation mit $z = 1{,}96$ ($1{,}96 \\cdot 0{,}0245 \\approx 0{,}048$):',
        math: '[0{,}6 - 0{,}048;\\; 0{,}6 + 0{,}048] = [0{,}552;\\; 0{,}648]',
      },
      {
        title: 'b) Auswirkung einer Vervierfachung von n auf die Breite',
        explanation:
          'Da $n$ unter der Wurzel im Nenner steht, halbiert sich der Radius ($\\frac{1}{\\sqrt{4}} = \\frac{1}{2}$) bei gleichbleibendem $\\hat{p}$:',
        math: '\\text{Bei } n = 1600 \\text{ halbiert sich die Intervallbreite auf ca. } 4{,}8\\text{ Prozentpunkte.}',
      },
    ],
    finalAnswer:
      'a) Das $95\\,\\%$-Konfidenzintervall beträgt näherungsweise $[0{,}552;\\; 0{,}648]$ (ca. $55{,}2\\,\\%$ bis $64{,}8\\,\\%$). b) Vervierfachung des Stichprobenumfangs halbiert die Intervallbreite.',
  },
];


