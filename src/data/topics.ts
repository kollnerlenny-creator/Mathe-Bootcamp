import { Topic } from '../types';

export const TOPICS: Topic[] = [
  // =========================================================================
  // BEREICH 1: ANALYSIS (Aufsteigend Level 1 -> Level 3)
  // =========================================================================
  {
    id: 'ana-1',
    code: 'ANA-01',
    title: 'Funktionsuntersuchung & Kurvendiskussion',
    category: 'analysis',
    level: 1,
    levelLabel: 'Grundlagen',
    examRelevance: 'Teil A & B relevant',
    summary:
      'Vollständige Funktionsuntersuchung: Grenzwerte, Stetigkeit, Differenzierbarkeit, Differenzen-/Differentialquotient, Tangente & Normale, Symmetrie, Asymptoten, Extrema & Wendepunkte.',
    sections: [
      {
        heading: 'Grenzwerte, Stetigkeit & Differenzierbarkeit',
        body:
          'Im Leistungskurs Sachsen werden Grenzwerte für $x \\to \\pm\\infty$ und an Definitionslücken $x_0$ systematisch untersucht. Eine Funktion $f$ heißt an $x_0$ stetig, wenn links- und rechtsseitiger Grenzwert mit dem Funktionswert $f(x_0)$ übereinstimmen; sie ist differenzierbar, wenn sie stetig ist und an $x_0$ kein Knick vorliegt (gleiche Steigung von links und rechts).',
        bullets: [
          'Nullstellen-Werkzeugkasten: Ausklammern ($x$ vor die Klammer), $pq$-Formel ($x_{1,2} = -\\frac{p}{2} \\pm \\sqrt{(\\frac{p}{2})^2 - q}$), Substitution (z. B. $x^4 + px^2 + q = 0 \\Rightarrow z = x^2$) sowie Polynomdivision / Horner-Schema ab Grad 3.',
          'Mittlere Änderungsrate (Sekantensteigung) in $[a; b]$: $m_s = \\frac{f(b)-f(a)}{b-a}$.',
          'Lokale Änderungsrate (Tangentensteigung) an $x_0$: $f\'(x_0) = \\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0)}{h}$.',
          'Polstelle vs. hebbare Lücke bei $f(x)=\\frac{u(x)}{v(x)}$: $v(x_0)=0$ und $u(x_0)\\neq 0 \\Rightarrow$ Polstelle (senkrechte Asymptote $x=x_0$); $u(x_0)=0$ & $v(x_0)=0 \\Rightarrow$ Lücke möglich (Kürzen/Grenzwert prüfen).',
          'Waagerechte/schiefe Asymptote: Polynomdivision bzw. Termumformung für $x \\to \\pm\\infty$.',
        ],
      },
      {
        heading: 'Symmetrie, Schnittwinkel, Monotonie, Extrema & Ränder',
        body:
          'Neben Nullstellen ($f(x)=0$) und $y$-Achsenabschnitt $S_y(0\\mid f(0))$ unterscheidet man streng zwischen notwendiger und hinreichender Bedingung. Bei abgeschlossenen Intervallen $[a; b]$ müssen für globale Extrema stets auch die Randwerte $f(a)$ und $f(b)$ verglichen werden! Der Steigungswinkel an $x_0$ ergibt sich über $\\tan(\\alpha) = f\'(x_0)$.',
        bullets: [
          'Achsensymmetrie zur $y$-Achse: $f(-x) = f(x)$; Punktsymmetrie zum Ursprung: $f(-x) = -f(x)$ (Widerlegung oft direkt über asymmetrische Wertemenge, z. B. $y \\in [-3; 2[ \\implies$ nicht punktsymmetrisch!).',
          'Allgemeine Symmetrie: zur Achse $x=a$ gilt $f(a-x)=f(a+x)$; zum Punkt $P(a\\mid b)$ gilt $f(a-x)+f(a+x)=2b$.',
          'Schnittwinkel: Mit der $x$-Achse $\\tan\\alpha = |f\'(x_0)|$ (mit der $y$-Achse $90^\\circ - \\alpha$); zwischen zwei Graphen am Schnittpunkt $x_S$: $\\tan\\gamma = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$ mit $m_1 = f\'(x_S), m_2 = g\'(x_S)$ (für $m_1\\cdot m_2 = -1$ gilt $\\gamma = 90^\\circ$).',
          'Transformationen $h(x) = a\\cdot f(b(x-c)) + d$ & Wertemenge: Verschiebung um $c$ in $x$-Richtung lässt $W_f$ unverändert! Spiegelung an der $x$-Achse/Streckung ($a$) und $y$-Verschiebung ($d$) transformieren die Intervallgrenzen direkt (negatives $a$ kehrt Grenzen um).',
          'Monotonie: $f\'(x) > 0$ auf $I \\Rightarrow$ streng monoton steigend; $f\'(x) < 0 \\Rightarrow$ streng monoton fallend.',
          'Vorzeichenwechselkriterium (VZW): Falls $f\'\'(x_E)=0$ oder $f\'\'\'(x_W)=0$, entscheidet der VZW von $f\'$ bzw. $f\'\'$ über Extremum, Sattelpunkt oder Wendepunkt.',
        ],
      },
    ],
    formulas: [
      {
        label: 'pq-Formel & Nullstellenstrategien',
        latex: 'x^2 + px + q = 0 \\implies x_{1,2} = -\\frac{p}{2} \\pm \\sqrt{\\left(\\frac{p}{2}\\right)^2 - q}, \\qquad x^4+px^2+q=0 \\; (z = x^2)',
      },
      {
        label: 'Differenzen- & Differentialquotient',
        latex: 'm_s = \\frac{f(b)-f(a)}{b-a}, \\qquad f\'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0)}{h}',
      },
      {
        label: 'Tangenten- & Normalengleichung an P(x_0 | f(x_0))',
        latex: 't(x) = f\'(x_0)(x - x_0) + f(x_0), \\qquad n(x) = -\\frac{1}{f\'(x_0)}(x - x_0) + f(x_0) \\; (f\'(x_0)\\neq 0)',
      },
      {
        label: 'Schnittwinkel mit Achsen & zwischen zwei Graphen',
        latex: '\\tan\\alpha = |f\'(x_0)|, \\qquad \\tan\\gamma = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right| \\quad (m_1 m_2 \\neq -1)',
      },
      {
        label: 'Stetigkeit an der Stelle x_0',
        latex: '\\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = f(x_0)',
      },
      {
        label: 'Achsen-, Punkt- & allgemeine Symmetrie',
        latex: 'f(-x) = f(x), \\quad f(-x) = -f(x), \\quad f(a+x)+f(a-x)=2b',
      },
      {
        label: 'Transformation & Wertemenge h(x) = a·f(x - c) + d',
        latex: 'W_f = [u; v[ \\implies W_h = \\begin{cases} [au+d;\\, av+d[ & (a > 0) \\\\ ]av+d;\\, au+d] & (a < 0) \\end{cases}',
      },
      {
        label: 'Notwendige & hinreichende Bedingungen (Extrema & Wendepunkte)',
        latex: '\\text{Extremum: } f\'(x_E)=0 \\land f\'\'(x_E)\\neq 0 \\qquad \\text{Wendepunkt: } f\'\'(x_W)=0 \\land f\'\'\'(x_W)\\neq 0',
        note: 'Krümmung: $f\'\'(x) > 0 \\Rightarrow$ linksgekrümmt (konvex); $f\'\'(x) < 0 \\Rightarrow$ rechtsgekrümmt (konkav).',
      },
    ],
    example: {
      title: 'Kurvendiskussion & Tangentengleichung einer kubischen Funktion (Teil A)',
      task: 'Untersuchen Sie $f(x) = \\frac{1}{3}x^3 - x$ auf Symmetrie, Nullstellen, lokale Extrempunkte, Wendepunkte und stellen Sie die Tangentengleichung im Wendepunkt auf.',
      steps: [
        {
          title: 'Symmetrie prüfen',
          explanation: 'Alle Exponenten von $x$ sind ungerade ($3$ und $1$). Wir prüfen $f(-x)$:',
          math: 'f(-x) = \\frac{1}{3}(-x)^3 - (-x) = -\\frac{1}{3}x^3 + x = -f(x)',
        },
        {
          title: 'Nullstellen bestimmen',
          explanation: 'Wir setzen $f(x) = 0$ und klammern $x$ aus:',
          math: 'x\\left(\\frac{1}{3}x^2 - 1\\right) = 0 \\implies x_1 = 0, \\quad x_{2,3} = \\pm\\sqrt{3}',
        },
        {
          title: 'Ableitungen bilden & Extrempunkte berechnen',
          explanation: 'Mit $f\'(x) = x^2 - 1$, $f\'\'(x) = 2x$ und $f\'\'\'(x) = 2$ folgt aus $f\'(x)=0$:',
          math: 'f\'\'(-1) = -2 < 0 \\Rightarrow \\text{HP}\\left(-1 \\mid \\frac{2}{3}\\right), \\quad f\'\'(1) = 2 > 0 \\Rightarrow \\text{TP}\\left(1 \\mid -\\frac{2}{3}\\right)',
        },
        {
          title: 'Wendepunkt & Wendetangente ermitteln',
          explanation: 'Aus $f\'\'(x) = 2x = 0$ folgt $x_W = 0$ mit $f\'\'\'(0) = 2 \\neq 0$, also $W(0 \\mid 0)$. Steigung $f\'(0) = -1$:',
          math: 't(x) = f\'(0)(x - 0) + f(0) = -1 \\cdot x + 0 = -x',
        },
      ],
      result:
        'Punktsymmetrisch zu $(0\\mid 0)$; Nullstellen $0, \\pm\\sqrt{3}$; $\\text{HP}(-1\\mid\\frac{2}{3})$, $\\text{TP}(1\\mid -\\frac{2}{3})$, $W(0\\mid 0)$; Wendetangente $t(x) = -x$.',
    },
    video: {
      title: 'Kurvendiskussion komplett erklärt – Schritt für Schritt',
      channel: 'Mathe by Daniel Jung',
      duration: '12:40',
      searchQuery: 'Kurvendiskussion komplett Schritt für Schritt Daniel Jung',
      url: 'https://www.youtube.com/results?search_query=Kurvendiskussion+komplett+Schritt+f%C3%BCr+Schritt+Daniel+Jung',
    },
  },
  {
    id: 'ana-2',
    code: 'ANA-02',
    title: 'Ableitungsregeln, Steckbrief- & Extremwertaufgaben',
    category: 'analysis',
    level: 1,
    levelLabel: 'Grundlagen',
    examRelevance: 'Teil A & B relevant',
    summary:
      'Alle Grundableitungen, Produkt-, Quotienten- & Kettenregel, Rekonstruktion ganzrationaler Funktionen (Steckbriefaufgaben) sowie Optimierungsprobleme mit Nebenbedingungen.',
    sections: [
      {
        heading: 'Elementare Ableitungen & alle 5 Ableitungsregeln',
        body:
          'Im sächsischen Leistungskurs müssen die Grundableitungen von Potenz-, Wurzel-, Exponential-, Logarithmus- und trigonometrischen Funktionen sowie Faktor-, Summen-, Produkt-, Quotienten- und Kettenregel sicher beherrscht werden.',
        bullets: [
          'Potenzregel: $(x^q)\' = q\\cdot x^{q-1}$ für $q \\in \\mathbb{Q}$ (inkl. $\\sqrt{x} = x^{1/2}$ und $\\frac{1}{x} = x^{-1}$).',
          'Faktor- & Summenregel: $(c \\cdot f(x))\' = c \\cdot f\'(x)$ und $(f(x) \\pm g(x))\' = f\'(x) \\pm g\'(x)$.',
          'Trigonometrie: $(\\sin x)\' = \\cos x$, $(\\cos x)\' = -\\sin x$, $(\\tan x)\' = \\frac{1}{\\cos^2 x} = 1 + \\tan^2 x$.',
          'Allgemeine Exponential- & Logarithmusfunktion: $(a^x)\' = a^x \\ln(a)$ und $(\\log_a x)\' = \\frac{1}{x \\ln(a)}$.',
        ],
      },
      {
        heading: 'Steckbrief- & Extremwertaufgaben (Sachsen LK Standard)',
        body:
          'Bei der Rekonstruktion einer ganzrationalen Funktion vom Grad $n$ benötigt man $n+1$ unabhängige Gleichungen für die Koeffizienten. Bei Extremwertaufgaben formuliert man zunächst die Zielfunktion mit zwei Variablen und eliminiert eine Variable durch die Nebenbedingung.',
        bullets: [
          'Steckbrief-Übersetzung: „Punkt $(x_0\\mid y_0)$“ $\\to f(x_0)=y_0$; „Extremum bei $x_0$“ $\\to f\'(x_0)=0$; „Wendepunkt bei $x_0$“ $\\to f\'\'(x_0)=0$; „Berührt $x$-Achse“ $\\to f(x_0)=0 \\land f\'(x_0)=0$.',
          'Extremwert-Rezept: 1. Hauptbedingung (Zielfunktion) aufstellen $\\to$ 2. Nebenbedingung umstellen & einsetzen $\\to$ 3. Definitionsbereich der Zielfunktion festlegen $\\to$ 4. Ableiten, Nullsetzen & Randwerte prüfen!',
        ],
      },
    ],
    formulas: [
      {
        label: 'Wichtige Grundableitungen (komplett)',
        latex: '(x^q)\' = qx^{q-1}, \\quad (\\sqrt{x})\' = \\frac{1}{2\\sqrt{x}}, \\quad \\left(\\frac{1}{x}\\right)\' = -\\frac{1}{x^2}',
      },
      {
        label: 'Exponential-, Logarithmus- & Winkelfunktionen',
        latex: '(e^x)\'=e^x, \\quad (a^x)\'=a^x\\ln(a), \\quad (\\ln x)\'=\\frac{1}{x}, \\quad (\\sin x)\'=\\cos x, \\quad (\\cos x)\'=-\\sin x',
      },
      {
        label: 'Produkt- & Kettenregel',
        latex: '(u \\cdot v)\' = u\' \\cdot v + u \\cdot v\', \\qquad (u(v(x)))\' = u\'(v(x)) \\cdot v\'(x)',
      },
      {
        label: 'Quotientenregel & spezielle Kehrwertregel',
        latex: '\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}, \\qquad \\left(\\frac{1}{v}\\right)\' = -\\frac{v\'}{v^2}',
      },
    ],
    example: {
      title: 'Produkt-, Kettenregel & Extremwertansatz (Lehrplan-Typ)',
      task: 'Leiten Sie $f(x) = 3x^2 \\cdot e^{2x-1}$ sowie $g(x) = \\ln(3x - 5)$ ($x > \\frac{5}{3}$) ab und bestimmen Sie bei $f$ die Stellen mit waagerechter Tangente.',
      steps: [
        {
          title: 'f(x) mit Produkt- und Kettenregel ableiten',
          explanation: 'Mit $u(x) = 3x^2$ ($u\' = 6x$) und $v(x) = e^{2x-1}$ ($v\' = 2e^{2x-1}$):',
          math: 'f\'(x) = 6x \\cdot e^{2x-1} + 3x^2 \\cdot 2e^{2x-1} = 6x(1 + x)e^{2x-1}',
        },
        {
          title: 'Stellen waagerechter Tangente von f',
          explanation: 'Da $e^{2x-1} > 0$, liefert $f\'(x) = 0$ genau:',
          math: '6x(1 + x) = 0 \\implies x_1 = 0, \\quad x_2 = -1',
        },
        {
          title: 'g(x) mit der Kettenregel für ln ableiten',
          explanation: 'Äußere Ableitung $\\frac{1}{\\text{Innere}}$ mal innere Ableitung $3$:',
          math: 'g\'(x) = \\frac{1}{3x - 5} \\cdot 3 = \\frac{3}{3x - 5}',
        },
      ],
      result: '$f\'(x) = 6x(1 + x)e^{2x-1}$ mit $f\'(x)=0$ bei $x=0$ und $x=-1$; $g\'(x) = \\frac{3}{3x-5}$.',
    },
    video: {
      title: 'Produktregel, Kettenregel & Quotientenregel sicher anwenden',
      channel: 'MathemaTrick',
      duration: '14:15',
      searchQuery: 'Produktregel Kettenregel Quotientenregel MathemaTrick',
      url: 'https://www.youtube.com/results?search_query=Produktregel+Kettenregel+Quotientenregel+MathemaTrick',
    },
  },
  {
    id: 'ana-3',
    code: 'ANA-03',
    title: 'Exponential-, Logarithmus-, Sinusfunktionen & Wachstum',
    category: 'analysis',
    level: 2,
    levelLabel: 'Standard',
    examRelevance: 'Sehr hoch (Teil A & B)',
    summary:
      'Alle Logarithmengesetze, Basiswechsel, Lösen von Exponentialgleichungen, allgemeine Sinus-/Kosinusfunktionen (Amplitude, Periode, Phase) sowie unbeschränktes, beschränktes und logistisches Wachstum.',
    sections: [
      {
        heading: 'Rechenregeln für e-Funktion & Logarithmus',
        body:
          'Die natürliche Exponentialfunktion $f(x) = e^x$ besitzt die Ableitung $f\'(x)=f(x)$ und ist streng positiv ($e^x > 0$). Ihre Umkehrfunktion ist $\\ln(x)$ ($D = \\mathbb{R}^+$). Jede allgemeine Exponentialfunktion $a^x$ ($a>0$) lässt sich über $a^x = e^{x\\ln a}$ zur Basis $e$ umschreiben.',
        bullets: [
          'Asymptotisches Dominanzprinzip: Für jedes $n \\in \\mathbb{N}$ gilt $\\lim_{x\\to\\infty} x^n \\cdot e^{-x} = 0$ sowie $\\lim_{x\\to\\infty} \\frac{\\ln x}{x^n} = 0$.',
          'Potenzgesetze für $e$: $e^a \\cdot e^b = e^{a+b}$, $\\frac{e^a}{e^b} = e^{a-b}$, $(e^a)^b = e^{a\\cdot b}$, $e^{-a} = \\frac{1}{e^a}$.',
          'Logarithmengesetze: $\\ln(u\\cdot v) = \\ln u + \\ln v$, $\\ln\\left(\\frac{u}{v}\\right) = \\ln u - \\ln v$, $\\ln(u^r) = r\\ln u$.',
        ],
      },
      {
        heading: 'Wachstumsmodelle & Trigonometrische Funktionen (sin / cos)',
        body:
          'In Teil-B-Sachaufgaben beschreibt $N(t) = N_0 e^{kt}$ unbeschränktes Wachstum ($k>0$) oder Zerfall ($k<0$). Periodische Vorgänge modelliert man über die allgemeine Sinusfunktion $f(x) = a\\sin(b(x - c)) + d$ im Bogenmaß.',
        bullets: [
          'Exponentielles & beschränktes Wachstum: $N(t) = N_0 e^{kt}$ bzw. $N(t) = S - (S - N_0) e^{-kt}$ (Sättigung $S$).',
          'Logistisches Wachstum: $N(t) = \\frac{S}{1 + c \\cdot e^{-k S t}}$ mit $c = \\frac{S - N_0}{N_0}$ und Wendepunkt (maximale Rate) bei $N = \\frac{S}{2}$.',
          'Sinusfunktion $f(x) = a\\sin(b(x-c)) + d$: Amplitude $|a|$, Periodenlänge $T = \\frac{2\\pi}{|b|}$, Phasenverschiebung $c$ nach rechts, Mittellinie $d$.',
          'Trigonometrische Ableitungen (Kettenregel): $(a\\sin(b(x-c)))^{\'} = ab\\cos(b(x-c))$ und $(a\\cos(b(x-c)))^{\'} = -ab\\sin(b(x-c))$.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Logarithmengesetze & Basiswechsel',
        latex: '\\ln(u\\cdot v)=\\ln u + \\ln v, \\quad \\ln\\left(\\frac{u}{v}\\right)=\\ln u - \\ln v, \\quad \\ln(u^r)=r\\ln u, \\quad a^x = e^{x\\ln a}',
      },
      {
        label: 'Umkehrung & Gleichungslösen',
        latex: 'e^{\\ln a} = a \\; (a>0), \\quad \\ln(e^x)=x, \\quad a\\cdot e^{bx} = c \\implies x = \\frac{1}{b}\\ln\\left(\\frac{c}{a}\\right)',
      },
      {
        label: 'Allgemeine Sinus- & Kosinusfunktion (Bogenmaß)',
        latex: 'f(x) = a\\sin(b(x-c)) + d, \\quad \\text{Amplitude } |a|, \\quad T = \\frac{2\\pi}{|b|}, \\quad f\'(x) = ab\\cos(b(x-c))',
      },
      {
        label: 'Exponentielles Wachstum, Halbwerts- & Verdopplungszeit',
        latex: 'N(t) = N_0 \\cdot e^{kt}, \\qquad T_D = \\frac{\\ln 2}{k} \\; (k>0), \\qquad T_H = \\frac{\\ln(0{,}5)}{k} = -\\frac{\\ln 2}{k} \\; (k<0)',
      },
      {
        label: 'Beschränktes & logistisches Wachstum (LK)',
        latex: 'N_{\\text{beschr}}(t) = S - (S - N_0)e^{-kt}, \\qquad N_{\\text{log}}(t) = \\frac{S}{1 + \\left(\\frac{S}{N_0} - 1\\right)e^{-kSt}}',
      },
    ],
    example: {
      title: 'Kurvendiskussion einer e-Verknüpfung & Verdopplungszeit',
      task: 'Gegeben ist $f(x) = (x - 2) \\cdot e^{-0{,}5x}$. Bestimmen Sie die Nullstelle, den Hochpunkt sowie das Verhalten für $x \\to \\pm\\infty$.',
      steps: [
        {
          title: 'Nullstelle & Globalverhalten',
          explanation: 'Da $e^{-0{,}5x} > 0$, liefert der Satz vom Nullprodukt $x_0 = 2$. Asymptotik:',
          math: '\\lim_{x\\to\\infty} (x-2)e^{-0{,}5x} = 0 \\; (\\text{waag. Asymptote } y=0), \\qquad \\lim_{x\\to -\\infty} (x-2)e^{-0{,}5x} = -\\infty',
        },
        {
          title: 'Erste und zweite Ableitung bilden',
          explanation: 'Mit Produkt- und Kettenregel ($u = x-2$, $v = e^{-0{,}5x}$):',
          math: 'f\'(x) = (2 - 0{,}5x)e^{-0{,}5x}, \\qquad f\'\'(x) = (0{,}25x - 1{,}5)e^{-0{,}5x}',
        },
        {
          title: 'Hochpunkt ermitteln',
          explanation: 'Aus $2 - 0{,}5x = 0$ folgt $x_E = 4$. Prüfung mit $f\'\'(4)$:',
          math: 'f\'\'(4) = -0{,}5e^{-2} < 0 \\implies \\text{HP}(4 \\mid 2e^{-2})',
        },
      ],
      result: 'Nullstelle $x_0 = 2$; $\\text{HP}(4 \\mid 2e^{-2}) \\approx (4 \\mid 0{,}271)$; Asymptote $y=0$ für $x\\to\\infty$.',
    },
    video: {
      title: 'e-Funktion & Logarithmus im Abitur – Kurvendiskussion & Gleichungen',
      channel: 'simpleclub',
      duration: '11:05',
      searchQuery: 'e Funktion Kurvendiskussion Ableiten Gleichungen lösen simpleclub',
      url: 'https://www.youtube.com/results?search_query=e+Funktion+Kurvendiskussion+Ableiten+Gleichungen+l%C3%B6sen+simpleclub',
    },
  },
  {
    id: 'ana-4',
    code: 'ANA-04',
    title: 'Integralrechnung, Stammfunktionen & Flächeninhalte',
    category: 'analysis',
    level: 2,
    levelLabel: 'Standard',
    examRelevance: 'Sehr hoch (Teil A & B)',
    summary:
      'Alle Grundintegrale, lineare Substitution, Integralfunktion, Hauptsatz der Differenzial- und Integralrechnung, Mittelwert einer Funktion sowie Flächenberechnungen.',
    sections: [
      {
        heading: 'Stammfunktionen, Grundintegrale & lineare Substitution',
        body:
          'Eine differenzierbare Funktion $F$ heißt Stammfunktion zu $f$, wenn $F\'(x) = f(x)$ auf dem gesamten Intervall gilt. Alle Stammfunktionen zu $f$ unterscheiden sich nur durch eine additive Konstante $C \\in \\mathbb{R}$.',
        bullets: [
          'Potenzregel rückwärts: $\\int x^n\\,dx = \\frac{1}{n+1}x^{n+1} + C$ ($n \\neq -1$).',
          'Logarithmische Integration: $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$ sowie $\\int \\frac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$.',
          'Lineare Substitution: $\\int f(mx + c)\\,dx = \\frac{1}{m} F(mx + c) + C$ (z. B. $\\int e^{2x+1}\\,dx = \\frac{1}{2}e^{2x+1} + C$).',
          'Integralfunktion: $J_a(x) = \\int_a^x f(t)\\,dt$ erfüllt $J_a(a) = 0$ und $J_a\'(x) = f(x)$ (HDI). Weitere Nullstellen ergeben sich über Monotonie von $J_a$ (Vorzeichen von $f$) und Flächenausgleich: Für $x < a$ kehrt sich die Orientierung um ($\\int_a^x f(t)\\,dt = -\\int_x^a f(t)\\,dt$).',
        ],
      },
      {
        heading: 'Bestimmtes Integral, Mittelwert & Flächeninhalt',
        body:
          'Das bestimmte Integral liefert die orientierte Flächenbilanz (bei Änderungsraten den rekonstruierten Bestand: $B(t) = B(t_0) + \\int_{t_0}^t B\'(\\tau)\\,d\\tau$). Für geometrische Flächeninhalte muss zwingend an Null- bzw. Schnittstellen aufgeteilt werden!',
        bullets: [
          'Linearität & Intervalladditivität: $\\int_a^b (cf+dg)\\,dx = c\\int_a^b f\\,dx + d\\int_a^b g\\,dx$ und $\\int_a^c f\\,dx + \\int_c^b f\\,dx = \\int_a^b f\\,dx$.',
          'Grenzen tauschen: $\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx$, $\\int_a^a f(x)\\,dx = 0$.',
          'Mittelwert einer Funktion auf $[a; b]$: $\\bar{y} = \\frac{1}{b - a} \\int_a^b f(x)\\,dx$.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Alle Grundintegrale (hilfsmittelfrei)',
        latex: '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}, \\; \\int \\frac{1}{x}\\,dx = \\ln|x|, \\; \\int e^x\\,dx = e^x, \\; \\int \\sin x\\,dx = -\\cos x, \\; \\int \\cos x\\,dx = \\sin x',
      },
      {
        label: 'Lineare Substitution & Logarithmische Regel',
        latex: '\\int f(mx + c)\\,dx = \\frac{1}{m} F(mx + c) + C, \\qquad \\int \\frac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C',
      },
      {
        label: 'Hauptsatz (HDI) & Integralfunktion',
        latex: '\\int_a^b f(x)\\,dx = \\Big[ F(x) \\Big]_a^b = F(b) - F(a), \\qquad I_a(x) = \\int_a^x f(t)\\,dt \\implies I_a\'(x) = f(x)',
      },
      {
        label: 'Fläche zwischen Graphen & Funktionsmittelwert',
        latex: 'A = \\int_a^b |f(x) - g(x)|\\,dx, \\qquad \\bar{y} = \\frac{1}{b - a} \\int_a^b f(x)\\,dx',
      },
    ],
    example: {
      title: 'Fläche zwischen Parabel und Gerade (Teil A)',
      task: 'Berechnen Sie den Inhalt der Fläche, die von $f(x) = -x^2 + 4x$ und $g(x) = x$ vollständig eingeschlossen wird.',
      steps: [
        {
          title: 'Schnittstellen bestimmen',
          explanation: 'Wir setzen $f(x) = g(x)$ gleich:',
          math: '-x^2 + 4x = x \\iff -x^2 + 3x = 0 \\iff x(-x + 3) = 0 \\implies x_1 = 0, \\; x_2 = 3',
        },
        {
          title: 'Differenzfunktion & Stammfunktion bilden',
          explanation: 'Für $x \\in [0; 3]$ liegt $f$ oberhalb von $g$. Mit $h(x) = f(x) - g(x) = -x^2 + 3x$:',
          math: 'H(x) = -\\frac{1}{3}x^3 + \\frac{3}{2}x^2',
        },
        {
          title: 'Bestimmtes Integral auswerten',
          explanation: 'Einsetzen der Grenzen $3$ und $0$ in $H(x)$:',
          math: 'A = \\left[-\\frac{1}{3}x^3 + \\frac{3}{2}x^2\\right]_0^3 = \\left(-9 + \\frac{27}{2}\\right) - 0 = \\frac{9}{2} = 4{,}5',
        },
      ],
      result: 'Der eingeschlossene Flächeninhalt beträgt $A = 4{,}5\\text{ FE}$.',
    },
    video: {
      title: 'Integralrechnung & Flächen zwischen zwei Graphen berechnen',
      channel: 'Mathe by Daniel Jung',
      duration: '10:50',
      searchQuery: 'Integralrechnung Fläche zwischen zwei Graphen Daniel Jung',
      url: 'https://www.youtube.com/results?search_query=Integralrechnung+Fl%C3%A4che+zwischen+zwei+Graphen+Daniel+Jung',
    },
  },
  {
    id: 'ana-5',
    code: 'ANA-05',
    title: 'Partielle Integration, Uneigentliche Integrale & Rotationskörper',
    category: 'analysis',
    level: 3,
    levelLabel: 'Transfer',
    examRelevance: 'LK-Schwerpunkt (Teil A & B)',
    summary:
      'Partielle Integration (Produktintegration), Integration durch nicht-lineare Substitution, Grenzwerte unbegrenzter Flächen (Typ 1 & 2) sowie Rotationsvolumen um die $x$-Achse inkl. Herleitung von Kegel & Kugel.',
    sections: [
      {
        heading: 'Partielle Integration, Substitution & Uneigentliche Integrale',
        body:
          'Im Leistungskurs integriert man Produkte wie $x \\cdot e^x$ über die Produktintegration (Partielle Integration) sowie Verkettungen mit äußerer Ableitung durch Substitution. Bei unbegrenzten Intervallen oder Polstellen ersetzt man die kritische Grenze durch $u$ und bildet den Grenzwert.',
        bullets: [
          'Partielle Integration: $\\int u(x)\\cdot v\'(x)\\,dx = [u(x)\\cdot v(x)] - \\int u\'(x)\\cdot v(x)\\,dx$ (Wähle $u(x)$ als Polynom, damit es beim Ableiten einfacher wird, außer bei $\\ln x$: dort $u = \\ln x, v\' = 1$).',
          'Nicht-lineare Substitution: $\\int f(g(x))\\cdot g\'(x)\\,dx = F(g(x)) + C$ (z. B. $\\int 2x\\cdot e^{x^2}\\,dx = e^{x^2} + C$).',
          'Uneigentliche Integrale $\\int_1^{\\infty} \\frac{1}{x^k}\\,dx$: konvergent für $k > 1$ (Wert $\\frac{1}{k-1}$), divergent für $k \\le 1$; $\\int_0^1 \\frac{1}{x^k}\\,dx$ konvergiert für $k < 1$.',
        ],
      },
      {
        heading: 'Rotationskörper & Volumenformeln (Sachsen LK)',
        body:
          'Bei Rotation von $f(x)$ über $[a; b]$ um die $x$-Achse addiert man unendlich dünne Zylinderscheiben mit Volumen $\\pi (f(x))^2\\,dx$. Im sächsischen Leistungskurs gehört auch das Herleiten der Kegelformel (Gerade $f(x)=\\frac{r}{h}x$ über $[0;h]$) und der Kugelformel (Halbkreis $f(x)=\\sqrt{r^2-x^2}$ über $[-r; r]$) zum Pflichtstoff.',
        bullets: [
          'Vollkörper: $V = \\pi \\int_a^b (f(x))^2\\,dx$.',
          'Hohlkörper zwischen $f(x) \\ge g(x) \\ge 0$: $V = \\pi \\int_a^b \\left((f(x))^2 - (g(x))^2\\right)\\,dx$ (niemals $(f-g)^2$!).',
        ],
      },
    ],
    formulas: [
      {
        label: 'Partielle Integration & nicht-lineare Substitution (LK)',
        latex: '\\int u(x)v\'(x)\\,dx = [u(x)v(x)] - \\int u\'(x)v(x)\\,dx, \\qquad \\int f(g(x))\\cdot g\'(x)\\,dx = F(g(x)) + C',
      },
      {
        label: 'Uneigentliche Integrale (Unendliche Grenze & Polstelle a)',
        latex: '\\int_a^{\\infty} f(x)\\,dx = \\lim_{u \\to \\infty} \\int_a^u f(x)\\,dx, \\qquad \\int_a^b f(x)\\,dx = \\lim_{u \\to a^+} \\int_u^b f(x)\\,dx',
      },
      {
        label: 'Rotationsvolumen um die x-Achse (Voll- & Hohlkörper)',
        latex: 'V = \\pi \\int_a^b (f(x))^2\\,dx, \\qquad V_{\\text{Hohl}} = \\pi \\int_a^b \\left((f(x))^2 - (g(x))^2\\right)\\,dx',
      },
      {
        label: 'Spezialfälle: Kegel- & Kugelvolumen über Rotation',
        latex: 'V_{\\text{Kegel}} = \\pi \\int_0^h \\left(\\frac{r}{h}x\\right)^2 dx = \\frac{1}{3}\\pi r^2 h, \\qquad V_{\\text{Kugel}} = \\pi \\int_{-r}^r (r^2 - x^2)\\,dx = \\frac{4}{3}\\pi r^3',
      },
    ],
    example: {
      title: 'Uneigentliches Integral und Rotationsvolumen für f(x) = e^{-x}',
      task: 'Gegeben ist $f(x) = e^{-x}$ für $x \\ge 0$. Zeigen Sie, dass die ins Unendliche reichende Fläche einen endlichen Inhalt hat, und berechnen Sie das Rotationsvolumen über $[0; 1]$.',
      steps: [
        {
          title: 'Uneigentliches Integral ansetzen',
          explanation: 'Obere Grenze $\\infty$ durch $u > 0$ ersetzen. Stammfunktion ist $F(x) = -e^{-x}$:',
          math: 'A(u) = \\int_0^u e^{-x}\\,dx = \\Big[-e^{-x}\\Big]_0^u = 1 - e^{-u}',
        },
        {
          title: 'Grenzwert bilden',
          explanation: 'Da $\\lim_{u \\to \\infty} e^{-u} = 0$ gilt:',
          math: 'A = \\lim_{u \\to \\infty} (1 - e^{-u}) = 1\\text{ FE}',
        },
        {
          title: 'Rotationsvolumen über [0; 1] berechnen',
          explanation: 'Es gilt $(f(x))^2 = e^{-2x}$ mit Stammfunktion $-\\frac{1}{2}e^{-2x}$:',
          math: 'V = \\pi \\int_0^1 e^{-2x}\\,dx = \\pi \\left[-\\frac{1}{2}e^{-2x}\\right]_0^1 = \\frac{\\pi}{2}(1 - e^{-2})',
        },
      ],
      result: 'Unbegrenzte Fläche $A = 1\\text{ FE}$; Rotationsvolumen $V = \\frac{\\pi}{2}(1 - e^{-2}) \\approx 1{,}358\\text{ VE}$.',
    },
    video: {
      title: 'Uneigentliche Integrale & Rotationskörper um x-Achse',
      channel: 'MathemaTrick',
      duration: '13:20',
      searchQuery: 'Uneigentliche Integrale Rotationskörper Volumen MathemaTrick',
      url: 'https://www.youtube.com/results?search_query=Uneigentliche+Integrale+Rotationsk%C3%B6rper+Volumen+MathemaTrick',
    },
  },
  {
    id: 'ana-6',
    code: 'ANA-06',
    title: 'Kurvenscharen, Ortskurven, Fixpunkte & Umkehrfunktion',
    category: 'analysis',
    level: 3,
    levelLabel: 'Transfer',
    examRelevance: 'LK-Schwerpunkt (Teil B)',
    summary:
      'Parameter-Fallunterscheidungen, Ortskurven, gemeinsame Punkte aller Scharkurven, Umkehrfunktionen sowie lineare Approximation.',
    sections: [
      {
        heading: 'Kurvenscharen, Ortskurven & gemeinsame Scharpunkte',
        body:
          'Bei Funktionsscharen $f_a(x)$ wird $a$ beim Ableiten/Integrieren wie eine feste Konstante behandelt. Neben der Ortskurve besonderer Punkte (Extrem- oder Wendepunkte) wird im Abitur häufig nach gemeinsamen Punkten aller Scharkurven (Fixpunkten) gefragt.',
        bullets: [
          'Fallunterscheidung: Vorzeichen von $a$ ($a>0, a=0, a<0$) beim Lösen von Gleichungen und Prüfen von $f_a\'\'(x_E)$ beachten.',
          'Fixpunkte (gemeinsame Punkte): Wähle zwei verschiedene Parameter $a_1 \\neq a_2$, löse $f_{a_1}(x) = f_{a_2}(x)$ und prüfe durch Einsetzen in $f_a(x)$, ob $y$ wirklich unabhängig von $a$ ist!',
          'Ortskurve: $x = x(a)$ nach $a$ auflösen und in $y = y(a)$ einsetzen. Ist $x(a) = c$ konstant, ist die Ortskurve die senkrechte Gerade $x = c$.',
          'Waagerechte Tangenten bei $h_a(x) = f(x) + a\\cdot x$: Da $h_a\'(x) = f\'(x) + a$ gilt, verschiebt $a$ die Ableitungsparabel vertikal. Genau eine waagerechte Tangente existiert, wenn der Scheitelpunkt von $h_a\'$ auf der $x$-Achse liegt!',
        ],
      },
      {
        heading: 'Umkehrfunktion & lineare Approximation',
        body:
          'Eine streng monotone Funktion $f$ ist umkehrbar. Ihr Graph $G_{f^{-1}}$ entsteht durch Spiegelung von $G_f$ an der 1. Winkelhalbierenden $y = x$. Zudem lässt sich $f$ nahe $x_0$ durch ihre Tangente linear approximieren.',
        bullets: [
          'Umkehrfunktion bestimmen: $y = f(x)$ nach $x$ auflösen, dann $x$ und $y$ vertauschen; $D_{f^{-1}} = W_f$ und $W_{f^{-1}} = D_f$.',
          'Ableitung der Umkehrfunktion: $(f^{-1})\'(y_0) = \\frac{1}{f\'(x_0)}$ mit $y_0 = f(x_0)$.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Schema für Ortskurven',
        latex: '\\begin{cases} x = x(a) \\implies a = h(x) \\\\ y = y(a) \\implies y_{\\text{Ort}}(x) = y(h(x)) \\end{cases}',
      },
      {
        label: 'Fixpunkte einer Funktionsschar',
        latex: 'f_{a_1}(x) = f_{a_2}(x) \\; (a_1 \\neq a_2) \\quad \\text{und Probe in } f_a(x) \\text{ unabhängig von } a',
      },
      {
        label: 'Umkehrfunktion & lineare Approximation (LK)',
        latex: '(f^{-1})\'(f(x_0)) = \\frac{1}{f\'(x_0)}, \\qquad f(x_0 + h) \\approx f(x_0) + f\'(x_0)\\cdot h',
      },
    ],
    example: {
      title: 'Ortskurve der Tiefpunkte & gemeinsamer Punkt einer Schar',
      task: 'Gegeben ist $f_a(x) = x^2 - 2ax + 3a$ ($a \\in \\mathbb{R}$). Bestimmen Sie den Extrempunkt in Abhängigkeit von $a$, die Ortskurve aller Extrempunkte sowie einen gemeinsamen Punkt aller Graphen der Schar.',
      steps: [
        {
          title: 'Extrempunkt in Abhängigkeit von a',
          explanation: 'Mit $f_a\'(x) = 2x - 2a = 0$ folgt $x_E = a$ und wegen $f_a\'\'(x) = 2 > 0$ ein Tiefpunkt:',
          math: 'y_E = a^2 - 2a^2 + 3a = -a^2 + 3a \\implies \\text{TP}_a(a \\mid -a^2 + 3a)',
        },
        {
          title: 'Ortskurve bestimmen',
          explanation: 'Aus $x = a$ folgt durch Einsetzen in $y = -a^2 + 3a$:',
          math: 'y_{\\text{Ort}}(x) = -x^2 + 3x',
        },
        {
          title: 'Gemeinsamen Punkt aller Scharkurven finden',
          explanation: 'Wir klammern $a$ in $f_a(x) = x^2 + a(3 - 2x)$ aus: Ist $3 - 2x = 0$, fällt $a$ heraus!',
          math: 'x = \\frac{3}{2} \\implies f_a\\left(\\frac{3}{2}\\right) = \\frac{9}{4} + a \\cdot 0 = \\frac{9}{4} \\implies P\\left(1{,}5 \\mid 2{,}25\\right)',
        },
      ],
      result: 'Tiefpunkte $\\text{TP}_a(a \\mid -a^2+3a)$ auf Ortskurve $y = -x^2 + 3x$; gemeinsamer Punkt $P(1{,}5 \\mid 2{,}25)$.',
    },
    video: {
      title: 'Kurvenscharen, Fallunterscheidung & Ortskurve berechnen',
      channel: 'Mathe by Daniel Jung',
      duration: '11:30',
      searchQuery: 'Funktionsschar Ortskurve Extrempunkte Daniel Jung',
      url: 'https://www.youtube.com/results?search_query=Funktionsschar+Ortskurve+Extrempunkte+Daniel+Jung',
    },
  },

  // =========================================================================
  // BEREICH 2: ANALYTISCHE GEOMETRIE (Aufsteigend Level 1 -> Level 3)
  // =========================================================================
  {
    id: 'geo-1',
    code: 'GEO-01',
    title: 'Vektoren, Lineare Unabhängigkeit & Matrizen (LGS)',
    category: 'geometrie',
    level: 1,
    levelLabel: 'Grundlagen',
    examRelevance: 'Teil A & B relevant',
    summary:
      'Vektorrechnung im $\\mathbb{R}^3$, Betrag, Einheitsvektor, Mittelpunkt & Schwerpunkt, Kollinearität/Komplanarität sowie Matrizen & Gauß-Jordan-Verfahren.',
    sections: [
      {
        heading: 'Vektoren, Betrag, Mittel- & Schwerpunkt',
        body:
          'Der Verbindungsvektor $\\vec{AB} = \\vec{OB} - \\vec{OA}$ beschreibt die Verschiebung von $A$ nach $B$. Ein Vektor der Länge $1$ heißt Einheitsvektor $\\vec{v}_0$ und wird für gezieltes Abtragen von Streckenlängen $d$ genutzt ($\\vec{OP} = \\vec{OA} + d \\cdot \\vec{v}_0$).',
        bullets: [
          'Mittelpunkt $M$ & Teilungspunkt $T$ der Strecke $\\overline{AB}$: $\\vec{OM} = \\frac{1}{2}(\\vec{OA} + \\vec{OB})$, allgemein Teilung im Verhältnis $\\lambda$: $\\vec{OT} = \\vec{OA} + \\lambda \\cdot \\vec{AB}$ (bzw. bei $m:n$ ist $\\lambda = \\frac{m}{m+n}$).',
          'Schwerpunkt $S$ eines Dreiecks $ABC$: $\\vec{OS} = \\frac{1}{3}(\\vec{OA} + \\vec{OB} + \\vec{OC})$.',
          'Kollinearität (2 Vektoren): $\\vec{a} = r \\cdot \\vec{b}$ ($r \\in \\mathbb{R}$).',
          'Lineare Unabhängigkeit (3 Vektoren): $r\\vec{a} + s\\vec{b} + t\\vec{c} = \\vec{0}$ besitzt ausschließlich die triviale Lösung $r = s = t = 0$ (nicht komplanar).',
        ],
      },
      {
        heading: 'Matrizen & Gauß-Jordan-Verfahren (Sachsen LK LB 2)',
        body:
          'Lineare Gleichungssysteme mit $3$ Unbekannten werden kompakt in Matrizenschreibweise $A \\cdot \\vec{x} = \\vec{b}$ notiert und mittels elementarer Zeilenumformungen (Gauß-Jordan) gelöst. Bei Matrixmultiplikation $C = A \\cdot B$ muss Spaltenzahl von $A$ gleich Zeilenzahl von $B$ sein.',
        bullets: [
          'Matrixmultiplikation: $(m \\times n) \\cdot (n \\times k) \\to (m \\times k)$ mit $c_{ij} = \\sum_{l=1}^n a_{il} b_{lj}$.',
          'Achtung: Im Allgemeinen gilt $A \\cdot B \\neq B \\cdot A$ (kein Kommutativgesetz!).',
          'Transponierte & orthogonale Matrix (IQB LK): Bei $M^T$ werden Zeilen und Spalten vertauscht. Eine Matrix heißt orthogonal, wenn $M \\cdot M^T = E$ (Einheitsmatrix) gilt.',
          'Inverse Matrix ohne Invertieren: Gilt $A \\cdot \\vec{v} = \\lambda \\vec{v}$ und $A^{-1} \\cdot (b\\vec{v}) = c\\vec{v}$, multipliziert man von links mit $A$: $b\\vec{v} = A(c\\vec{v}) = c(A\\vec{v}) = c\\lambda\\vec{v} \\implies b = c\\lambda$.',
          'Lösbarkeit eines LGS: eindeutige Lösung, keine Lösung (Widerspruch $0 = c\\neq 0$) oder unendlich viele Lösungen (Nullzeile $0=0 \\Rightarrow$ freier Parameter).',
        ],
      },
    ],
    formulas: [
      {
        label: 'Verbindungsvektor, Betrag & Einheitsvektor',
        latex: '\\vec{AB} = \\vec{OB} - \\vec{OA}, \\qquad |\\vec{v}| = \\sqrt{v_1^2 + v_2^2 + v_3^2}, \\qquad \\vec{v}_0 = \\frac{1}{|\\vec{v}|}\\vec{v}',
      },
      {
        label: 'Streckenmittelpunkt, Teilungspunkt & Dreiecksschwerpunkt',
        latex: '\\vec{OM} = \\frac{1}{2}(\\vec{OA} + \\vec{OB}), \\quad \\vec{OT} = \\vec{OA} + \\frac{m}{m+n}\\vec{AB}, \\quad \\vec{OS} = \\frac{1}{3}(\\vec{OA} + \\vec{OB} + \\vec{OC})',
      },
      {
        label: 'Lineare Unabhängigkeit & Matrizengleichung',
        latex: 'r\\vec{a} + s\\vec{b} + t\\vec{c} = \\vec{0} \\iff r=s=t=0, \\qquad A \\cdot \\vec{x} = \\vec{b}',
      },
      {
        label: 'Transponierte, orthogonale Matrix & Inverse (IQB LK)',
        latex: 'M = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\implies M^T = \\begin{pmatrix} a & c \\\\ b & d \\end{pmatrix}, \\qquad M \\cdot M^T = E, \\qquad A^{-1}\\vec{w} = \\vec{u} \\iff \\vec{w} = A\\vec{u}',
      },
    ],
    example: {
      title: 'Prüfung auf lineare Unabhängigkeit von drei Vektoren (Teil A)',
      task: 'Untersuchen Sie, ob $\\vec{a} = \\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix}$, $\\vec{b} = \\begin{pmatrix}0\\\\1\\\\-1\\end{pmatrix}$ und $\\vec{c} = \\begin{pmatrix}2\\\\3\\\\1\\end{pmatrix}$ linear unabhängig sind.',
      steps: [
        {
          title: 'Homogene Vektorgleichung aufstellen',
          explanation: 'Wir setzen die Linearkombination gleich dem Nullvektor:',
          math: 'r\\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix} + s\\begin{pmatrix}0\\\\1\\\\-1\\end{pmatrix} + t\\begin{pmatrix}2\\\\3\\\\1\\end{pmatrix} = \\begin{pmatrix}0\\\\0\\\\0\\end{pmatrix}',
        },
        {
          title: 'LGS zeilenweise lösen',
          explanation: 'Zeile 1 liefert $r = -2t$, Zeile 2 liefert $s = -3t$. Einsetzen in Zeile 3:',
          math: '2(-2t) - (-3t) + t = -4t + 3t + t = 0 \\cdot t = 0',
        },
        {
          title: 'Ergebnis deuten',
          explanation: 'Da $t \\in \\mathbb{R}$ beliebig wählbar ist (z. B. $t = 1 \\Rightarrow r = -2, s = -3$), existiert eine nicht-triviale Lösung:',
          math: '\\vec{c} = 2\\vec{a} + 3\\vec{b}',
        },
      ],
      result: 'Die drei Vektoren sind linear abhängig (komplanar), da $\\vec{c} = 2\\vec{a} + 3\\vec{b}$.',
    },
    video: {
      title: 'Lineare Abhängigkeit & Unabhängigkeit von Vektoren',
      channel: 'Mathe by Daniel Jung',
      duration: '08:45',
      searchQuery: 'Lineare Unabhängigkeit Vektoren Daniel Jung',
      url: 'https://www.youtube.com/results?search_query=Lineare+Unabh%C3%A4ngigkeit+Vektoren+Daniel+Jung',
    },
  },
  {
    id: 'geo-2',
    code: 'GEO-02',
    title: 'Skalarprodukt, Kreuzprodukt & Spatprodukt',
    category: 'geometrie',
    level: 2,
    levelLabel: 'Standard',
    examRelevance: 'Teil A & B relevant',
    summary:
      'Orthogonalitätskriterium, Winkel zwischen Vektoren, Normalenvektoren per Kreuzprodukt sowie Flächen- und Volumenformeln für Parallelogramm, Dreieck, Spat und Pyramiden.',
    sections: [
      {
        heading: 'Skalarprodukt, Orthogonalität & Vektorwinkel',
        body:
          'Das Skalarprodukt zweier Vektoren ergibt einen Skalar (reelle Zahl). Es dient vor allem zum Prüfen rechter Winkel (z. B. in Dreiecken, Quadraten, bei Loten) und zur Winkelberechnung zwischen zwei Vektoren.',
        bullets: [
          'Rechenformel: $\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3$.',
          'Orthogonalität ($\\vec{a}, \\vec{b} \\neq \\vec{0}$): $\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\cdot \\vec{b} = 0$.',
          'Winkel zwischen Vektoren: $\\cos(\\varphi) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|}$ ($0^\\circ \\le \\varphi \\le 180^\\circ$, ohne Betrag im Zähler!).',
        ],
      },
      {
        heading: 'Kreuzprodukt & Spatprodukt (Flächen & Volumina)',
        body:
          'Das Kreuzprodukt $\\vec{a} \\times \\vec{b}$ liefert einen Vektor, der zu $\\vec{a}$ und $\\vec{b}$ gleichzeitig senkrecht steht. Sein Betrag ist der Flächeninhalt des aufgespannten Parallelogramms. Mit einem dritten Kantenvektor $\\vec{c}$ ergibt sich über das Spatprodukt das Volumen von Spat und Pyramiden.',
        bullets: [
          'Parallelogramm: $A_{\\text{Para}} = |\\vec{a} \\times \\vec{b}|$; Dreieck: $A_{\\triangle} = \\frac{1}{2}|\\vec{AB} \\times \\vec{AC}|$.',
          'Spat (Parallelepiped): $V_{\\text{Spat}} = |(\\vec{a} \\times \\vec{b}) \\cdot \\vec{c}|$.',
          '4-seitige Pyramide (Parallelogramm-Grundfläche): $V = \\frac{1}{3} |(\\vec{AB} \\times \\vec{AD}) \\cdot \\vec{AS}|$ (allgemein $\\frac{1}{3} G \\cdot h$).',
          '3-seitige Pyramide (Tetraeder): $V = \\frac{1}{6} |(\\vec{AB} \\times \\vec{AC}) \\cdot \\vec{AD}|$.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Skalarprodukt & Winkel zwischen Vektoren',
        latex: '\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3, \\qquad \\cos(\\varphi) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|}',
      },
      {
        label: 'Kreuzprodukt (Vektorprodukt)',
        latex: '\\vec{a} \\times \\vec{b} = \\begin{pmatrix} a_2 b_3 - a_3 b_2 \\\\ a_3 b_1 - a_1 b_3 \\\\ a_1 b_2 - a_2 b_1 \\end{pmatrix}',
      },
      {
        label: 'Flächeninhalt (Parallelogramm & Dreieck)',
        latex: 'A_{\\text{Para}} = |\\vec{AB} \\times \\vec{AD}|, \\qquad A_{\\triangle} = \\frac{1}{2} |\\vec{AB} \\times \\vec{AC}|',
      },
      {
        label: 'Volumen (Spat, 4-seitige & 3-seitige Pyramide)',
        latex: 'V_{\\text{Spat}} = |(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}|, \\quad V_{\\text{Pyr4}} = \\frac{1}{3} G \\cdot h, \\quad V_{\\text{Pyr3}} = \\frac{1}{6}|(\\vec{AB}\\times\\vec{AC})\\cdot\\vec{AD}|',
      },
    ],
    example: {
      title: 'Normalenvektor und Dreiecksfläche mit dem Kreuzprodukt',
      task: 'Gegeben sind $A(1|0|2)$, $B(3|1|2)$ und $C(1|2|4)$. Bestimmen Sie einen Normalenvektor der Ebene $ABC$ sowie den Flächeninhalt des Dreiecks $ABC$.',
      steps: [
        {
          title: 'Spannvektoren aufstellen',
          explanation: 'Wir bilden $\\vec{AB}$ und $\\vec{AC}$:',
          math: '\\vec{AB} = \\begin{pmatrix}2\\\\1\\\\0\\end{pmatrix}, \\quad \\vec{AC} = \\begin{pmatrix}0\\\\2\\\\2\\end{pmatrix}',
        },
        {
          title: 'Kreuzprodukt berechnen',
          explanation: 'Anwendung der Kreuzproduktformel:',
          math: '\\vec{n} = \\vec{AB} \\times \\vec{AC} = \\begin{pmatrix}1\\cdot 2 - 0\\cdot 2 \\\\ 0\\cdot 0 - 2\\cdot 2 \\\\ 2\\cdot 2 - 1\\cdot 0\\end{pmatrix} = \\begin{pmatrix}2\\\\-4\\\\4\\end{pmatrix}',
        },
        {
          title: 'Flächeninhalt bestimmen',
          explanation: 'Betrag von $\\vec{n}$ halbieren:',
          math: 'A_{\\triangle} = \\frac{1}{2} \\sqrt{2^2 + (-4)^2 + 4^2} = \\frac{1}{2} \\sqrt{36} = 3\\text{ FE}',
        },
      ],
      result: 'Normalenvektor $\\vec{n} = \\begin{pmatrix}2\\\\-4\\\\4\\end{pmatrix}$ (gekürzt $\\begin{pmatrix}1\\\\-2\\\\2\\end{pmatrix}$); Dreiecksfläche $A = 3\\text{ FE}$.',
    },
    video: {
      title: 'Skalarprodukt, Kreuzprodukt & Spatprodukt anschaulich',
      channel: 'MathemaTrick',
      duration: '11:50',
      searchQuery: 'Skalarprodukt Kreuzprodukt Spatprodukt Volumen MathemaTrick',
      url: 'https://www.youtube.com/results?search_query=Skalarprodukt+Kreuzprodukt+Spatprodukt+Volumen+MathemaTrick',
    },
  },
  {
    id: 'geo-3',
    code: 'GEO-03',
    title: 'Geraden-, Ebenengleichungen, Spurpunkte & Scharen',
    category: 'geometrie',
    level: 2,
    levelLabel: 'Standard',
    examRelevance: 'Teil A & B relevant',
    summary:
      'Parameterform, Normalenform, Koordinatenform und Achsenabschnittsform, alle Umwandlungen, Spurpunkte/-geraden, besondere Lagen im KS sowie Geraden- und Ebenenscharen.',
    sections: [
      {
        heading: 'Geraden, Spurpunkte & besondere Lagen',
        body:
          'Eine Gerade durch $A$ und $B$ hat die Gleichung $\\vec{x} = \\vec{OA} + t\\cdot\\vec{AB}$. Spurpunkte sind die Schnittpunkte mit den Koordinatenebenen ($x_1 = 0$, $x_2 = 0$, $x_3 = 0$). Fehlt eine Variable in der Koordinatenform einer Ebene, ist diese Ebene parallel zur fehlenden Koordinatenachse.',
        bullets: [
          'Strecke $\\overline{AB}$: $\\vec{x} = \\vec{OA} + t\\cdot\\vec{AB}$ mit $0 \\le t \\le 1$.',
          'Achsenabschnittsform der Ebene (mit Spurpunkten $S_1(s_1|0|0), S_2(0|s_2|0), S_3(0|0|s_3)$): $\\frac{x_1}{s_1} + \\frac{x_2}{s_2} + \\frac{x_3}{s_3} = 1$.',
          'Spurgerade: Verbindungsgerade zweier Achsenspurpunkte einer Ebene (ideal zum Skizzieren im Koordinatensystem).',
        ],
      },
      {
        heading: 'Die 3 Ebenendarstellungen & Scharen',
        body:
          'Man wechselt je nach Aufgabe zwischen Parameterform (Aufstellen aus 3 Punkten), Normalenform (Abstände) und Koordinatenform (Schnittberechnungen). Ebenenscharen $E_k$ enthalten einen Parameter $k$ in Koordinaten oder Gleichung.',
        bullets: [
          'Parameter $\\to$ Normalen/Koordinaten: $\\vec{n} = \\vec{u} \\times \\vec{v}$, dann $d = \\vec{n} \\cdot \\vec{p}$.',
          'Koordinaten $\\to$ Parameter: Drei nicht-kollineare Punkte aus der Gleichung wählen (z. B. Spurpunkte).',
          'Parallele Ebenenschar vs. Ebenenbüschel: Hängt $\\vec{n}$ nicht von $k$ ab ($2x_1 - x_2 + x_3 = k$), sind alle Ebenen parallel; hängt $\\vec{n}$ von $k$ ab, schneiden sie sich oft in einer gemeinsamen Trägergeraden.',
          'Symmetrieebenen von Körpern (z. B. Pyramiden): Ebenen wie $x = a$ oder $y = b$ erkennen, indem sich gegenüberliegende Eckpunkte paarweise nur in einer Koordinate spiegeln ($\\text{Mittelwert} = a$ bzw. $b$) und die Spitze in der Ebene liegt.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Gerade in Parameterform',
        latex: 'g:\\; \\vec{x} = \\vec{p} + t \\cdot \\vec{u} \\quad (t \\in \\mathbb{R}, \\; \\vec{u} \\neq \\vec{0})',
      },
      {
        label: 'Parameter-, Normalen- & Koordinatenform einer Ebene',
        latex: 'E:\\; \\vec{x} = \\vec{p} + r\\vec{u} + s\\vec{v} \\iff (\\vec{x} - \\vec{p}) \\cdot \\vec{n} = 0 \\iff n_1 x_1 + n_2 x_2 + n_3 x_3 = d',
      },
      {
        label: 'Achsenabschnittsform der Ebene',
        latex: '\\frac{x_1}{s_1} + \\frac{x_2}{s_2} + \\frac{x_3}{s_3} = 1 \\quad (s_1, s_2, s_3 \\neq 0)',
      },
    ],
    example: {
      title: 'Umwandlung Parameterform in Koordinatenform & Spurpunkte',
      task: 'Wandeln Sie $E: \\vec{x} = \\begin{pmatrix}1\\\\2\\\\0\\end{pmatrix} + r\\begin{pmatrix}2\\\\0\\\\1\\end{pmatrix} + s\\begin{pmatrix}1\\\\-1\\\\2\\end{pmatrix}$ in die Koordinatenform um und bestimmen Sie den Spurpunkt auf der $x_1$-Achse.',
      steps: [
        {
          title: 'Normalenvektor mit Kreuzprodukt berechnen',
          explanation: 'Wir bilden $\\vec{n} = \\vec{u} \\times \\vec{v}$:',
          math: '\\vec{n} = \\begin{pmatrix}2\\\\0\\\\1\\end{pmatrix} \\times \\begin{pmatrix}1\\\\-1\\\\2\\end{pmatrix} = \\begin{pmatrix}0\\cdot 2 - 1\\cdot(-1) \\\\ 1\\cdot 1 - 2\\cdot 2 \\\\ 2\\cdot(-1) - 0\\cdot 1\\end{pmatrix} = \\begin{pmatrix}1\\\\-3\\\\-2\\end{pmatrix}',
        },
        {
          title: 'Parameter d bestimmen',
          explanation: 'Stützvektor $\\vec{p} = (1|2|0)^T$ in $n_1 x_1 + n_2 x_2 + n_3 x_3 = d$ einsetzen:',
          math: 'd = 1\\cdot 1 + (-3)\\cdot 2 + (-2)\\cdot 0 = -5 \\implies E:\\; x_1 - 3x_2 - 2x_3 = -5',
        },
        {
          title: 'Spurpunkt auf der x_1-Achse',
          explanation: 'Für die $x_1$-Achse gilt $x_2 = 0$ und $x_3 = 0$:',
          math: 'x_1 - 0 - 0 = -5 \\implies S_1(-5 \\mid 0 \\mid 0)',
        },
      ],
      result: 'Koordinatenform $E:\\; x_1 - 3x_2 - 2x_3 = -5$; Spurpunkt $S_1(-5 \\mid 0 \\mid 0)$.',
    },
    video: {
      title: 'Ebenengleichungen umwandeln (Parameter, Normalen, Koordinaten)',
      channel: 'simpleclub',
      duration: '09:55',
      searchQuery: 'Ebenengleichungen umwandeln Parameterform Koordinatenform simpleclub',
      url: 'https://www.youtube.com/results?search_query=Ebenengleichungen+umwandeln+Parameterform+Koordinatenform+simpleclub',
    },
  },
  {
    id: 'geo-4',
    code: 'GEO-04',
    title: 'Lagebeziehungen, Schnittgeraden, Spiegelungen & Schattenwurf',
    category: 'geometrie',
    level: 2,
    levelLabel: 'Standard',
    examRelevance: 'Sehr hoch (Teil A & B)',
    summary:
      'Alle Lagebeziehungen (G–G, G–E, E–E inkl. Schnittgerade), Punktspiegelungen an Punkt, Gerade und Ebene, Parallel-/Zentralprojektion (Schattenwurf) sowie Nachweis spezieller Figuren.',
    sections: [
      {
        heading: 'Lagebeziehungen: G–G, G–E & E–E (mit Schnittgerade)',
        body:
          'Bei Gerade–Gerade prüft man zuerst Kollinearität der Richtungsvektoren (identisch / echt parallel vs. schneidend / windschief). Bei Gerade–Ebene setzt man die Koordinatenzeilen von $g$ in die Koordinatenform von $E$ ein. Bei Ebene–Ebene ergibt sich bei nicht-kollinearen Normalenvektoren stets eine Schnittgerade über ein unterbestimmtes LGS ($2$ Gleichungen, $3$ Unbekannte $\\to$ eine Variable $= t$ setzen).',
        bullets: [
          'Gerade–Gerade: Kollinear + Punktprobe wahr $\\to$ identisch; falsch $\\to$ parallel. Nicht kollinear + Lösung $(t,s)$ $\\to$ schneidend; Widerspruch $\\to$ windschief.',
          'Ebene–Ebene: $\\vec{n}_1 = k\\vec{n}_2$ $\\to$ parallel oder identisch; sonst Schnittgerade $g_s$ durch Setzen eines freien Parameters (z. B. $x_3 = t$).',
        ],
      },
      {
        heading: 'Spiegelungen, Schattenwurf & Figuren-Nachweise (LK)',
        body:
          'Spiegelungen, Projektionen (Schattenwurf durch Sonnenlicht oder Punktlichtquelle) und Figurennachweise führen im Abitur oft auf Durchstoßpunkte von Geraden und Ebenen.',
        bullets: [
          'Spiegelung $P$ an Punkt $Z$: $\\vec{OP\'} = 2\\vec{OZ} - \\vec{OP}$. An Ebene $E$: Lotgerade $l: \\vec{x} = \\vec{OP} + t\\vec{n}_E$ mit $E$ schneiden $\\to$ Lotfußpunkt $F \\to \\vec{OP\'} = 2\\vec{OF} - \\vec{OP}$.',
          'Spiegelung $P$ an Gerade $g$: Hilfsebene $H$ durch $P$ mit $\\vec{n}_H = \\vec{u}_g$ aufstellen $\\to$ $F = H \\cap g \\to \\vec{OP\'} = 2\\vec{OF} - \\vec{OP}$.',
          'Schattenwurf (Projektionen auf Ebene $E$): Parallelprojektion (Sonnenlicht $\\vec{v}$): $s:\\; \\vec{x} = \\vec{OP} + t\\vec{v}$ mit $E$ schneiden. Zentralprojektion (Lichtquelle $L$): $s:\\; \\vec{x} = \\vec{OL} + t\\vec{LP}$ mit $E$ schneiden ($t > 0$).',
          'Figuren-Nachweise im Raum: Trapez (genau ein Paar gegenüberliegender Seiten kollinear: $\\vec{AB} = k\\cdot\\vec{DC}$), Parallelogramm ($\\vec{AB} = \\vec{DC}$), Rechteck ($+\\,\\vec{AB}\\cdot\\vec{AD}=0$), Raute ($+\\,|\\vec{AB}|=|\\vec{AD}|$), Quadrat (beides), rechtwinkliges/gleichschenkliges Dreieck.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Schnitttest Gerade – Ebene (Koordinatenform)',
        latex: '\\vec{n} \\cdot (\\vec{p} + t\\vec{u}) = d \\iff t(\\vec{n} \\cdot \\vec{u}) = d - \\vec{n} \\cdot \\vec{p}',
      },
      {
        label: 'Spiegelung Punkt P an Punkt Z, Gerade g bzw. Ebene E (über F)',
        latex: '\\vec{OP\'} = \\vec{OP} + 2\\vec{PF} = 2\\vec{OF} - \\vec{OP}',
        note: 'Ebene $E$: $l:\\; \\vec{x} = \\vec{OP} + t\\vec{n}_E \\cap E = \\{F\\}$. Gerade $g$: Hilfsebene $H: (\\vec{x}-\\vec{OP})\\cdot\\vec{u}_g=0 \\cap g = \\{F\\}$.',
      },
      {
        label: 'Schattenwurf: Parallel- & Zentralprojektion auf Ebene E',
        latex: 's_{\\text{parallel}}:\\; \\vec{x} = \\vec{OP} + t\\vec{v}, \\qquad s_{\\text{zentral}}:\\; \\vec{x} = \\vec{OL} + t\\vec{LP} \\quad (S = s \\cap E)',
      },
    ],
    example: {
      title: 'Durchstoßpunkt & Spiegelung eines Punktes an einer Ebene',
      task: 'Gegeben sind $P(1|0|3)$ und $E: 2x_1 - x_2 + x_3 = 9$. Bestimmen Sie den Lotfußpunkt $F$ sowie den an $E$ gespiegelten Punkt $P\'$.',
      steps: [
        {
          title: 'Lotgerade durch P senkrecht zu E aufstellen',
          explanation: 'Richtungsvektor der Lotgeraden ist der Normalenvektor $\\vec{n} = (2|-1|1)^T$:',
          math: 'l:\\; \\vec{x} = \\begin{pmatrix}1\\\\0\\\\3\\end{pmatrix} + t\\begin{pmatrix}2\\\\-1\\\\1\\end{pmatrix}',
        },
        {
          title: 'Lotfußpunkt F bestimmen (l in E einsetzen)',
          explanation: 'Einsetzen der Geradenzeilen in $E$:',
          math: '2(1+2t) - (-t) + (3+t) = 9 \\iff 6t + 5 = 9 \\iff t = \\frac{2}{3}',
        },
        {
          title: 'Spiegelpunkt P\' berechnen (doppelter Parameter t)',
          explanation: 'Für $P\'$ läuft man $2t = \\frac{4}{3}$ vom Punkt $P$ in Richtung $\\vec{n}$:',
          math: '\\vec{OP\'} = \\begin{pmatrix}1\\\\0\\\\3\\end{pmatrix} + \\frac{4}{3}\\begin{pmatrix}2\\\\-1\\\\1\\end{pmatrix} = \\begin{pmatrix}\\frac{11}{3} \\\\ -\\frac{4}{3} \\\\ \\frac{13}{3}\\end{pmatrix}',
        },
      ],
      result: 'Lotfußpunkt $F\\left(\\frac{7}{3}\\mid -\\frac{2}{3}\\mid \\frac{11}{3}\\right)$; Spiegelpunkt $P\'\\left(\\frac{11}{3}\\mid -\\frac{4}{3}\\mid \\frac{13}{3}\\right)$.',
    },
    video: {
      title: 'Lagebeziehungen: Gerade-Gerade, Gerade-Ebene, Ebene-Ebene',
      channel: 'Mathe by Daniel Jung',
      duration: '15:10',
      searchQuery: 'Lagebeziehung Gerade Ebene Schnittgerade Daniel Jung',
      url: 'https://www.youtube.com/results?search_query=Lagebeziehung+Gerade+Ebene+Schnittgerade+Daniel+Jung',
    },
  },
  {
    id: 'geo-5',
    code: 'GEO-05',
    title: 'Alle 6 Abstände & alle 3 Schnittwinkel (LK Komplett)',
    category: 'geometrie',
    level: 3,
    levelLabel: 'Transfer',
    examRelevance: 'LK-Schwerpunkt (Teil B)',
    summary:
      'Vollständige Übersicht aller 6 Abstandsarten (P–P, P–G, P–E, G–E, G–G windschief/parallel, E–E) inklusive HNF und Hilfsebenenverfahren sowie aller 3 Schnittwinkelformeln.',
    sections: [
      {
        heading: 'Alle 6 Abstandsprobleme im Überblick (Sachsen LK LB 8)',
        body:
          'Im Leistungskurs Sachsen müssen alle sechs geometrischen Abstandskombinationen beherrscht werden. Fast alle Fälle lassen sich elegant auf Punkt–Punkt oder Punkt–Ebene (HNF) zurückführen.',
        bullets: [
          '1. Punkt–Punkt: $d(A; B) = |\\vec{AB}|$.',
          '2. Punkt–Gerade: Entweder per Kreuzprodukt $d(P; g) = \\frac{|\\vec{AP} \\times \\vec{u}|}{|\\vec{u}|}$ oder per Hilfsebene $H$ durch $P$ mit Normalenvektor $\\vec{u}$ ($H$ mit $g$ schneiden $\\to$ Lotfußpunkt $F \\to |\\vec{PF}|$).',
          '3. Punkt–Ebene: Hessesche Normalenform $d(P; E) = \\frac{|\\vec{n} \\cdot \\vec{OP} - d|}{|\\vec{n}|}$.',
          '4. Gerade–Ebene (parallel) & 6. Ebene–Ebene (parallel): Beliebigen Punkt $P \\in g$ bzw. $P \\in E_1$ in HNF der anderen Ebene einsetzen.',
          '5. Gerade–Gerade: Falls parallel $\\to$ Punkt–Gerade; falls windschief $\\to$ $d(g; h) = \\frac{|(\\vec{q}-\\vec{p}) \\cdot (\\vec{u} \\times \\vec{v})|}{|\\vec{u} \\times \\vec{v}|}$.',
          'Lotfußpunkt-Argumentation bei Geradenschar (IQB LK): Liegen alle Geraden $g_a$ in einer Ebene $E$ und verlaufen alle durch denselben Punkt $Q$, der zugleich der Lotfußpunkt von $P$ auf $E$ ist ($\\overrightarrow{PQ} \\parallel \\vec{n}_E$), hat $P$ zu jeder Gerade $g_a$ exakt den Abstand $d(P; E) = |\\overrightarrow{PQ}|$!',
        ],
      },
      {
        heading: 'Alle 3 Schnittwinkel (Kosinus vs. Sinus)',
        body:
          'Schnittwinkel liegen per Definition immer zwischen $0^\\circ$ und $90^\\circ$, weshalb im Zähler immer Betragsstriche stehen! Achte auf den Unterschied bei Gerade–Ebene.',
        bullets: [
          'Gerade–Gerade: $\\cos(\\varphi) = \\frac{|\\vec{u}_1 \\cdot \\vec{u}_2|}{|\\vec{u}_1| \\cdot |\\vec{u}_2|}$ (zwei Richtungsvektoren $\\to \\cos$).',
          'Ebene–Ebene: $\\cos(\\varphi) = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1| \\cdot |\\vec{n}_2|}$ (zwei Normalenvektoren $\\to \\cos$).',
          'Gerade–Ebene: $\\sin(\\alpha) = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}| \\cdot |\\vec{n}|}$ (Richtungs- & Normalenvektor $\\to \\sin$!).',
        ],
      },
    ],
    formulas: [
      {
        label: 'HNF (Punkt – Ebene) & Punkt – Gerade',
        latex: 'd(P; E) = \\frac{|n_1 p_1 + n_2 p_2 + n_3 p_3 - d|}{\\sqrt{n_1^2 + n_2^2 + n_3^2}}, \\qquad d(P; g) = \\frac{|\\vec{AP} \\times \\vec{u}|}{|\\vec{u}|}',
      },
      {
        label: 'Abstand windschiefer Geraden (g mit p,u; h mit q,v)',
        latex: 'd(g; h) = \\frac{\\left|(\\vec{q} - \\vec{p}) \\cdot (\\vec{u} \\times \\vec{v})\\right|}{|\\vec{u} \\times \\vec{v}|}',
      },
      {
        label: 'Schnittwinkel: Gerade–Gerade & Ebene–Ebene',
        latex: '\\cos(\\varphi_{GG}) = \\frac{|\\vec{u}_1 \\cdot \\vec{u}_2|}{|\\vec{u}_1| \\cdot |\\vec{u}_2|}, \\qquad \\cos(\\varphi_{EE}) = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1| \\cdot |\\vec{n}_2|}',
      },
      {
        label: 'Schnittwinkel: Gerade–Ebene',
        latex: '\\sin(\\alpha_{GE}) = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}| \\cdot |\\vec{n}|}',
      },
    ],
    example: {
      title: 'Abstand Punkt–Ebene (HNF) & Schnittwinkel Gerade–Ebene',
      task: 'Gegeben sind $P(4|1|-2)$ und $E: 2x_1 - 2x_2 + x_3 = 7$. Berechnen Sie $d(P; E)$ sowie den Schnittwinkel von $E$ mit $g: \\vec{x} = t\\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix}$.',
      steps: [
        {
          title: 'Betrag des Normalenvektors bestimmen',
          explanation: 'Der Normalenvektor von $E$ lautet $\\vec{n} = \\begin{pmatrix}2\\\\-2\\\\1\\end{pmatrix}$:',
          math: '|\\vec{n}| = \\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{9} = 3',
        },
        {
          title: 'Abstand mit der HNF berechnen',
          explanation: 'Einsetzen von $P(4|1|-2)$ und $d = 7$:',
          math: 'd(P; E) = \\frac{|2\\cdot 4 - 2\\cdot 1 + 1\\cdot(-2) - 7|}{3} = \\frac{|-3|}{3} = 1\\text{ LE}',
        },
        {
          title: 'Schnittwinkel Gerade – Ebene',
          explanation: 'Mit $\\vec{u} = \\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix}$ und $|\\vec{u}| = \\sqrt{2}$ gilt die Sinusformel:',
          math: '\\sin(\\alpha) = \\frac{|2\\cdot 1 - 2\\cdot 0 + 1\\cdot 1|}{3 \\cdot \\sqrt{2}} = \\frac{3}{3\\sqrt{2}} = \\frac{1}{\\sqrt{2}} \\implies \\alpha = 45^\\circ',
        },
      ],
      result: 'Abstand $d(P; E) = 1\\text{ LE}$; Schnittwinkel $\\alpha = 45^\\circ$.',
    },
    video: {
      title: 'Hessesche Normalenform, Abstände & Schnittwinkel im Raum',
      channel: 'MathemaTrick',
      duration: '14:05',
      searchQuery: 'Hessesche Normalenform Abstand windschiefe Geraden Schnittwinkel MathemaTrick',
      url: 'https://www.youtube.com/results?search_query=Hessesche+Normalenform+Abstand+windschiefe+Geraden+Schnittwinkel+MathemaTrick',
    },
  },

  // =========================================================================
  // BEREICH 3: STOCHASTIK (Aufsteigend Level 1 -> Level 3)
  // =========================================================================
  {
    id: 'sto-1',
    code: 'STO-01',
    title: 'Kombinatorik, Bedingte Wahrscheinlichkeit & Satz von Bayes',
    category: 'stochastik',
    level: 1,
    levelLabel: 'Grundlagen',
    examRelevance: 'Sehr hoch (Teil A & B)',
    summary:
      'Laplace- & Kolmogorow-Regeln, Abzählverfahren (Urnenmodelle mit/ohne Zurücklegen & Reihenfolge), Vierfeldertafel, Baumdiagramm, Satz von Bayes und Unabhängigkeit.',
    sections: [
      {
        heading: 'Grundgesetze & Abzählverfahren (Kombinatorik)',
        body:
          'Für Laplace-Experimente (alle Ergebnisse gleich wahrscheinlich) gilt $P(E) = \\frac{|E|}{|\\Omega|}$. Für das Bestimmen von Anzahlen unterscheidet man beim Ziehen von $k$ aus $n$ Objekten vier Fälle nach Reihenfolge und Zurücklegen.',
        bullets: [
          'Gegenereignis & Additionssatz: $P(\\overline{A}) = 1 - P(A)$ und $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
          'Mit Reihenfolge, mit Zurücklegen: $n^k$ (z. B. Zahlenschloss).',
          'Mit Reihenfolge, ohne Zurücklegen: $\\frac{n!}{(n-k)!}$ (Spezialfall $k=n$: $n!$ Permutationen).',
          'Ohne Reihenfolge, ohne Zurücklegen (Lotto/Kombination): $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$.',
        ],
      },
      {
        heading: 'Bedingte Wahrscheinlichkeit, Bayes & Unabhängigkeit',
        body:
          'Die bedingte Wahrscheinlichkeit $P_A(B)$ schränkt die Grundmenge auf das eingetretene Ereignis $A$ ein. Mit dem Satz der totalen Wahrscheinlichkeit und dem Satz von Bayes lassen sich Baumdiagramme „umkehren“.',
        bullets: [
          '1. & 2. Pfadregel: Multiplikation entlang des Pfades, Addition günstiger Pfade.',
          'Totale Wahrscheinlichkeit: $P(B) = P(A)\\cdot P_A(B) + P(\\overline{A})\\cdot P_{\\overline{A}}(B)$.',
          'Stochastische Unabhängigkeit: $A$ und $B$ sind unabhängig $\\iff P(A \\cap B) = P(A) \\cdot P(B) \\iff P_A(B) = P(B)$.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Grundregeln & Kombinatorik (Ziehen von k aus n)',
        latex: 'P(A\\cup B) = P(A)+P(B)-P(A\\cap B), \\quad \\binom{n}{k} = \\frac{n!}{k!(n-k)!}, \\quad V_m = n^k, \\quad V_o = \\frac{n!}{(n-k)!}',
      },
      {
        label: 'Bedingte Wahrscheinlichkeit & Multiplikationssatz',
        latex: 'P_A(B) = \\frac{P(A \\cap B)}{P(A)} \\quad (P(A) > 0), \\qquad P(A \\cap B) = P(A) \\cdot P_A(B)',
      },
      {
        label: 'Satz von Bayes',
        latex: 'P_B(A) = \\frac{P(A) \\cdot P_A(B)}{P(A) \\cdot P_A(B) + P(\\overline{A}) \\cdot P_{\\overline{A}}(B)}',
      },
      {
        label: 'Stochastische Unabhängigkeit',
        latex: 'P(A \\cap B) = P(A) \\cdot P(B)',
      },
    ],
    example: {
      title: 'Vierfeldertafel, bedingte Wahrscheinlichkeit & Unabhängigkeit (Teil A)',
      task: 'In einem Jahrgang belegen $60\\%$ Physik ($A$) und $50\\%$ Chemie ($B$). $30\\%$ belegen beide Fächer. Bestimmen Sie $P_A(B)$ und prüfen Sie $A$ und $B$ auf stochastische Unabhängigkeit.',
      steps: [
        {
          title: 'Gegebene Größen notieren',
          explanation: 'Aus dem Text lesen wir ab:',
          math: 'P(A) = 0{,}6, \\quad P(B) = 0{,}5, \\quad P(A \\cap B) = 0{,}3',
        },
        {
          title: 'Bedingte Wahrscheinlichkeit P_A(B) berechnen',
          explanation: 'Anwenden der Formel $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$:',
          math: 'P_A(B) = \\frac{0{,}3}{0{,}6} = 0{,}5 = 50\\%',
        },
        {
          title: 'Stochastische Unabhängigkeit prüfen',
          explanation: 'Vergleich von $P(A) \\cdot P(B)$ mit $P(A \\cap B)$:',
          math: 'P(A) \\cdot P(B) = 0{,}6 \\cdot 0{,}5 = 0{,}3 = P(A \\cap B)',
        },
      ],
      result: '$P_A(B) = 50\\%$. Da $P(A \\cap B) = P(A) \\cdot P(B)$, sind $A$ und $B$ stochastisch unabhängig.',
    },
    video: {
      title: 'Bedingte Wahrscheinlichkeit, Vierfeldertafel & Unabhängigkeit',
      channel: 'Mathe by Daniel Jung',
      duration: '09:40',
      searchQuery: 'Bedingte Wahrscheinlichkeit Vierfeldertafel Unabhängigkeit Daniel Jung',
      url: 'https://www.youtube.com/results?search_query=Bedingte+Wahrscheinlichkeit+Vierfeldertafel+Unabh%C3%A4ngigkeit+Daniel+Jung',
    },
  },
  {
    id: 'sto-2',
    code: 'STO-02',
    title: 'Zufallsgrößen, Erwartungswert, Varianz & Stichproben',
    category: 'stochastik',
    level: 1,
    levelLabel: 'Grundlagen',
    examRelevance: 'Teil A & B relevant',
    summary:
      'Wahrscheinlichkeits- & Verteilungsfunktion $F(x)$, Erwartungswert $E(X)$, Varianz & Verschiebungssatz, Standardabweichung $\\sigma$, lineare Transformationen und Stichprobenkenngrößen.',
    sections: [
      {
        heading: 'Erwartungswert, Varianz & lineare Transformation',
        body:
          'Eine Zufallsgröße $X$ besitzt die Wahrscheinlichkeitsverteilung $P(X=x_i)$ mit $\\sum P(X=x_i)=1$ und die kumulierte Verteilungsfunktion $F(x) = P(X \\le x)$. Der Erwartungswert $\\mu = E(X)$ ist der gewichtete Mittelwert; für faire Gewinnspiele gilt $E(\\text{Reingewinn}) = 0$.',
        bullets: [
          'Verschiebungssatz für die Varianz (oft schneller): $\\text{Var}(X) = E(X^2) - (E(X))^2$.',
          'Lineare Transformation $Y = aX + b$: $E(aX+b) = a\\cdot E(X) + b$, $\\text{Var}(aX+b) = a^2\\cdot\\text{Var}(X)$, $\\sigma(aX+b) = |a|\\cdot\\sigma(X)$.',
        ],
      },
      {
        heading: 'Stichprobenmittel & Stichprobenvarianz (Sachsen LK LB 7)',
        body:
          'In der beurteilenden Statistik schätzt man die unbekannten Parameter einer Grundgesamtheit aus einer Stichprobe vom Umfang $n$ mit Messwerten $x_1, \\dots, x_n$.',
        bullets: [
          'Stichprobenmittel: $\\bar{x} = \\frac{1}{n} \\sum_{i=1}^n x_i$.',
          'Empirische Stichprobenvarianz (mit Faktor $\\frac{1}{n-1}$ für Erwartungstreue): $s^2 = \\frac{1}{n-1}\\sum_{i=1}^n (x_i - \\bar{x})^2$.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Erwartungswert & faires Spiel',
        latex: '\\mu = E(X) = \\sum_{i=1}^n x_i \\cdot P(X = x_i), \\qquad \\text{Faires Spiel: } E(X_{\\text{Gewinn}}) = 0',
      },
      {
        label: 'Varianz, Verschiebungssatz & Standardabweichung',
        latex: '\\text{Var}(X) = \\sum_{i=1}^n (x_i - \\mu)^2 \\cdot P(X=x_i) = E(X^2) - \\mu^2, \\qquad \\sigma = \\sqrt{\\text{Var}(X)}',
      },
      {
        label: 'Lineare Transformation & Stichprobenschätzer (LK)',
        latex: 'E(aX+b) = aE(X)+b, \\quad \\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i, \\quad s^2 = \\frac{1}{n-1}\\sum_{i=1}^n (x_i - \\bar{x})^2',
      },
    ],
    example: {
      title: 'Gewinnspiel auf Fairness prüfen & Streuung berechnen (Teil A)',
      task: 'Bei einem Spiel zahlt man $2\\text{ €}$ Einsatz. Mit $P=\\frac{1}{4}$ gewinnt man $4\\text{ €}$, mit $P=\\frac{1}{4}$ gewinnt man $2\\text{ €}$, sonst $0\\text{ €}$. Bestimmen Sie Erwartungswert und Standardabweichung des Reingewinns $X$.',
      steps: [
        {
          title: 'Werte des Reingewinns X bestimmen',
          explanation: 'Reingewinn = Auszahlung minus $2\\text{ €}$ Einsatz:',
          math: 'x_1 = 2\\text{ €}\\;(P=\\tfrac{1}{4}), \\quad x_2 = 0\\text{ €}\\;(P=\\tfrac{1}{4}), \\quad x_3 = -2\\text{ €}\\;(P=\\tfrac{1}{2})',
        },
        {
          title: 'Erwartungswert berechnen',
          explanation: 'Summe über $x_i \\cdot P(X = x_i)$:',
          math: '\\mu = 2\\cdot\\frac{1}{4} + 0\\cdot\\frac{1}{4} + (-2)\\cdot\\frac{1}{2} = -0{,}50\\text{ €}',
        },
        {
          title: 'Varianz mit Verschiebungssatz & Standardabweichung',
          explanation: 'Mit $E(X^2) = 4\\cdot\\frac{1}{4} + 0 + 4\\cdot\\frac{1}{2} = 3$:',
          math: '\\text{Var}(X) = 3 - (-0{,}5)^2 = 2{,}75 \\implies \\sigma = \\sqrt{2{,}75} \\approx 1{,}66\\text{ €}',
        },
      ],
      result: 'Da $E(X) = -0{,}50\\text{ €} \\neq 0$, ist das Spiel nicht fair; $\\sigma \\approx 1{,}66\\text{ €}$.',
    },
    video: {
      title: 'Zufallsgrößen, Erwartungswert, Varianz & Standardabweichung',
      channel: 'simpleclub',
      duration: '08:30',
      searchQuery: 'Erwartungswert Varianz Standardabweichung Zufallsgröße simpleclub',
      url: 'https://www.youtube.com/results?search_query=Erwartungswert+Varianz+Standardabweichung+Zufallsgr%C3%B6%C3%9Fe+simpleclub',
    },
  },
  {
    id: 'sto-3',
    code: 'STO-03',
    title: 'Binomialverteilung & Bernoulli-Ketten',
    category: 'stochastik',
    level: 2,
    levelLabel: 'Standard',
    examRelevance: 'Sehr hoch (Teil A & B)',
    summary:
      'Bernoulli-Kette, Einzel- und kumulierte Wahrscheinlichkeiten, alle Intervall-Umformungen, Kenngrößen ($\\mu, \\text{Var}, \\sigma$) sowie 3-mal-mindestens-Aufgaben.',
    sections: [
      {
        heading: 'Bernoulli-Formel & alle Intervall-Umformungen',
        body:
          'Eine Zufallsgröße $X$ ist $B_{n; p}$-verteilt, wenn ein Experiment mit genau zwei Ausgängen $n$-mal unabhängig mit konstanter Trefferwahrscheinlichkeit $p$ wiederholt wird. Um GTR/CAS-Befehle (kumulierte Verteilung `binomCdf`) fehlerfrei zu nutzen, müssen alle Vergleichszeichen auf $\\le$ zurückgeführt werden.',
        bullets: [
          'Genau $k$: $P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$.',
          'Höchstens $k$: $P(X \\le k)$; Weniger als $k$: $P(X < k) = P(X \\le k - 1)$.',
          'Mindestens $k$: $P(X \\ge k) = 1 - P(X \\le k - 1)$; Mehr als $k$: $P(X > k) = 1 - P(X \\le k)$.',
          'Intervall $[a; b]$: $P(a \\le X \\le b) = P(X \\le b) - P(X \\le a - 1)$.',
        ],
      },
      {
        heading: 'Histogramme, Kenngrößen, Sigma-Regeln & 3-mal-mindestens',
        body:
          'Bei der Binomialverteilung bestimmen $n$ und $p$ die Form des Histogramms eindeutig. Für „3-mal-mindestens“-Aufgaben löst man meist nach $n$ (über $\\ln$, Relationszeichen dreht um!) oder $p$ (über $n$-te Wurzel) auf.',
        bullets: [
          'Histogramme lesen & Parameter einordnen: Maximum (höchster Balken) liegt bei $k \\approx \\mu = n\\cdot p$. Größeres $p$ verschiebt das Histogramm nach rechts ($p = 0{,}5$: streng symmetrisch; $p < 0{,}5$: linksgipflig; $p > 0{,}5$: rechtsgipflig). Größeres $n$ macht es breiter und flacher ($\\sigma$ wächst).',
          'Sigma-Umgebungen um $\\mu$: $[\\mu - 1\\sigma; \\mu + 1\\sigma] \\approx 68{,}3\\,\\%$; $\\pm 2\\sigma \\approx 95{,}4\\,\\%$; $\\pm 3\\sigma \\approx 99{,}7\\,\\%$ (gilt gut ab $\\sigma > 3$).',
          'Typ A ($n$ gesucht): $P(X \\ge 1) \\ge \\gamma \\iff 1 - (1-p)^n \\ge \\gamma \\iff (1-p)^n \\le 1 - \\gamma \\iff n \\ge \\frac{\\ln(1-\\gamma)}{\\ln(1-p)}$.',
          'Typ B ($p$ gesucht): $1 - (1-p)^n \\ge \\gamma \\iff 1 - p \\le \\sqrt[n]{1 - \\gamma} \\iff p \\ge 1 - \\sqrt[n]{1 - \\gamma}$.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Formel von Bernoulli & kumulierte Summe',
        latex: 'P(X = k) = \\binom{n}{k} \\cdot p^k \\cdot (1 - p)^{n - k}, \\qquad P(X \\le k) = \\sum_{i=0}^{k} \\binom{n}{i} p^i (1-p)^{n-i}',
      },
      {
        label: 'Erwartungswert, Varianz & Standardabweichung',
        latex: '\\mu = n \\cdot p, \\qquad \\text{Var}(X) = n \\cdot p \\cdot (1 - p), \\qquad \\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)}',
      },
      {
        label: 'Alle Intervall-Umformungen für kumulierte Tabellen / CAS',
        latex: 'P(X \\ge k) = 1 - P(X \\le k - 1), \\quad P(X > k) = 1 - P(X \\le k), \\quad P(a \\le X \\le b) = P(X \\le b) - P(X \\le a - 1)',
      },
    ],
    example: {
      title: 'Mindestens-1-Treffer-Aufgabe (3-mal-mindestens)',
      task: 'Die Trefferwahrscheinlichkeit beim Elfmeter beträgt $p = 0{,}8$. Wie viele Elfmeter müssen mindestens geschossen werden, damit mit mindestens $99\\%$ Wahrscheinlichkeit mindestens ein Treffer gelingt?',
      steps: [
        {
          title: 'Zufallsgröße und Bedingung aufstellen',
          explanation: 'Sei $X \\sim B_{n; 0{,}8}$ die Trefferanzahl. Gesucht ist minimales $n$ mit:',
          math: 'P(X \\ge 1) \\ge 0{,}99',
        },
        {
          title: 'Gegenereignis nutzen',
          explanation: 'Gegenereignis zu „mindestens $1$ Treffer“ ist „$0$ Treffer“:',
          math: '1 - P(X = 0) \\ge 0{,}99 \\iff 1 - 0{,}2^n \\ge 0{,}99 \\iff 0{,}2^n \\le 0{,}01',
        },
        {
          title: 'Logarithmieren (Vorzeichenwechsel beachten)',
          explanation: 'Division durch $\\ln(0{,}2) < 0$ kehrt das Relationszeichen um:',
          math: 'n \\cdot \\ln(0{,}2) \\le \\ln(0{,}01) \\iff n \\ge \\frac{\\ln(0{,}01)}{\\ln(0{,}2)} \\approx 2{,}86 \\implies n = 3',
        },
      ],
      result: 'Es müssen mindestens $n = 3$ Elfmeter geschossen werden.',
    },
    video: {
      title: 'Binomialverteilung, kumulierte Wahrscheinlichkeit & mindestens-Aufgaben',
      channel: 'MathemaTrick',
      duration: '13:45',
      searchQuery: 'Binomialverteilung Bernoulli mindestens Aufgabe MathemaTrick',
      url: 'https://www.youtube.com/results?search_query=Binomialverteilung+Bernoulli+mindestens+Aufgabe+MathemaTrick',
    },
  },
  {
    id: 'sto-4',
    code: 'STO-04',
    title: 'Normalverteilung, Konfidenzintervalle & Signifikanztests',
    category: 'stochastik',
    level: 3,
    levelLabel: 'Transfer',
    examRelevance: 'LK-Pflichtstoff (Teil B)',
    summary:
      'Stetige Normalverteilung (Dichte-, Verteilungsfunktion, Standardisierung, Sigma-Regeln), Moivre-Laplace (mit Stetigkeitskorrektur), Konfidenzintervalle sowie ein- und zweiseitige Hypothesentests inkl. Fehler 1. & 2. Art.',
    sections: [
      {
        heading: 'Normalverteilung, Konfidenzintervalle & Moivre-Laplace (LK)',
        body:
          'Eine normalverteilte Größe $X \\sim N(\\mu; \\sigma^2)$ ist stetig: $P(X = c) = 0$, $P(a \\le X \\le b) = \\int_a^b \\varphi_{\\mu,\\sigma}(x)\\,dx$. Für Binomialverteilungen ab $\\sigma > 3$ gilt Moivre-Laplace. Bei Konfidenzintervallen schließt man aus einer Stichproben-Häufigkeit $\\hat{p} = \\frac{k}{n}$ auf ein Vertrauensintervall für das unbekannte $p$.',
        bullets: [
          'Dichte-Eigenschaften: Maximum bei $x = \\mu$ (Wert $\\frac{1}{\\sigma\\sqrt{2\\pi}}$), Wendepunkte bei $x = \\mu \\pm \\sigma$, symmetrisch zu $x = \\mu$, Gesamtfläche $= 1$.',
          'Sigma- & Quantil-Regeln: $\\pm 1\\sigma \\approx 68{,}3\\%$, $\\pm 2\\sigma \\approx 95{,}4\\%$, $\\pm 3\\sigma \\approx 99{,}7\\%$; Quantile: $90\\% \\to z = 1{,}645$; $95\\% \\to z = 1{,}96$; $99\\% \\to z = 2{,}576$.',
          'Stetigkeitskorrektur bei Moivre-Laplace: $P(a \\le X \\le b) \\approx \\Phi\\left(\\frac{b + 0{,}5 - \\mu}{\\sigma}\\right) - \\Phi\\left(\\frac{a - 0{,}5 - \\mu}{\\sigma}\\right)$.',
          'Konfidenzintervall (Sicherheitsniveau $\\gamma$, Näherung): $\\hat{p} = \\frac{k}{n}$, Grenzen $\\hat{p} \\pm z \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$ (exakt über $|p - \\hat{p}| \\le z\\sqrt{\\frac{p(1-p)}{n}}$). Größeres $n$ macht das Intervall schmaler!',
        ],
      },
      {
        heading: 'Ein- & zweiseitige Signifikanztests, Fehler 1. & 2. Art',
        body:
          'Ein Signifikanztest prüft $H_0: p = p_0$ auf dem Signifikanzniveau $\\alpha$ (statistische Sicherheit $1 - \\alpha$). Die Entscheidungsregel trennt Stichprobenergebnisse in Annahme- und Ablehnungsbereich.',
        bullets: [
          'Linksseitiger Test ($H_1: p < p_0$): $A = \\{0; \\dots; k\\}$ mit maximalem $k$, sodass $P_{H_0}(X \\le k) \\le \\alpha$.',
          'Rechtsseitiger Test ($H_1: p > p_0$): $A = \\{k; \\dots; n\\}$ mit minimalem $k$, sodass $P_{H_0}(X \\ge k) = 1 - P_{H_0}(X \\le k-1) \\le \\alpha$.',
          'Zweiseitiger Test ($H_1: p \\neq p_0$): $A = \\{0; \\dots; k_1\\} \\cup \\{k_2; \\dots; n\\}$ mit jeweils $\\le \\frac{\\alpha}{2}$ an beiden Rändern.',
          'Fehler 1. Art ($\\alpha_{\\text{eff}} = P_{H_0}(X \\in A)$): Wahres $H_0$ fälschlich verwerfen. Fehler 2. Art ($\\beta = P_{H_1}(X \\in \\overline{A})$): Falsches $H_0$ fälschlich beibehalten.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Dichte- & Standardnormalverteilung',
        latex: '\\varphi_{\\mu,\\sigma}(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}, \\qquad P(a \\le X \\le b) = \\Phi\\left(\\frac{b-\\mu}{\\sigma}\\right) - \\Phi\\left(\\frac{a-\\mu}{\\sigma}\\right)',
      },
      {
        label: 'Konfidenzintervall für unbekanntes p (LK)',
        latex: '\\left[\\hat{p} - z\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}};\\; \\hat{p} + z\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}\\right] \\qquad (95\\%:\\; z = 1{,}96)',
      },
      {
        label: 'Sigma-Regeln & Symmetrie von Phi',
        latex: '\\Phi(-z) = 1 - \\Phi(z), \\qquad P(|X-\\mu| \\le 1{,}96\\sigma) \\approx 95\\%, \\qquad P(|X-\\mu| \\le 2\\sigma) \\approx 95{,}4\\%',
      },
      {
        label: 'Moivre-Laplace-Approximation (für sigma > 3)',
        latex: 'P_{n;p}(X \\le k) \\approx \\Phi\\left(\\frac{k + 0{,}5 - np}{\\sqrt{np(1-p)}}\\right)',
      },
      {
        label: 'Fehler 1. Art & Fehler 2. Art beim Hypothesentest',
        latex: '\\alpha_{\\text{eff}} = P_{p_0}(X \\in A) \\le \\alpha, \\qquad \\beta(p_1) = P_{p_1}(X \\notin A)',
      },
    ],
    example: {
      title: 'Linksseitiger Hypothesentest & Fehler 2. Art',
      task: 'Ein Hersteller behauptet, mindestens $80\\%$ seiner Akkus halten über $1000$ Ladezyklen ($H_0: p = 0{,}8$). Eine Prüfung vermutet weniger ($H_1: p < 0{,}8$) und testet $n = 100$ Akkus bei $\\alpha = 5\\%$. Bestimmen Sie die Entscheidungsregel und skizzieren Sie den Fehler 2. Art für $p_1 = 0{,}7$.',
      steps: [
        {
          title: 'Hypothesen und Testgröße festlegen',
          explanation: 'Testgröße $X$ = Anzahl langlebiger Akkus ($X \\sim B_{100; 0{,}8}$ unter $H_0$, $\\mu = 80$).',
          math: 'H_0: p = 0{,}8 \\quad \\text{gegen} \\quad H_1: p < 0{,}8',
        },
        {
          title: 'Kritischen Wert k ermitteln (CAS/Tabelle)',
          explanation: 'Größtes $k$ mit $P_{0{,}8}(X \\le k) \\le 0{,}05$:',
          math: 'P_{0{,}8}(X \\le 72) \\approx 0{,}0342 \\le 0{,}05, \\quad P_{0{,}8}(X \\le 73) \\approx 0{,}0558 > 0{,}05',
        },
        {
          title: 'Entscheidungsregel & Fehler 2. Art',
          explanation: 'Ablehnungsbereich $A = \\{0; \\dots; 72\\}$, Annahmebereich $\\overline{A} = \\{73; \\dots; 100\\}$. Für $p_1 = 0{,}7$ gilt:',
          math: '\\beta(0{,}7) = P_{100; 0{,}7}(X \\ge 73) = 1 - P_{100; 0{,}7}(X \\le 72) \\approx 1 - 0{,}711 = 28{,}9\\%',
        },
      ],
      result: 'Bei $\\le 72$ intakten Akkus wird $H_0$ abgelehnt ($\\alpha_{\\text{eff}} \\approx 3{,}42\\%$); Fehler 2. Art bei $p_1=0{,}7$ beträgt $\\approx 28{,}9\\%$.',
    },
    video: {
      title: 'Normalverteilung & Hypothesentests (Signifikanztest) komplett',
      channel: 'Mathe by Daniel Jung',
      duration: '14:50',
      searchQuery: 'Hypothesentest Signifikanztest Normalverteilung Daniel Jung',
      url: 'https://www.youtube.com/results?search_query=Hypothesentest+Signifikanztest+Normalverteilung+Daniel+Jung',
    },
  },
];
