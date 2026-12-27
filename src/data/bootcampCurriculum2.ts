import { BootcampLernbereich } from '../types/bootcamp';

export const BOOTCAMP_LB_4_TO_6: BootcampLernbereich[] = [
  {
    id: 'lb-4',
    code: 'LB 4',
    title: 'Binomialverteilte Zufallsgrößen',
    hoursLabel: '32 Ustd.',
    isOptional: false,
    area: 'stochastik',
    shortDescription:
      'Wahrscheinlichkeitsbegriff, Urne/Baum/Vierfeldertafel/Kombinatorik, Bayes, Unabhängigkeit, Bernoulli-Ketten, Einzel- & kumulierte Wahrscheinlichkeiten, E(X), Var(X), σ(X).',
    steps: [
      {
        id: 'lb-4-1',
        lbId: 'lb-4',
        stepCode: '4.1',
        title: 'Zugänge zum Wahrscheinlichkeitsbegriff',
        subtitle: 'Statistischer, Laplace- und axiomatischer Zugang nach Kolmogorow',
        relatedTopicId: 'sto-1',
        kurzCheck: [
          {
            id: 'kc-4-1-1',
            question: 'Welche der drei Kolmogorow-Axiome sind immer für jede Wahrscheinlichkeit $P$ erfüllt?',
            options: [
              { id: 'a', label: '$P(A)\\ge 0$, $P(\\Omega)=1$, Additivität bei disjunkten Ereignissen' },
              { id: 'b', label: 'Alle Elementarereignisse müssen gleich wahrscheinlich sein' },
            ],
            correctOptionId: 'a',
            expectedAnswer: 'Nichtnegativität, Normiertheit, Additivität disjunkter Ereignisse.',
            feedback: 'Gleichwahrscheinlichkeit gilt nur beim Laplace-Modell, nicht allgemein nach Kolmogorow!',
          },
        ],
        erklaerung: {
          kern:
            'Drei Zugänge ergänzen sich: (1) Statistisch (relative Häufigkeit stabilisiert sich für große $n$ — Gesetz der großen Zahlen), (2) Laplace ($P(A) = \\frac{|A|}{|\\Omega|}$ bei gleichwahrscheinlichen Ergebnissen), (3) Axiomatisch nach Kolmogorow (formales Fundament für alle Rechenregeln).',
          herleitung:
            'Aus den drei Axiomen folgen direkt $P(\\emptyset)=0$, $P(\\bar{A})=1-P(A)$, $0\\le P(A)\\le 1$ und der Additionssatz $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$.',
          notwendigVsHinreichend:
            'Laplace darf NUR angewendet werden, wenn Gleichwahrscheinlichkeit begründet ist (z. B. symmetrischer Würfel, nicht Reißzwecke!).',
          fehlerquellen: [
            'Relative Häufigkeit und Wahrscheinlichkeit gleichsetzen.',
            'Den Additionssatz ohne Abzug von $P(A\\cap B)$ anwenden, obwohl $A$ und $B$ nicht disjunkt sind.',
          ],
          formulas: [
            { label: 'Laplace-Regel', latex: 'P(A) = \\frac{|A|}{|\\Omega|}' },
            { label: 'Kolmogorow-Axiome', latex: 'P(A) \\ge 0,\\quad P(\\Omega) = 1,\\quad A\\cap B=\\emptyset \\implies P(A\\cup B)=P(A)+P(B)' },
            { label: 'Additionssatz', latex: 'P(A\\cup B) = P(A) + P(B) - P(A\\cap B)' },
          ],
        },
        musterbeispiel: {
          title: 'Additionssatz beim Würfelwurf',
          task: 'Ein fairer Würfel wird geworfen. $A$: gerade Zahl, $B$: Zahl $\\ge 4$. Berechne $P(A \\cup B)$.',
          steps: [
            {
              title: 'Ereignisse & Schnittmenge',
              explanation: '$A=\\{2,4,6\\}$, $B=\\{4,5,6\\}$, also $A\\cap B=\\{4,6\\}$.',
              math: 'P(A\\cup B) = \\frac{3}{6} + \\frac{3}{6} - \\frac{2}{6} = \\frac{4}{6} = \\frac{2}{3}',
            },
          ],
          result: '$P(A\\cup B) = \\frac{2}{3}$.',
        },
        drills: [
          {
            id: 'd-4-1-a',
            mode: 'ohne-hilfsmittel',
            title: 'Additionssatz & Gegenereignis',
            prompt: 'Es sei $P(A)=0{,}4$, $P(B)=0{,}5$ und $P(A\\cap B)=0{,}2$. Berechne ohne Hilfsmittel $P(A\\cup B)$ und $P(\\overline{A\\cup B})$.',
            steps: [
              {
                title: 'Additionssatz & Gegenereignis',
                explanation: 'Direkt einsetzen.',
                math: 'P(A\\cup B) = 0{,}4+0{,}5-0{,}2 = 0{,}7;\\quad P(\\overline{A\\cup B}) = 1-0{,}7 = 0{,}3',
              },
            ],
            finalAnswer: '$P(A\\cup B) = 0{,}7$ und $P(\\overline{A\\cup B}) = 0{,}3$.',
          },
          {
            id: 'd-4-1-b',
            mode: 'mit-hilfsmitteln',
            title: 'Modellwahl begründen',
            prompt: 'Begründe, warum beim Wurf eines Reißnagels kein Laplace-Zugang gilt, und wie man stattdessen eine Schätzung für $P(\\text{Spitze oben})$ gewinnt.',
            steps: [
              {
                title: 'Statistischer Zugang',
                explanation: 'Fehlende Symmetrie $\\implies$ viele unabhängige Würfe durchführen und relative Häufigkeit $h_n$ bestimmen.',
              },
            ],
            finalAnswer: 'Statistischer Zugang über große Versuchsanzahl $n$ (Gesetz der großen Zahlen).',
          },
        ],
        zusatzaufgabe: {
          id: 'z-4-1',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Disjunkte Ereignisse',
          prompt: 'Zwei disjunkte Ereignisse haben $P(A)=0{,}3$ und $P(B)=0{,}45$. Wie groß ist $P(A\\cup B)$ und $P(A\\cap B)$?',
          steps: [
            {
              title: 'Axiom III anwenden',
              explanation: 'Disjunkt bedeutet $A\\cap B = \\emptyset$.',
              math: 'P(A\\cap B) = 0,\\quad P(A\\cup B) = 0{,}3 + 0{,}45 = 0{,}75',
            },
          ],
          finalAnswer: '$P(A\\cap B)=0$, $P(A\\cup B)=0{,}75$.',
        },
      },
      {
        id: 'lb-4-2',
        lbId: 'lb-4',
        stepCode: '4.2',
        title: 'Mehrstufige Zufallsexperimente & Kombinatorik',
        subtitle: 'Urnenmodell (mit/ohne Zurücklegen), Baumdiagramm, Vierfeldertafel, Pfadregeln, Fakultät, Binomialkoeffizient & Simulation',
        relatedTopicId: 'sto-1',
        relatedQuestionIds: ['iqb-2026-sto-2-1'],
        kurzCheck: [
          {
            id: 'kc-4-2-1',
            question: 'Wie viele Möglichkeiten gibt es, $2$ aus $5$ Kugeln ohne Zurücklegen und ohne Beachtung der Reihenfolge zu ziehen?',
            options: [
              { id: 'a', label: '$\\binom{5}{2} = 10$' },
              { id: 'b', label: '$5 \\cdot 4 = 20$' },
              { id: 'c', label: '$5^2 = 25$' },
            ],
            correctOptionId: 'a',
            expectedAnswer: '$\\binom{5}{2} = 10$.',
            feedback: 'Ohne Zurücklegen, ohne Reihenfolge = Kombination = Binomialkoeffizient $\\binom{n}{k}$.',
          },
        ],
        erklaerung: {
          kern:
            'Bei mehrstufigen Zufallsexperimenten gelten die 1. Pfadregel (Produkt entlang eines Pfades) und die 2. Pfadregel (Summe über mehrere Pfade). Kombinatorische Abzählverfahren liefern $|A|$ und $|\\Omega|$ systematisch (Produktregel, Fakultät $n!$, Binomialkoeffizient $\\binom{n}{k}$).',
          herleitung:
            'Beim Ziehen von $k$ aus $n$ ohne Zurücklegen gäbe es mit Reihenfolge $\\frac{n!}{(n-k)!}$ Anordnungen; teilt man durch die $k!$ Permutationen derselben Auswahl, erhält man $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$.',
          notwendigVsHinreichend:
            'Prüfe bei jeder Urnenaufgabe explizit zwei Fragen: (1) Mit oder ohne Zurücklegen? (2) Mit oder ohne Beachtung der Reihenfolge?',
          fehlerquellen: [
            'Beim Ziehen ohne Zurücklegen vergessen, den Nenner pro Stufe um $1$ zu verringern.',
            'Den Faktor für die Anzahl der Pfade (Reihenfolgen) im Baumdiagramm vergessen.',
          ],
          formulas: [
            { label: 'Binomialkoeffizient', latex: '\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}' },
            { label: 'Ziehen ohne Zurücklegen, ohne Reihenfolge', latex: 'P(k\\text{ Treffer}) = \\frac{\\binom{M}{k}\\binom{N-M}{n-k}}{\\binom{N}{n}}' },
          ],
        },
        musterbeispiel: {
          title: 'Urne ohne Zurücklegen (2 Züge)',
          task: 'Eine Urne enthält 3 rote und 5 blaue Kugeln. Es werden 2 Kugeln ohne Zurücklegen gezogen. Berechne $P(\\text{genau 1 rote})$.',
          steps: [
            {
              title: 'Beide Pfade (rb und br)',
              explanation: '1. und 2. Pfadregel anwenden.',
              math: 'P = \\frac{3}{8}\\cdot\\frac{5}{7} + \\frac{5}{8}\\cdot\\frac{3}{7} = \\frac{30}{56} = \\frac{15}{28}',
            },
            {
              title: 'Kontrolle per Kombinatorik',
              explanation: '$\\binom{3}{1}\\binom{5}{1} / \\binom{8}{2}$.',
              math: '\\frac{3 \\cdot 5}{28} = \\frac{15}{28}',
            },
          ],
          result: '$P(\\text{genau 1 rote}) = \\frac{15}{28} \\approx 53{,}6\\,\\%$.',
        },
        drills: [
          {
            id: 'd-4-2-a',
            mode: 'ohne-hilfsmittel',
            title: 'Binomialkoeffizient & Urne',
            prompt: 'Berechne ohne Hilfsmittel $\\binom{6}{2}$ und die Wahrscheinlichkeit, aus 4 weißen und 2 schwarzen Kugeln beim 2-maligen Ziehen ohne Zurücklegen zwei schwarze Kugeln zu ziehen.',
            steps: [
              {
                title: 'Rechnung',
                explanation: '$\\binom{6}{2} = \\frac{6\\cdot 5}{2} = 15$.',
                math: 'P(ss) = \\frac{2}{6}\\cdot\\frac{1}{5} = \\frac{2}{30} = \\frac{1}{15}',
              },
            ],
            finalAnswer: '$\\binom{6}{2} = 15$ und $P(ss) = \\frac{1}{15}$.',
          },
          {
            id: 'd-4-2-b',
            mode: 'mit-hilfsmitteln',
            title: 'Lotto-Typ mit CAS',
            prompt: 'Aus 10 Bauteilen (davon 3 defekt) werden 4 zufällig ohne Zurücklegen geprüft. Berechne die Wahrscheinlichkeit, dass genau 2 defekt sind.',
            steps: [
              {
                title: 'Hypergeometrische Formel',
                explanation: 'CAS `nCr` nutzen.',
                math: 'P = \\frac{\\binom{3}{2}\\binom{7}{2}}{\\binom{10}{4}} = \\frac{3\\cdot 21}{210} = \\frac{63}{210} = 0{,}3',
              },
            ],
            finalAnswer: '$P = 0{,}3$ ($30\\,\\%$).',
          },
        ],
        zusatzaufgabe: {
          id: 'z-4-2',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Fakultät & Reihenfolgen',
          prompt: 'Wie viele verschiedene 4-stellige Codes kann man aus den Ziffern $1, 2, 3, 4$ bilden, wenn jede Ziffer genau einmal vorkommt?',
          steps: [
            {
              title: 'Permutation ohne Wiederholung',
              explanation: 'Alle 4 Ziffern anordnen.',
              math: '4! = 4\\cdot 3\\cdot 2\\cdot 1 = 24',
            },
          ],
          finalAnswer: '$24$ verschiedene Codes.',
        },
      },
      {
        id: 'lb-4-3',
        lbId: 'lb-4',
        stepCode: '4.3',
        title: 'Bedingte Wahrscheinlichkeit & Satz von Bayes',
        subtitle: 'Rechnen am Baumdiagramm (inverser Baum) und in der Vierfeldertafel',
        relatedTopicId: 'sto-1',
        relatedQuestionIds: ['q-sto-1b', 'iqb-2026-sto-2-2'],
        kurzCheck: [
          {
            id: 'kc-4-3-1',
            question: 'Was ist der Unterschied zwischen $P(A \\cap B)$ und $P_A(B)$?',
            expectedAnswer: '$P(A\\cap B)$ bezieht sich auf alle Ergebnisse ($\\Omega$); $P_A(B)$ setzt voraus, dass $A$ bereits eingetreten ist (Grundmenge schrumpft auf $A$).',
            feedback: 'Merke: $P_A(B) = \\frac{P(A\\cap B)}{P(A)}$ — der kleine Index steht immer im Nenner!',
          },
        ],
        erklaerung: {
          kern:
            'Die bedingte Wahrscheinlichkeit $P_A(B) = P(B\\mid A)$ gibt die Wahrscheinlichkeit für $B$ unter der Bedingung an, dass $A$ sicher eingetreten ist. Der Satz von Bayes kehrt die Baumrichtung um: aus $P_A(B)$ und $P(A)$ berechnet man $P_B(A)$.',
          herleitung:
            'Da $P(A\\cap B) = P(A)\\cdot P_A(B) = P(B)\\cdot P_B(A)$, folgt durch Division sofort $P_B(A) = \\frac{P(A)\\cdot P_A(B)}{P(B)}$ mit der totalen Wahrscheinlichkeit $P(B) = P(A)P_A(B) + P(\\bar{A})P_{\\bar{A}}(B)$.',
          notwendigVsHinreichend:
            'Damit $P_A(B)$ definiert ist, muss $P(A) > 0$ sein.',
          fehlerquellen: [
            '$P_A(B)$ und $P_B(A)$ verwechseln (Klassiker: medizinischer Test — „positiv wenn krank“ vs. „krank wenn positiv“!).',
            'Beim Ablesen aus der Vierfeldertafel durch $1$ statt durch die Zeilensumme $P(A)$ teilen.',
          ],
          formulas: [
            { label: 'Bedingte Wahrscheinlichkeit', latex: 'P_A(B) = \\frac{P(A\\cap B)}{P(A)}' },
            { label: 'Satz von Bayes', latex: 'P_B(A) = \\frac{P(A)\\cdot P_A(B)}{P(A)\\cdot P_A(B) + P(\\bar{A})\\cdot P_{\\bar{A}}(B)}' },
          ],
        },
        musterbeispiel: {
          title: 'Inverser Baum (Satz von Bayes)',
          task: 'Eine Krankheit haben $2\\,\\%$ der Bevölkerung ($K$). Ein Test zeigt bei Kranken zu $95\\,\\%$ positiv ($T$), bei Gesunden zu $5\\,\\%$ falsch-positiv. Berechne $P_T(K)$.',
          steps: [
            {
              title: 'Totale Wahrscheinlichkeit P(T)',
              explanation: 'Beide positiven Pfade addieren.',
              math: 'P(T) = 0{,}02\\cdot 0{,}95 + 0{,}98\\cdot 0{,}05 = 0{,}019 + 0{,}049 = 0{,}068',
            },
            {
              title: 'Bayes anwenden',
              explanation: 'Pfad „krank & positiv“ durch $P(T)$.',
              math: 'P_T(K) = \\frac{0{,}019}{0{,}068} \\approx 0{,}279 = 27{,}9\\,\\%',
            },
          ],
          result: 'Nur etwa $27{,}9\\,\\%$ der positiv Getesteten sind tatsächlich krank!',
        },
        drills: [
          {
            id: 'd-4-3-a',
            mode: 'ohne-hilfsmittel',
            title: 'Bedingte Wahrscheinlichkeit aus Vierfeldertafel',
            prompt: 'In einer Stufe sind $60\\,\\%$ Mädchen ($M$), davon fahren $25\\,\\%$ mit dem Rad ($R$). Von den Jungen fahren $50\\,\\%$ mit dem Rad. Berechne $P(R)$ und $P_R(M)$.',
            steps: [
              {
                title: 'Pfadwerte & Bayes',
                explanation: '$P(M\\cap R)=0{,}6\\cdot 0{,}25=0{,}15$, $P(\\bar{M}\\cap R)=0{,}4\\cdot 0{,}5=0{,}20$.',
                math: 'P(R) = 0{,}35,\\quad P_R(M) = \\frac{0{,}15}{0{,}35} = \\frac{3}{7}',
              },
            ],
            finalAnswer: '$P(R) = 0{,}35$ und $P_R(M) = \\frac{3}{7}$.',
            relatedQuestionId: 'q-sto-1b',
          },
          {
            id: 'd-4-3-b',
            mode: 'mit-hilfsmitteln',
            title: 'Qualitätskontrolle (Satz von Bayes)',
            prompt: 'Maschine A produziert $70\\,\\%$ (Ausschuss $3\\,\\%$), Maschine B produziert $30\\,\\%$ (Ausschuss $6\\,\\%$). Ein defektes Teil wird gezogen. Mit welcher Wahrscheinlichkeit stammt es von Maschine B?',
            steps: [
              {
                title: 'Bayes berechnen',
                explanation: '$P(D) = 0{,}7\\cdot 0{,}03 + 0{,}3\\cdot 0{,}06 = 0{,}021 + 0{,}018 = 0{,}039$.',
                math: 'P_D(B) = \\frac{0{,}018}{0{,}039} = \\frac{6}{13} \\approx 46{,}2\\,\\%',
              },
            ],
            finalAnswer: '$P_D(B) = \\frac{6}{13} \\approx 46{,}2\\,\\%$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-4-3',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Index-Check',
          prompt: 'Gegeben: $P(A)=0{,}5$, $P(B)=0{,}4$, $P(A\\cap B)=0{,}1$. Berechne $P_A(B)$ und $P_B(A)$.',
          steps: [
            {
              title: 'Beide Richtungen trennen',
              explanation: 'Jeweils durch die Bedingung teilen.',
              math: 'P_A(B) = \\frac{0{,}1}{0{,}5} = 0{,}2;\\quad P_B(A) = \\frac{0{,}1}{0{,}4} = 0{,}25',
            },
          ],
          finalAnswer: '$P_A(B)=0{,}2$, $P_B(A)=0{,}25$.',
        },
      },
      {
        id: 'lb-4-4',
        lbId: 'lb-4',
        stepCode: '4.4',
        title: 'Stochastische Unabhängigkeit & Abhängigkeit',
        subtitle: 'Prüfung für Ereignisse und Zufallsgrößen',
        relatedTopicId: 'sto-1',
        relatedQuestionIds: ['q-sto-1'],
        kurzCheck: [
          {
            id: 'kc-4-4-1',
            question: 'Sind zwei disjunkte Ereignisse $A, B$ (mit $P(A)>0, P(B)>0$) unabhängig?',
            options: [
              { id: 'a', label: 'Ja' },
              { id: 'b', label: 'Nein, sie sind maximal abhängig!' },
            ],
            correctOptionId: 'b',
            expectedAnswer: 'Nein! Denn $P(A\\cap B)=0 \\neq P(A)\\cdot P(B) > 0$.',
            feedback: 'Disjunkt bedeutet: Wenn $A$ eintritt, ist $B$ unmöglich ($P_A(B)=0$) — also extrem abhängig!',
          },
        ],
        erklaerung: {
          kern:
            'Zwei Ereignisse $A$ und $B$ heißen stochastisch unabhängig, wenn das Eintreten von $A$ die Wahrscheinlichkeit von $B$ nicht beeinflusst: $P_A(B) = P(B)$ bzw. äquivalent $P(A\\cap B) = P(A)\\cdot P(B)$.',
          herleitung:
            'Sind $A$ und $B$ unabhängig, so sind auch $A$ und $\\bar{B}$, $\\bar{A}$ und $B$ sowie $\\bar{A}$ und $\\bar{B}$ unabhängig. Zwei Zufallsgrößen $X, Y$ sind unabhängig, wenn für alle Wertepaare $(x_i, y_j)$ gilt: $P(X=x_i \\land Y=y_j) = P(X=x_i)\\cdot P(Y=y_j)$.',
          notwendigVsHinreichend:
            'Die Gleichung $P(A\\cap B) = P(A)\\cdot P(B)$ ist notwendig UND hinreichend. Nachweis immer rechnerisch führen, nicht aus dem Bauch heraus!',
          fehlerquellen: [
            'Unabhängigkeit mit Unvereinbarkeit (Disjunktheit) verwechseln.',
            'Rundungsfehler als „fast unabhängig“ akzeptieren — bei exakten Werten gilt exakte Gleichheit.',
          ],
          formulas: [
            { label: 'Unabhängigkeitskriterium (Ereignisse)', latex: 'P(A\\cap B) = P(A)\\cdot P(B) \\iff P_A(B) = P(B)' },
          ],
        },
        musterbeispiel: {
          title: 'Unabhängigkeit rechnerisch prüfen',
          task: 'Es sei $P(A)=0{,}4$, $P(B)=0{,}5$, $P(A\\cap B)=0{,}2$. Sind $A$ und $B$ unabhängig?',
          steps: [
            {
              title: 'Produkt mit Schnittmenge vergleichen',
              explanation: '$P(A)\\cdot P(B)$ berechnen.',
              math: 'P(A)\\cdot P(B) = 0{,}4\\cdot 0{,}5 = 0{,}2 = P(A\\cap B)',
            },
          ],
          result: 'Ja, $A$ und $B$ sind stochastisch unabhängig.',
        },
        drills: [
          {
            id: 'd-4-4-a',
            mode: 'ohne-hilfsmittel',
            title: 'Unabhängigkeit am Würfel prüfen',
            prompt: 'Ein fairer Würfel wird geworfen. $A$: „gerade Zahl“, $B$: „durch 3 teilbar“. Prüfe rechnerisch auf Unabhängigkeit.',
            steps: [
              {
                title: 'Wahrscheinlichkeiten vergleichen',
                explanation: '$P(A)=\\frac{3}{6}=\\frac{1}{2}$, $P(B)=\\frac{2}{6}=\\frac{1}{3}$, $A\\cap B=\\{6\\} \\implies P(A\\cap B)=\\frac{1}{6}$.',
                math: '\\frac{1}{2}\\cdot\\frac{1}{3} = \\frac{1}{6} = P(A\\cap B)',
              },
            ],
            finalAnswer: 'Ja, $A$ und $B$ sind stochastisch unabhängig.',
            relatedQuestionId: 'q-sto-1',
          },
          {
            id: 'd-4-4-b',
            mode: 'mit-hilfsmitteln',
            title: 'Parameter für Unabhängigkeit bestimmen',
            prompt: 'In einer Vierfeldertafel gilt $P(A)=0{,}3$, $P(B)=0{,}8$ und $P(A\\cap B)=x$. Bestimme $x$, sodass $A$ und $B$ unabhängig sind, und ergänze $P(\\bar{A}\\cap \\bar{B})$.',
            steps: [
              {
                title: 'Rechnung',
                explanation: '$x = 0{,}3\\cdot 0{,}8 = 0{,}24$. Zudem $P(\\bar{A})=0{,}7$ und $P(\\bar{B})=0{,}2$.',
                math: 'P(\\bar{A}\\cap \\bar{B}) = 0{,}7\\cdot 0{,}2 = 0{,}14',
              },
            ],
            finalAnswer: '$x = 0{,}24$, $P(\\bar{A}\\cap\\bar{B}) = 0{,}14$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-4-4',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Abhängigkeit beweisen',
          prompt: 'Zeige für $P(A)=0{,}5$, $P(B)=0{,}5$, $P(A\\cap B)=0{,}3$, dass $A$ und $B$ abhängig sind.',
          steps: [
            {
              title: 'Kriterium verletzt',
              explanation: '$P(A)\\cdot P(B) = 0{,}25 \\neq 0{,}3$.',
              math: '0{,}25 \\neq 0{,}3 \\implies \\text{stochastisch abhängig}',
            },
          ],
          finalAnswer: 'Abhängig, da $P(A)\\cdot P(B) = 0{,}25 \\neq 0{,}3$.',
        },
      },
      {
        id: 'lb-4-5',
        lbId: 'lb-4',
        stepCode: '4.5',
        title: 'Bernoulli-Experiment und Bernoulli-Kette',
        subtitle: 'Kriterien für die Anwendbarkeit der Binomialverteilung',
        relatedTopicId: 'sto-3',
        kurzCheck: [
          {
            id: 'kc-4-5-1',
            question: 'Welche 3 Kriterien muss ein Zufallsversuch erfüllen, damit eine Bernoulli-Kette der Länge $n$ vorliegt?',
            expectedAnswer: '1) Genau 2 mögliche Ausgänge (Treffer/Niete), 2) genau $n$-malige Wiederholung, 3) stochastisch unabhängig (konstante Trefferwahrscheinlichkeit $p$).',
            feedback: 'Beim Ziehen OHNE Zurücklegen ändert sich $p$ — es liegt KEINE exakte Bernoulli-Kette vor!',
          },
        ],
        erklaerung: {
          kern:
            'Ein Bernoulli-Experiment hat genau zwei Ausgänge: Treffer (Wahrscheinlichkeit $p$) und Niete ($q = 1 - p$). Wird es $n$-mal unabhängig voneinander wiederholt, entsteht eine Bernoulli-Kette der Länge $n$. Die Zufallsgröße $X =$ „Anzahl der Treffer“ heißt dann binomialverteilt: $X \\sim B_{n;p}$.',
          herleitung:
            'In großen Grundgesamtheiten (Faustregel: Stichprobe $n < 5\\,\\%$ der Gesamtpopulation $N$) darf das Ziehen ohne Zurücklegen näherungsweise als Bernoulli-Kette modelliert werden.',
          notwendigVsHinreichend:
            'In jeder LK-Aufgabe musst du die Modellierung mit $B_{n;p}$ explizit begründen (unabhängig, konstantes $p$, binärer Ausgang).',
          fehlerquellen: [
            'Eine Aufgabe ohne Zurücklegen bei kleiner Urne (z. B. 10 Kugeln) fälschlich als binomialverteilt ansetzen.',
          ],
          formulas: [
            { label: 'Kurznotation', latex: 'X \\sim B_{n;p},\\quad q = 1 - p' },
          ],
        },
        musterbeispiel: {
          title: 'Prüfen auf Bernoulli-Kette',
          task: 'Prüfe, ob eine Bernoulli-Kette vorliegt: (a) 10-maliges Würfeln, Treffer = „6“. (b) 3-maliges Ziehen ohne Zurücklegen aus 8 Kugeln (3 rot), Treffer = „rot“.',
          steps: [
            {
              title: 'Beide Fälle prüfen',
              explanation: 'In (a) bleibt $p=\\frac{1}{6}$ konstant und Würfe sind unabhängig. In (b) ändert sich $p$ nach jedem Zug.',
            },
          ],
          result: '(a) Ja: $B_{10;\\,\\frac{1}{6}}$. (b) Nein: keine Bernoulli-Kette (hypergeometrisch).',
        },
        drills: [
          {
            id: 'd-4-5-a',
            mode: 'ohne-hilfsmittel',
            title: 'Parameter $n$ und $p$ identifizieren',
            prompt: 'Eine faire Münze wird 12-mal geworfen. $X$ zählt die Anzahl der geworfenen Köpfe. Begründe die Bernoulli-Kette und gib $n$, $p$, $q$ an.',
            steps: [
              {
                title: 'Kriterien & Parameter',
                explanation: 'Zwei Ausgänge (Kopf/Zahl), 12 unabhängige Würfe, konstantes $p=0{,}5$.',
                math: 'X \\sim B_{12;\\,0{,}5},\\quad n=12,\\; p=0{,}5,\\; q=0{,}5',
              },
            ],
            finalAnswer: '$X \\sim B_{12;\\,0{,}5}$.',
          },
          {
            id: 'd-4-5-b',
            mode: 'mit-hilfsmitteln',
            title: 'Modellierungskritik (5-%-Regel)',
            prompt: 'Aus einer Lieferung von 5000 Schrauben ($2\\,\\%$ defekt) werden 100 ohne Zurücklegen geprüft. Begründe, warum man trotzdem mit $B_{100;\\,0{,}02}$ rechnen darf.',
            steps: [
              {
                title: 'Stichprobenanteil prüfen',
                explanation: '$\\frac{100}{5000} = 2\\,\\% < 5\\,\\% \\implies$ $p$ ändert sich praktisch nicht.',
              },
            ],
            finalAnswer: 'Näherungsweise Bernoulli-Kette zulässig ($n/N = 2\\,\\% < 5\\,\\%$).',
          },
        ],
        zusatzaufgabe: {
          id: 'z-4-5',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Nicht-Bernoulli erkennen',
          prompt: 'Warum ist „Anzahl der Versuche bis zum ersten Treffer“ KEINE binomialverteilte Zufallsgröße?',
          steps: [
            {
              title: 'Fehlende feste Kettenlänge',
              explanation: 'Bei der Binomialverteilung ist $n$ fest vorgegeben und die Trefferzahl ist zufällig — nicht umgekehrt.',
            },
          ],
          finalAnswer: 'Weil die Anzahl der Durchführungen $n$ nicht fest vorgegeben ist.',
        },
      },
      {
        id: 'lb-4-6',
        lbId: 'lb-4',
        stepCode: '4.6',
        title: 'Einzel- & kumulierte Wahrscheinlichkeit',
        subtitle: 'Herleitung der Bernoulli-Formel sowie Rechnen mit dem Summensymbol und Gegenereignis',
        relatedTopicId: 'sto-3',
        relatedQuestionIds: ['q-sto-3', 'q-sto-4'],
        kurzCheck: [
          {
            id: 'kc-4-6-1',
            question: 'Wie schreibst du $P(X \\ge 3)$ mithilfe der kumulierten Verteilungsfunktion $P(X \\le k)$ um?',
            options: [
              { id: 'a', label: '$1 - P(X \\le 3)$' },
              { id: 'b', label: '$1 - P(X \\le 2)$' },
            ],
            correctOptionId: 'b',
            expectedAnswer: '$1 - P(X \\le 2)$.',
            feedback: 'Das Ereignis „mindestens 3“ schließt 3 ein — das Gegenereignis ist also „höchstens 2“!',
          },
        ],
        erklaerung: {
          kern:
            'Die Bernoulli-Formel berechnet die Wahrscheinlichkeit für genau $k$ Treffer in $n$ Versuchen. Für Intervalle nutzt man die kumulierte Wahrscheinlichkeit mit dem Summensymbol $\\sum$ (oder CAS `binomCdf`).',
          herleitung:
            'Ein bestimmter Pfad mit genau $k$ Treffern und $n-k$ Nieten hat nach der 1. Pfadregel die Wahrscheinlichkeit $p^k(1-p)^{n-k}$. Es gibt genau $\\binom{n}{k}$ Möglichkeiten, die $k$ Treffer auf die $n$ Plätze zu verteilen. Nach der 2. Pfadregel multipliziert man beide Faktoren.',
          notwendigVsHinreichend:
            'Achte auf die strengen vs. schwachen Ungleichheitszeichen: $P(a \\le X \\le b) = P(X \\le b) - P(X \\le a - 1)$ und $P(X > k) = 1 - P(X \\le k)$.',
          fehlerquellen: [
            'Off-by-one-Fehler bei „mindestens“, „mehr als“, „weniger als“!',
            'Bei „mindestens einmal“ das Gegenereignis $1 - (1-p)^n$ nicht nutzen.',
          ],
          formulas: [
            { label: 'Bernoulli-Formel', latex: 'P(X = k) = \\binom{n}{k}\\cdot p^k \\cdot (1-p)^{n-k}' },
            { label: 'Kumulierte Wahrscheinlichkeit', latex: 'P(X \\le k) = \\sum_{i=0}^{k} \\binom{n}{i} p^i (1-p)^{n-i}' },
          ],
        },
        musterbeispiel: {
          title: '3-mal-mindestens-Aufgabe (ohne/mit CAS)',
          task: 'Wie oft muss man einen fairen Würfel mindestens werfen, damit mit mindestens $90\\,\\%$ Wahrscheinlichkeit mindestens eine „6“ fällt?',
          steps: [
            {
              title: 'Gegenereignis ansetzen',
              explanation: '$P(X \\ge 1) = 1 - P(X = 0) \\ge 0{,}9$.',
              math: '1 - \\left(\\frac{5}{6}\\right)^n \\ge 0{,}9 \\iff \\left(\\frac{5}{6}\\right)^n \\le 0{,}1',
            },
            {
              title: 'Logarithmieren (Vorzeichenwechsel!)',
              explanation: '$\\ln(\\frac{5}{6}) < 0$ dreht das Relationszeichen um.',
              math: 'n \\ge \\frac{\\ln(0{,}1)}{\\ln(5/6)} \\approx 12{,}63 \\implies n_{\\min} = 13',
            },
          ],
          result: 'Man muss mindestens $13$-mal würfeln.',
        },
        drills: [
          {
            id: 'd-4-6-a',
            mode: 'ohne-hilfsmittel',
            title: 'Bernoulli-Formel per Hand',
            prompt: 'Ein fairer Würfel wird $4$-mal geworfen. Berechne ohne Hilfsmittel $P(X = 2)$ für $X =$ Anzahl der geworfenen Sechsen.',
            steps: [
              {
                title: 'Einsetzen',
                explanation: '$\\binom{4}{2} = 6$, $p = \\frac{1}{6}$, $q = \\frac{5}{6}$.',
                math: 'P(X=2) = 6\\cdot\\left(\\frac{1}{6}\\right)^2\\cdot\\left(\\frac{5}{6}\\right)^2 = \\frac{25}{216}',
              },
            ],
            finalAnswer: '$P(X = 2) = \\frac{25}{216}$.',
            relatedQuestionId: 'q-sto-3',
          },
          {
            id: 'd-4-6-b',
            mode: 'mit-hilfsmitteln',
            title: 'Intervall & Mindest-n (CAS)',
            prompt: 'Es gilt $X \\sim B_{50;\\,0{,}2}$. Berechne mit CAS $P(8 \\le X \\le 12)$ und $P(X > 15)$.',
            steps: [
              {
                title: 'CAS binomCdf',
                explanation: '$P(X\\le 12) - P(X\\le 7)$ und $1 - P(X\\le 15)$.',
                math: 'P(8\\le X\\le 12) \\approx 0{,}622,\\quad P(X > 15) \\approx 0{,}0308',
              },
            ],
            finalAnswer: '$P(8\\le X\\le 12) \\approx 62{,}2\\,\\%$ und $P(X > 15) \\approx 3{,}1\\,\\%$.',
            relatedQuestionId: 'q-sto-4',
          },
        ],
        zusatzaufgabe: {
          id: 'z-4-6',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Ungleichheits-Übersetzung',
          prompt: 'Schreibe $P(4 < X \\le 9)$ als Differenz zweier $P(X \\le k)$-Terme.',
          steps: [
            {
              title: 'Grenzen genau prüfen',
              explanation: '$4 < X \\le 9$ bedeutet $X \\in \\{5,6,7,8,9\\}$.',
              math: 'P(4 < X \\le 9) = P(X \\le 9) - P(X \\le 4)',
            },
          ],
          finalAnswer: '$P(X \\le 9) - P(X \\le 4)$.',
        },
      },
      {
        id: 'lb-4-7',
        lbId: 'lb-4',
        stepCode: '4.7',
        title: 'Erwartungswert, Varianz & Standardabweichung',
        subtitle: 'Kenngrößen diskreter und speziell binomialverteilter Zufallsgrößen',
        relatedTopicId: 'sto-2',
        relatedQuestionIds: ['q-sto-2', 'q-sto-2b', 'iqb-2026-sto-2-3'],
        kurzCheck: [
          {
            id: 'kc-4-7-1',
            question: 'Wie lauten die Kurzformeln für $E(X)$ und $\\sigma(X)$ bei $X \\sim B_{n;p}$?',
            expectedAnswer: '$\\mu = E(X) = n\\cdot p$ und $\\sigma = \\sqrt{n\\cdot p\\cdot (1-p)}$.',
            feedback: 'Die Varianz ist $\\operatorname{Var}(X) = n\\cdot p\\cdot(1-p)$, die Standardabweichung die Wurzel daraus!',
          },
        ],
        erklaerung: {
          kern:
            'Für allgemeine diskrete Zufallsgrößen berechnet man $E(X)=\\sum x_i P(X=x_i)$ und $\\operatorname{Var}(X)=\\sum (x_i-\\mu)^2 P(X=x_i)$. Für binomialverteilte Größen vereinfacht sich das zu den kompakten Formeln $\\mu = np$ und $\\sigma = \\sqrt{np(1-p)}$.',
          herleitung:
            'Durch die Linearität des Erwartungswerts gilt für $n$ Bernoulli-Variablen $X = X_1 + \\dots + X_n$: $E(X) = n\\cdot E(X_1) = np$ und wegen Unabhängigkeit $\\operatorname{Var}(X) = n\\cdot \\operatorname{Var}(X_1) = np(1-p)$.',
          notwendigVsHinreichend:
            'Die Kurzformeln $\\mu = np$ und $\\sigma = \\sqrt{np(1-p)}$ gelten NUR bei einer Binomialverteilung!',
          fehlerquellen: [
            'Varianz $\\sigma^2$ und Standardabweichung $\\sigma$ verwechseln.',
            'Bei linearen Transformationen $Y = aX + b$: $E(Y) = aE(X) + b$, aber $\\operatorname{Var}(Y) = a^2\\operatorname{Var}(X)$ (Verschiebung $+b$ ändert die Streuung nicht!).',
          ],
          formulas: [
            { label: 'Allgemeine diskrete Zufallsgröße', latex: 'E(X)=\\sum x_i p_i,\\quad \\operatorname{Var}(X)=\\sum (x_i-\\mu)^2 p_i' },
            { label: 'Binomialverteilung $B_{n;p}$', latex: '\\mu = np,\\quad \\sigma^2 = np(1-p),\\quad \\sigma = \\sqrt{np(1-p)}' },
          ],
        },
        musterbeispiel: {
          title: 'Kenngrößen für B(100; 0,2)',
          task: 'Berechne Erwartungswert, Varianz und Standardabweichung für $X \\sim B_{100;\\,0{,}2}$.',
          steps: [
            {
              title: 'Formeln anwenden',
              explanation: '$n=100$, $p=0{,}2$, $1-p=0{,}8$.',
              math: '\\mu = 100\\cdot 0{,}2 = 20,\\quad \\sigma^2 = 20\\cdot 0{,}8 = 16,\\quad \\sigma = \\sqrt{16} = 4',
            },
          ],
          result: '$\\mu = 20$, $\\operatorname{Var}(X) = 16$, $\\sigma = 4$.',
        },
        drills: [
          {
            id: 'd-4-7-a',
            mode: 'ohne-hilfsmittel',
            title: 'Allgemeine Verteilung & faires Spiel',
            prompt: 'Ein Spiel kostet $2\\,\\text{€}$. Mit $p=0{,}25$ gewinnt man $6\\,\\text{€}$, sonst $0\\,\\text{€}$. Berechne den erwarteten Reingewinn $E(G)$ und entscheide, ob das Spiel fair ist.',
            steps: [
              {
                title: 'Erwartungswert des Reingewinns',
                explanation: 'Reingewinne: $+4\\,\\text{€}$ (0,25) und $-2\\,\\text{€}$ (0,75).',
                math: 'E(G) = 4\\cdot 0{,}25 + (-2)\\cdot 0{,}75 = 1 - 1{,}5 = -0{,}5\\,\\text{€}',
              },
            ],
            finalAnswer: '$E(G) = -0{,}50\\,\\text{€}$ — nicht fair (zuungunsten des Spielers).',
            relatedQuestionId: 'q-sto-2',
          },
          {
            id: 'd-4-7-b',
            mode: 'mit-hilfsmitteln',
            title: 'n und p aus μ und σ bestimmen',
            prompt: 'Eine binomialverteilte Zufallsgröße hat $\\mu = 30$ und $\\sigma = 5$. Bestimme die Parameter $n$ und $p$.',
            steps: [
              {
                title: 'Quotient σ²/μ = 1 - p',
                explanation: '$\\sigma^2 = 25$.',
                math: '1 - p = \\frac{25}{30} = \\frac{5}{6} \\implies p = \\frac{1}{6},\\quad n = \\frac{30}{1/6} = 180',
              },
            ],
            finalAnswer: '$n = 180$ und $p = \\frac{1}{6}$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-4-7',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Lineare Transformation',
          prompt: 'Gegeben $E(X)=5$ und $\\operatorname{Var}(X)=4$. Berechne $E(3X-2)$ und $\\operatorname{Var}(3X-2)$.',
          steps: [
            {
              title: 'Transformationsregeln',
              explanation: '$E(aX+b)=aE(X)+b$, $\\operatorname{Var}(aX+b)=a^2\\operatorname{Var}(X)$.',
              math: 'E(3X-2) = 13,\\quad \\operatorname{Var}(3X-2) = 9\\cdot 4 = 36',
            },
          ],
          finalAnswer: '$E(3X-2)=13$, $\\operatorname{Var}(3X-2)=36$.',
        },
      },
    ],
  },
  {
    id: 'lb-5',
    code: 'LB 5',
    title: 'Integralrechnung',
    hoursLabel: '33 Ustd.',
    isOptional: false,
    area: 'analysis',
    shortDescription:
      'Stammfunktion & unbestimmtes Integral, hilfsmittelfreie & CAS-Integration, bestimmtes Integral, HDI, Flächeninhalte & Rotationskörper.',
    steps: [
      {
        id: 'lb-5-1',
        lbId: 'lb-5',
        stepCode: '5.1',
        title: 'Stammfunktion und unbestimmtes Integral',
        subtitle: 'Menge aller Stammfunktionen $\\int f(x)\\,dx = F(x) + C$ und graphisches Integrieren',
        relatedTopicId: 'ana-4',
        kurzCheck: [
          {
            id: 'kc-5-1-1',
            question: 'Was ist der Unterschied zwischen „eine Stammfunktion“ und „das unbestimmte Integral“?',
            expectedAnswer: 'Eine Stammfunktion ist ein konkretes $F(x)$ mit $F\'=f$; das unbestimmte Integral $\\int f(x)\\,dx = F(x)+C$ ist die Menge aller Stammfunktionen.',
            feedback: 'Wichtig im LK: Ohne $+C$ ist das unbestimmte Integral formal unvollständig!',
          },
        ],
        erklaerung: {
          kern:
            'Eine Funktion $F$ heißt Stammfunktion von $f$ auf einem Intervall $I$, wenn $F\'(x) = f(x)$ für alle $x\\in I$. Zwei Stammfunktionen unterscheiden sich auf einem Intervall nur um eine additive Konstante $C \\in \\mathbb{R}$.',
          herleitung:
            'Graphisch bedeutet $F\' = f$: Nullstellen von $f$ mit VZW liefern Extremstellen von $F$; positive Abschnitte von $f$ liefern steigende Bereiche von $F$; Extrema von $f$ liefern Wendepunkte von $F$.',
          notwendigVsHinreichend:
            'Die Integrationsprobe $F\'(x) = f(x)$ ist stets notwendig und hinreichend zur Verifikation einer Stammfunktion.',
          fehlerquellen: [
            'Differentialsymbol $dx$ beim Integral weglassen.',
            'Additive Konstante $+C$ beim unbestimmten Integral vergessen.',
          ],
          formulas: [
            { label: 'Unbestimmtes Integral', latex: '\\int f(x)\\,dx = F(x) + C \\iff F\'(x) = f(x)' },
            { label: 'Linearität', latex: '\\int (a\\,f(x) + b\\,g(x))\\,dx = a\\int f(x)\\,dx + b\\int g(x)\\,dx' },
          ],
        },
        musterbeispiel: {
          title: 'Stammfunktion mit Punktbedingung',
          task: 'Bestimme das unbestimmte Integral $\\int (3x^2 - 4x + 1)\\,dx$ und diejenige Stammfunktion durch $P(1\\mid 5)$.',
          steps: [
            {
              title: 'Unbestimmtes Integral',
              explanation: 'Gliedweise integrieren.',
              math: '\\int (3x^2 - 4x + 1)\\,dx = x^3 - 2x^2 + x + C',
            },
            {
              title: 'C bestimmen',
              explanation: '$F(1) = 1 - 2 + 1 + C = 5 \\implies C = 5$.',
              math: 'F(x) = x^3 - 2x^2 + x + 5',
            },
          ],
          result: '$F(x) = x^3 - 2x^2 + x + 5$.',
        },
        drills: [
          {
            id: 'd-5-1-a',
            mode: 'ohne-hilfsmittel',
            title: 'Stammfunktion & Probe',
            prompt: 'Bestimme ohne Hilfsmittel $\\int (4x^3 + 6x - 2)\\,dx$ und weise die Richtigkeit durch Ableiten nach.',
            steps: [
              {
                title: 'Integration & Probe',
                explanation: 'Summenregel.',
                math: 'F(x) = x^4 + 3x^2 - 2x + C,\\quad F\'(x) = 4x^3 + 6x - 2\\;\\checkmark',
              },
            ],
            finalAnswer: '$x^4 + 3x^2 - 2x + C$.',
          },
          {
            id: 'd-5-1-b',
            mode: 'mit-hilfsmitteln',
            title: 'Graphisches Integrieren',
            prompt: 'Beschreibe für $f(x) = x^2 - 1$, wo jede Stammfunktion $F$ lokale Extrema und wo sie ihren Wendepunkt hat.',
            steps: [
              {
                title: 'Zusammenhang F ↔ f',
                explanation: 'Nullstellen von $f$ bei $x=-1$ (VZW $+\\to -$) und $x=1$ (VZW $-\\to +$). Tiefpunkt von $f$ bei $x=0$.',
              },
            ],
            finalAnswer: 'Hochpunkt bei $x=-1$, Tiefpunkt bei $x=1$, Wendepunkt bei $x=0$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-5-1',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Eindeutigkeit bis auf Konstante',
          prompt: 'Gib zwei verschiedene Stammfunktionen von $f(x) = 2x + 5$ an und begründe, warum beide gültig sind.',
          steps: [
            {
              title: 'Beispiel',
              explanation: 'Konstanten fallen beim Ableiten weg.',
              math: 'F_1(x)=x^2+5x,\\; F_2(x)=x^2+5x-17 \\implies F_1\'=F_2\'=2x+5',
            },
          ],
          finalAnswer: 'Z. B. $x^2+5x$ und $x^2+5x-17$ (Ableitung identisch).',
        },
      },
      {
        id: 'lb-5-2',
        lbId: 'lb-5',
        stepCode: '5.2',
        title: 'Integrale ohne & mit Hilfsmitteln',
        subtitle: 'Potenzen (rational), lineare Substitution, $e^x$, $\\frac{1}{x}$, $\\sin x$ sowie CAS für Verkettungen/Verknüpfungen',
        relatedTopicId: 'ana-4',
        relatedQuestionIds: ['ana-5-q3'],
        kurzCheck: [
          {
            id: 'kc-5-2-1',
            question: 'Was gilt für $\\int e^{2x+1}\\,dx$ (lineare Substitution)?',
            options: [
              { id: 'a', label: '$2e^{2x+1} + C$' },
              { id: 'b', label: '$\\frac{1}{2}e^{2x+1} + C$' },
            ],
            correctOptionId: 'b',
            expectedAnswer: '$\\frac{1}{2}e^{2x+1} + C$.',
            feedback: 'Beim Integrieren einer linearen Verkettung $f(ax+b)$ wird durch die innere Ableitung $a$ GETEILT (nicht multipliziert)!',
          },
        ],
        erklaerung: {
          kern:
            'Ohne Hilfsmittel sicher integrieren: ganzrationale Funktionen, Potenzen mit rationalen Exponenten, lineare Substitution $\\int f(ax+b)\\,dx = \\frac{1}{a}F(ax+b)+C$, sowie $e^x$, $\\frac{1}{x}$ ($\\to \\ln|x|$) und $\\sin x$ ($\\to -\\cos x$). Für komplexe Verkettungen/Verknüpfungen steht das CAS bereit.',
          herleitung:
            'Probe zur linearen Substitution: $\\left(\\frac{1}{a}F(ax+b)\\right)\' = \\frac{1}{a}\\cdot F\'(ax+b)\\cdot a = f(ax+b)$.',
          notwendigVsHinreichend:
            'Lineare Substitution funktioniert NUR, wenn die innere Funktion linear ist ($ax+b$, mit $a\\neq 0$)!',
          fehlerquellen: [
            'Bei $\\int \\sin x\\,dx = -\\cos x + C$ das Minuszeichen vergessen.',
            'Lineare Substitution fälschlich auf $e^{x^2}$ anwenden (hier ist die innere Funktion nicht linear!).',
            'Bei $\\int \\frac{1}{x}\\,dx$ die Betragsstriche vergessen (für $x < 0$ wichtig!).',
          ],
          formulas: [
            { label: 'Grundintegrale', latex: '\\int e^x\\,dx = e^x+C,\\quad \\int \\frac{1}{x}\\,dx = \\ln|x|+C,\\quad \\int \\sin x\\,dx = -\\cos x+C' },
            { label: 'Lineare Substitution', latex: '\\int f(ax+b)\\,dx = \\frac{1}{a}F(ax+b) + C\\;(a\\neq 0)' },
          ],
        },
        musterbeispiel: {
          title: 'Lineare Substitution & Potenzen',
          task: 'Berechne $\\int \\bigl(e^{-3x} + \\sin(2x) + \\frac{1}{x}\\bigr)\\,dx$.',
          steps: [
            {
              title: 'Gliedweise integrieren',
              explanation: 'Durch innere Ableitungen $-3$ bzw. $2$ teilen.',
              math: '-\\frac{1}{3}e^{-3x} - \\frac{1}{2}\\cos(2x) + \\ln|x| + C',
            },
          ],
          result: '$-\\frac{1}{3}e^{-3x} - \\frac{1}{2}\\cos(2x) + \\ln|x| + C$.',
        },
        drills: [
          {
            id: 'd-5-2-a',
            mode: 'ohne-hilfsmittel',
            title: 'Hilfsmittelfreie Integration',
            prompt: 'Ermittle ohne Hilfsmittel:\na) $\\int (2x - 1)^3\\,dx$\nb) $\\int \\left(\\sqrt{x} - 3e^{4x}\\right)\\,dx$',
            steps: [
              {
                title: 'a) Lineare Substitution',
                explanation: 'Exponent $3 \\to 4$, durch $4$ und durch innere Ableitung $2$ teilen.',
                math: '\\frac{1}{8}(2x-1)^4 + C',
              },
              {
                title: 'b) Potenz & e-Funktion',
                explanation: '$\\sqrt{x} = x^{1/2}$.',
                math: '\\frac{2}{3}x^{3/2} - \\frac{3}{4}e^{4x} + C',
              },
            ],
            finalAnswer: 'a) $\\frac{1}{8}(2x-1)^4 + C$, b) $\\frac{2}{3}x^{3/2} - \\frac{3}{4}e^{4x} + C$.',
          },
          {
            id: 'd-5-2-b',
            mode: 'mit-hilfsmitteln',
            title: 'CAS-Integration einer Produktfunktion',
            prompt: 'Ermittle mit CAS eine Stammfunktion von $f(x) = x \\cdot e^x$ und bestätige sie durch Ableiten per Produktregel.',
            steps: [
              {
                title: 'Stammfunktion & Probe',
                explanation: 'CAS liefert $(x-1)e^x$. Ableiten: $1\\cdot e^x + (x-1)e^x = x\\cdot e^x$.',
                math: '\\int x\\,e^x\\,dx = (x - 1)e^x + C',
              },
            ],
            finalAnswer: '$F(x) = (x - 1)e^x + C$.',
            relatedQuestionId: 'ana-5-q3',
          },
        ],
        zusatzaufgabe: {
          id: 'z-5-2',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Vorzeichen bei sin/cos',
          prompt: 'Berechne $\\int (2\\sin(x) + e^{-x})\\,dx$ und mache die Ableitungsprobe.',
          steps: [
            {
              title: 'Integrieren',
              explanation: '$\\int \\sin x = -\\cos x$ und $\\int e^{-x} = -e^{-x}$.',
              math: '-2\\cos(x) - e^{-x} + C',
            },
          ],
          finalAnswer: '$-2\\cos(x) - e^{-x} + C$.',
        },
      },
      {
        id: 'lb-5-3',
        lbId: 'lb-5',
        stepCode: '5.3',
        title: 'Bestimmtes Integral & seine Eigenschaften',
        subtitle: 'Rekonstruierter Bestand, orientierter Flächeninhalt, physikalische Größen & Rechenregeln',
        relatedTopicId: 'ana-4',
        relatedQuestionIds: ['q-ana-4b'],
        kurzCheck: [
          {
            id: 'kc-5-3-1',
            question: 'Was bedeutet ein negatives bestimmtes Integral $\\int_a^b f(x)\\,dx < 0$?',
            expectedAnswer: 'Die Flächenanteile unterhalb der $x$-Achse überwiegen (bzw. bei Änderungsraten: der Bestand nimmt netto ab).',
            feedback: 'Das bestimmte Integral liefert die orientierte Flächenbilanz, NICHT automatisch den geometrischen Flächeninhalt!',
          },
        ],
        erklaerung: {
          kern:
            'Das bestimmte Integral $\\int_a^b f(x)\\,dx$ ist der Grenzwert von Ober- und Untersummen (Riemann-Summe). In Sachaufgaben rekonstruiert es den Gesamtbestand aus einer Änderungsrate (z. B. Geschwindigkeit $\\to$ Weg, Zuflussrate $\\to$ Wasservolumen).',
          herleitung:
            'Rechenregeln: Vertauschen der Grenzen kehrt das Vorzeichen um ($\\int_b^a = -\\int_a^b$); gleiche Grenzen ergeben $0$; Intervalladditivität ($\\int_a^c + \\int_c^b = \\int_a^b$); Mittelwert einer Funktion: $\\bar{m} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$.',
          notwendigVsHinreichend:
            'Bei „Bestand zur Zeit $t$“ den Anfangsbestand $B(0)$ addieren: $B(t) = B(0) + \\int_0^t r(s)\\,ds$!',
          fehlerquellen: [
            'Den Anfangsbestand $B(0)$ vergessen.',
            'Bei einer punktsymmetrischen Funktion $\\int_{-a}^a f(x)\\,dx = 0$ fälschlich als Flächeninhalt $0$ interpretieren.',
          ],
          formulas: [
            { label: 'Intervalladditivität & Umkehrung', latex: '\\int_a^b f = -\\int_b^a f,\\qquad \\int_a^c f + \\int_c^b f = \\int_a^b f' },
            { label: 'Mittelwert einer Funktion', latex: '\\bar{m} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx' },
          ],
        },
        musterbeispiel: {
          title: 'Mittelwert einer Parabel auf [0; 3]',
          task: 'Berechne den Mittelwert von $f(x) = x^2$ im Intervall $[0; 3]$.',
          steps: [
            {
              title: 'Mittelwertformel anwenden',
              explanation: '$\\frac{1}{3-0}\\int_0^3 x^2\\,dx$.',
              math: '\\bar{m} = \\frac{1}{3}\\left[\\frac{1}{3}x^3\\right]_0^3 = \\frac{1}{3}\\cdot 9 = 3',
            },
          ],
          result: 'Der Mittelwert beträgt $\\bar{m} = 3$.',
        },
        drills: [
          {
            id: 'd-5-3-a',
            mode: 'ohne-hilfsmittel',
            title: 'Bestimmtes Integral & Symmetrie',
            prompt: 'Berechne ohne Hilfsmittel $\\int_{-2}^{2} (x^3 + 3x^2)\\,dx$.',
            steps: [
              {
                title: 'Symmetrie nutzen',
                explanation: '$x^3$ ist punktsymmetrisch ($\\int_{-2}^2 x^3 = 0$), $3x^2$ ist achsensymmetrisch.',
                math: '2\\int_0^2 3x^2\\,dx = 2\\,[x^3]_0^2 = 2\\cdot 8 = 16',
              },
            ],
            finalAnswer: '$16$.',
            relatedQuestionId: 'q-ana-4b',
          },
          {
            id: 'd-5-3-b',
            mode: 'mit-hilfsmitteln',
            title: 'Bestandsrekonstruktion',
            prompt: 'In einem Tank sind anfangs $50\\,\\text{L}$. Die Zuflussrate ist $r(t) = 10 - 2t$ (in $\\text{L/min}$). Berechne den Bestand nach $8\\,\\text{min}$.',
            steps: [
              {
                title: 'Anfangsbestand + Integral',
                explanation: '$\\int_0^8 (10-2t)\\,dt = [10t - t^2]_0^8 = 80 - 64 = 16$.',
                math: 'B(8) = 50 + 16 = 66\\,\\text{L}',
              },
            ],
            finalAnswer: '$66\\,\\text{L}$ nach $8\\,\\text{min}$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-5-3',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Grenzen vertauschen',
          prompt: 'Gegeben $\\int_1^4 f(x)\\,dx = 7$ und $\\int_4^6 f(x)\\,dx = -2$. Berechne $\\int_6^1 f(x)\\,dx$.',
          steps: [
            {
              title: 'Intervalladditivität & Vorzeichenwechsel',
              explanation: '$\\int_1^6 f = 7 + (-2) = 5$.',
              math: '\\int_6^1 f(x)\\,dx = -5',
            },
          ],
          finalAnswer: '$-5$.',
        },
      },
      {
        id: 'lb-5-4',
        lbId: 'lb-5',
        stepCode: '5.4',
        title: 'Integralfunktion & Hauptsatz (HDI)',
        subtitle: 'Zusammenhang $I_a\'(x) = f(x)$ und Berechnung $\\int_a^b f(x)\\,dx = F(b) - F(a)$',
        relatedTopicId: 'ana-4',
        relatedQuestionIds: ['iqb-2026-ana-2-3'],
        kurzCheck: [
          {
            id: 'kc-5-4-1',
            question: 'Welche Nullstelle hat JEDE Integralfunktion $I_a(x) = \\int_a^x f(t)\\,dt$ garantiert?',
            expectedAnswer: '$x = a$, denn $I_a(a) = \\int_a^a f(t)\\,dt = 0$.',
            feedback: 'Eine Funktion ist also nur dann eine Integralfunktion, wenn sie mindestens eine Nullstelle besitzt!',
          },
        ],
        erklaerung: {
          kern:
            'Eine Integralfunktion $I_a(x) = \\int_a^x f(t)\\,dt$ ist eine spezielle Stammfunktion mit $I_a(a)=0$. Der Hauptsatz der Differential- und Integralrechnung (HDI) schlägt die Brücke zwischen Ableiten und Integrieren: $I_a\'(x) = f(x)$ und $\\int_a^b f(x)\\,dx = F(b) - F(a)$.',
          herleitung:
            'Für kleine $h$ entspricht $I_a(x+h)-I_a(x) = \\int_x^{x+h} f(t)\\,dt \\approx f(x)\\cdot h$. Teilen durch $h$ und $h\\to 0$ liefert $I_a\'(x) = f(x)$.',
          notwendigVsHinreichend:
            'Voraussetzung für den HDI ist, dass $f$ auf $[a; b]$ stetig ist.',
          fehlerquellen: [
            'Im HDI obere und untere Grenze vertauschen: stets $F(\\text{oben}) - F(\\text{unten})$!',
            'Klammer um $F(a)$ vergessen, wenn $F(a)$ mehrere Terme hat (Vorzeichenfehler!).',
          ],
          formulas: [
            { label: 'Hauptsatz (Teil 1)', latex: 'I_a(x) = \\int_a^x f(t)\\,dt \\implies I_a\'(x) = f(x)' },
            { label: 'Hauptsatz (Teil 2)', latex: '\\int_a^b f(x)\\,dx = \\bigl[F(x)\\bigr]_a^b = F(b) - F(a)' },
          ],
        },
        musterbeispiel: {
          title: 'Integralfunktion konkret bestimmen',
          task: 'Bestimme den Funktionsterm von $I_2(x) = \\int_2^x (2t - 4)\\,dt$ und berechne $I_2\'(x)$.',
          steps: [
            {
              title: 'HDI anwenden',
              explanation: 'Stammfunktion $F(t) = t^2 - 4t$.',
              math: 'I_2(x) = \\bigl[t^2 - 4t\\bigr]_2^x = (x^2 - 4x) - (4 - 8) = x^2 - 4x + 4 = (x-2)^2',
            },
            {
              title: 'Kontrolle',
              explanation: '$I_2(2) = 0\\;\\checkmark$ und $I_2\'(x) = 2x - 4 = f(x)\\;\\checkmark$.',
            },
          ],
          result: '$I_2(x) = (x - 2)^2$.',
        },
        drills: [
          {
            id: 'd-5-4-a',
            mode: 'ohne-hilfsmittel',
            title: 'Nullstellen & Extrema einer Integralfunktion',
            prompt: 'Bestimme für $I_0(x) = \\int_0^x (3t^2 - 3)\\,dt$ den Funktionsterm, alle Nullstellen und alle lokalen Extrema.',
            steps: [
              {
                title: 'Term & Nullstellen',
                explanation: '$I_0(x) = x^3 - 3x = x(x^2 - 3)$.',
                math: 'x_1 = 0,\\; x_2 = -\\sqrt{3},\\; x_3 = \\sqrt{3}',
              },
              {
                title: 'Extrema über I₀\'(x) = f(x)',
                explanation: '$3x^2 - 3 = 0 \\iff x = \\pm 1$.',
                math: 'H(-1\\mid 2),\\quad T(1\\mid -2)',
              },
            ],
            finalAnswer: 'Term $x^3-3x$; Nullstellen $0, \\pm\\sqrt{3}$; $H(-1|2)$, $T(1|-2)$.',
            relatedQuestionId: 'iqb-2026-ana-2-3',
          },
          {
            id: 'd-5-4-b',
            mode: 'mit-hilfsmitteln',
            title: 'Ist F eine Integralfunktion?',
            prompt: 'Begründe, warum $F(x) = e^x$ eine Stammfunktion von $e^x$ ist, aber KEINE Integralfunktion $I_a(x) = \\int_a^x e^t\\,dt$ sein kann.',
            steps: [
              {
                title: 'Nullstellenprüfung',
                explanation: '$e^x > 0$ für alle $x\\in\\mathbb{R}$, hat also keine Nullstelle!',
              },
            ],
            finalAnswer: 'Keine Nullstelle vorhanden $\\implies$ keine Integralfunktion.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-5-4',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Vorzeichenfalle bei F(a)',
          prompt: 'Berechne $\\int_1^2 (2x - 3)\\,dx$ fehlerfrei per HDI.',
          steps: [
            {
              title: 'Klammern sauber setzen',
              explanation: '$F(x) = x^2 - 3x$.',
              math: '(4 - 6) - (1 - 3) = (-2) - (-2) = 0',
            },
          ],
          finalAnswer: '$0$ (Vorzeichenwechsel innerhalb von $[1;2]$ gleicht sich genau aus).',
        },
      },
      {
        id: 'lb-5-5',
        lbId: 'lb-5',
        stepCode: '5.5',
        title: 'Berechnung von Flächeninhalten',
        subtitle: 'Fläche zwischen Graph und x-Achse (Nullstellen!) sowie zwischen zwei Graphen (Schnittstellen!)',
        relatedTopicId: 'ana-4',
        relatedQuestionIds: ['q-ana-3'],
        kurzCheck: [
          {
            id: 'kc-5-5-1',
            question: 'Warum darf man für den Flächeninhalt zwischen Graph und $x$-Achse auf $[a; b]$ nicht blind $\\left|\\int_a^b f(x)\\,dx\\right|$ rechnen?',
            expectedAnswer: 'Weil sich positive und negative Teilflächen bei Nullstellen mit VZW gegenseitig auslöschen würden!',
            feedback: 'Immer zuerst alle Nullstellen (bzw. Schnittstellen) im Intervall bestimmen und die Beträge der einzelnen Teilintegrale addieren!',
          },
        ],
        erklaerung: {
          kern:
            'Für den echten geometrischen Flächeninhalt teilt man das Integrationsintervall an allen Nullstellen (bzw. Schnittstellen bei zwei Funktionen) auf und addiert die Beträge der Teilintegrale.',
          herleitung:
            'Zwischen zwei Funktionen $f$ und $g$ integriert man die Differenzfunktion $d(x) = f(x) - g(x)$ von Schnittstelle zu Schnittstelle: $A = \\sum \\left|\\int_{s_i}^{s_{i+1}} (f(x)-g(x))\\,dx\\right|$.',
          notwendigVsHinreichend:
            'Bei jeder Flächenaufgabe vor dem Integrieren zuerst Schnitt-/Nullstellen im betrachteten Intervall bestimmen!',
          fehlerquellen: [
            'Bei zwei Graphen vergessen, alle Schnittstellen im Intervall zu finden.',
            'Betragsstriche um das Gesamtintegral statt um jedes Teilintegral setzen.',
          ],
          formulas: [
            { label: 'Fläche zw. f und x-Achse (Teilintervalle)', latex: 'A = \\sum_i \\left|\\int_{x_i}^{x_{i+1}} f(x)\\,dx\\right|' },
            { label: 'Fläche zw. zwei Graphen', latex: 'A = \\sum_i \\left|\\int_{s_i}^{s_{i+1}} \\bigl(f(x) - g(x)\\bigr)\\,dx\\right|' },
          ],
        },
        musterbeispiel: {
          title: 'Fläche zwischen Parabel und Gerade',
          task: 'Berechne den Flächeninhalt, den $f(x) = x^2$ und $g(x) = 2x$ einschließen.',
          steps: [
            {
              title: 'Schnittstellen bestimmen',
              explanation: '$x^2 = 2x \\iff x(x-2)=0$.',
              math: 's_1 = 0,\\quad s_2 = 2',
            },
            {
              title: 'Differenzfunktion integrieren',
              explanation: 'Betrag des Integrals auf $[0; 2]$.',
              math: 'A = \\left|\\int_0^2 (2x - x^2)\\,dx\\right| = \\left[x^2 - \\frac{1}{3}x^3\\right]_0^2 = 4 - \\frac{8}{3} = \\frac{4}{3}',
            },
          ],
          result: '$A = \\frac{4}{3}\\,\\text{FE}$.',
        },
        drills: [
          {
            id: 'd-5-5-a',
            mode: 'ohne-hilfsmittel',
            title: 'Fläche zwischen Parabel & x-Achse',
            prompt: 'Berechne ohne Hilfsmittel den Inhalt der Fläche zwischen $f(x) = x^2 - 1$ und der $x$-Achse über dem Intervall $[0; 2]$.',
            steps: [
              {
                title: 'Nullstelle bei x = 1 beachten!',
                explanation: 'Zwei Teilintervalle $[0; 1]$ und $[1; 2]$.',
                math: '\\left|\\int_0^1 (x^2-1)\\,dx\\right| + \\left|\\int_1^2 (x^2-1)\\,dx\\right| = \\frac{2}{3} + \\frac{4}{3} = 2',
              },
            ],
            finalAnswer: '$A = 2\\,\\text{FE}$.',
            relatedQuestionId: 'q-ana-3',
          },
          {
            id: 'd-5-5-b',
            mode: 'mit-hilfsmitteln',
            title: 'Eingeschlossene Fläche zweier Graphen (CAS)',
            prompt: 'Berechne mit CAS den Inhalt der Fläche zwischen $f(x) = x^3 - x$ und $g(x) = 3x$.',
            steps: [
              {
                title: 'Schnittstellen & Betrag',
                explanation: '$x^3 - 4x = 0 \\iff x \\in \\{-2, 0, 2\\}$. Wegen Punktsymmetrie $2\\left|\\int_0^2 (x^3-4x)\\,dx\\right|$.',
                math: 'A = 2\\cdot\\left|\\left[\\frac{1}{4}x^4 - 2x^2\\right]_0^2\\right| = 2\\cdot |4 - 8| = 8',
              },
            ],
            finalAnswer: '$A = 8\\,\\text{FE}$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-5-5',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Kontrollfalle Auslöschung',
          prompt: 'Berechne für $f(x) = x$ auf $[-2; 2]$ sowohl das bestimmte Integral als auch den eingeschlossenen Flächeninhalt.',
          steps: [
            {
              title: 'Gegenüberstellung',
              explanation: 'Integral ist $0$, Fläche besteht aus zwei rechtwinkligen Dreiecken der Fläche je $2$.',
              math: '\\int_{-2}^2 x\\,dx = 0,\\qquad A = 2\\cdot\\left|\\int_0^2 x\\,dx\\right| = 4',
            },
          ],
          finalAnswer: 'Integral $= 0$, Flächeninhalt $= 4\\,\\text{FE}$.',
        },
      },
      {
        id: 'lb-5-6',
        lbId: 'lb-5',
        stepCode: '5.6',
        title: 'Volumina von Rotationskörpern',
        subtitle: 'Rotation um die x-Achse inkl. Herleitung der Volumenformeln für Kegel und Kugel',
        relatedTopicId: 'ana-5',
        relatedQuestionIds: ['q-ana-5b'],
        kurzCheck: [
          {
            id: 'kc-5-6-1',
            question: 'Welche Konstante steht vor dem Integral der Rotationsvolumenformel um die $x$-Achse?',
            options: [
              { id: 'a', label: '$2\\pi$' },
              { id: 'b', label: '$\\pi$' },
              { id: 'c', label: '$\\frac{\\pi}{2}$' },
            ],
            correctOptionId: 'b',
            expectedAnswer: '$\\pi$: $V = \\pi \\int_a^b (f(x))^2\\,dx$.',
            feedback: 'Jede dünne Scheibe ist ein Zylinder mit Kreisgrundfläche $A(x) = \\pi r^2 = \\pi (f(x))^2$!',
          },
        ],
        erklaerung: {
          kern:
            'Rotiert der Graph von $f$ über $[a; b]$ um die $x$-Achse, entsteht ein Rotationskörper mit Volumen $V = \\pi \\int_a^b (f(x))^2\\,dx$. Hohlkörper zwischen zwei Funktionen $f \\ge g \\ge 0$ erhalten $V = \\pi \\int_a^b \\bigl((f(x))^2 - (g(x))^2\\bigr)\\,dx$.',
          herleitung:
            'Kegel ($r, h$): Rotiere $f(x) = \\frac{r}{h}x$ auf $[0; h]$ $\\implies V = \\pi\\int_0^h \\frac{r^2}{h^2}x^2\\,dx = \\frac{1}{3}\\pi r^2 h$. Kugel ($r$): Rotiere $f(x) = \\sqrt{r^2 - x^2}$ auf $[-r; r]$ $\\implies V = \\pi\\int_{-r}^r (r^2-x^2)\\,dx = \\frac{4}{3}\\pi r^3$.',
          notwendigVsHinreichend:
            'Achte bei Hohlkörpern darauf: Erst quadrieren, dann subtrahieren ($f^2 - g^2$), NICHT $(f-g)^2$!',
          fehlerquellen: [
            'Den Faktor $\\pi$ vergessen.',
            'Bei Hohlkörpern $(f(x)-g(x))^2$ statt $(f(x))^2 - (g(x))^2$ integrieren.',
          ],
          formulas: [
            { label: 'Rotationsvolumen (x-Achse)', latex: 'V = \\pi \\int_a^b \\bigl(f(x)\\bigr)^2\\,dx' },
            { label: 'Kegel- & Kugelvolumen', latex: 'V_{\\text{Kegel}} = \\frac{1}{3}\\pi r^2 h,\\qquad V_{\\text{Kugel}} = \\frac{4}{3}\\pi r^3' },
          ],
        },
        musterbeispiel: {
          title: 'Herleitung der Kugelvolumenformel',
          task: 'Leite die Volumenformel einer Kugel mit Radius $r$ durch Rotation eines Halbkreises um die $x$-Achse her.',
          steps: [
            {
              title: 'Halbkreisfunktion ansetzen',
              explanation: 'Aus $x^2 + y^2 = r^2$ folgt $f(x) = \\sqrt{r^2 - x^2}$ auf $[-r; r]$.',
              math: 'V = \\pi \\int_{-r}^{r} (r^2 - x^2)\\,dx',
            },
            {
              title: 'Symmetrie & Integration',
              explanation: '$r^2 - x^2$ ist achsensymmetrisch.',
              math: 'V = 2\\pi \\left[r^2 x - \\frac{1}{3}x^3\\right]_0^r = 2\\pi\\left(r^3 - \\frac{1}{3}r^3\\right) = \\frac{4}{3}\\pi r^3',
            },
          ],
          result: '$V_{\\text{Kugel}} = \\frac{4}{3}\\pi r^3$.',
        },
        drills: [
          {
            id: 'd-5-6-a',
            mode: 'ohne-hilfsmittel',
            title: 'Kegelformel herleiten',
            prompt: 'Leite ohne Hilfsmittel die Volumenformel eines geraden Kreiskegels (Radius $r$, Höhe $h$) durch Rotation von $f(x)=\\frac{r}{h}x$ auf $[0; h]$ um die $x$-Achse her.',
            steps: [
              {
                title: 'Integration',
                explanation: 'Quadrieren und integrieren.',
                math: 'V = \\pi\\frac{r^2}{h^2}\\int_0^h x^2\\,dx = \\pi\\frac{r^2}{h^2}\\cdot\\frac{h^3}{3} = \\frac{1}{3}\\pi r^2 h',
              },
            ],
            finalAnswer: '$V = \\frac{1}{3}\\pi r^2 h$.',
            relatedQuestionId: 'q-ana-5b',
          },
          {
            id: 'd-5-6-b',
            mode: 'mit-hilfsmitteln',
            title: 'Rotationsvolumen einer e-Funktion (CAS)',
            prompt: 'Berechne mit CAS das Volumen des Rotationskörpers von $f(x) = e^{-x}$ über $[0; 2]$ um die $x$-Achse.',
            steps: [
              {
                title: 'Quadrieren & integrieren',
                explanation: '$(e^{-x})^2 = e^{-2x}$.',
                math: 'V = \\pi \\int_0^2 e^{-2x}\\,dx = \\frac{\\pi}{2}(1 - e^{-4}) \\approx 1{,}542\\,\\text{VE}',
              },
            ],
            finalAnswer: '$V = \\frac{\\pi}{2}(1 - e^{-4}) \\approx 1{,}54\\,\\text{VE}$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-5-6',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Parabel-Rotation',
          prompt: 'Berechne das Volumen bei Rotation von $f(x) = \\sqrt{x}$ über $[0; 4]$ um die $x$-Achse.',
          steps: [
            {
              title: 'Rechnung',
              explanation: '$(\\sqrt{x})^2 = x$.',
              math: 'V = \\pi\\int_0^4 x\\,dx = \\pi\\left[\\frac{1}{2}x^2\\right]_0^4 = 8\\pi',
            },
          ],
          finalAnswer: '$V = 8\\pi\\,\\text{VE}$.',
        },
      },
    ],
  },
  {
    id: 'lb-6',
    code: 'LB 6',
    title: 'Normalverteilte Zufallsgrößen',
    hoursLabel: '12 Ustd.',
    isOptional: false,
    area: 'stochastik',
    shortDescription:
      'Dichte- und Verteilungsfunktion, μ/σ²/σ, Wahrscheinlichkeitsberechnung & Zusammenhang zur Binomialverteilung.',
    steps: [
      {
        id: 'lb-6-1',
        lbId: 'lb-6',
        stepCode: '6.1',
        title: 'Dichte- und Verteilungsfunktion',
        subtitle: 'Gaußsche Glockenkurve $\\varphi_{\\mu;\\sigma}(x)$ und Verteilungsfunktion $\\Phi_{\\mu;\\sigma}(x)$',
        relatedTopicId: 'sto-4',
        kurzCheck: [
          {
            id: 'kc-6-1-1',
            question: 'Welchen Wert hat $P(X = 100)$ bei einer stetigen, normalverteilten Zufallsgröße $X$?',
            options: [
              { id: 'a', label: 'Genau $0$' },
              { id: 'b', label: 'Abhängig von $\\mu$ und $\\sigma$ größer als $0$' },
            ],
            correctOptionId: 'a',
            expectedAnswer: 'Immer genau $0$!',
            feedback: 'Ein einzelner Punkt hat bei einer Fläche unter der Dichtekurve die Breite $0$ — daher gilt $P(a \\le X \\le b) = P(a < X < b)$!',
          },
        ],
        erklaerung: {
          kern:
            'Bei stetigen Zufallsgrößen gibt die Dichtefunktion $\\varphi_{\\mu;\\sigma}(x)$ keine Einzelwahrscheinlichkeiten an, sondern ihre Flächen unter der Kurve liefern Intervallwahrscheinlichkeiten: $P(a \\le X \\le b) = \\int_a^b \\varphi_{\\mu;\\sigma}(x)\\,dx = \\Phi_{\\mu;\\sigma}(b) - \\Phi_{\\mu;\\sigma}(a)$.',
          herleitung:
            'Eigenschaften der Glockenkurve: stets $> 0$, achsensymmetrisch zu $x = \\mu$, Maximum bei $x = \\mu$ mit Höhe $\\frac{1}{\\sigma\\sqrt{2\\pi}}$, Wendepunkte bei $x = \\mu \\pm \\sigma$, Gesamtfläche $\\int_{-\\infty}^\\infty \\varphi_{\\mu;\\sigma}(x)\\,dx = 1$.',
          notwendigVsHinreichend:
            'Für jede Wahrscheinlichkeitsdichte $f$ sind $f(x) \\ge 0$ und $\\int_{-\\infty}^\\infty f(x)\\,dx = 1$ notwendig und hinreichend.',
          fehlerquellen: [
            'Dichtewert $\\varphi(x)$ mit der Wahrscheinlichkeit $P(X=x)$ verwechseln.',
          ],
          formulas: [
            { label: 'Dichtefunktion der Normalverteilung', latex: '\\varphi_{\\mu;\\sigma}(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}}\\cdot e^{-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}' },
            { label: 'Verteilungsfunktion', latex: 'P(X \\le b) = \\int_{-\\infty}^{b} \\varphi_{\\mu;\\sigma}(x)\\,dx' },
          ],
        },
        musterbeispiel: {
          title: 'μ und σ aus der Glockenkurve ablesen',
          task: 'Eine Glockenkurve hat ihr Maximum bei $x = 50$ und Wendepunkte bei $x = 46$ und $x = 54$. Bestimme $\\mu$, $\\sigma$ und die maximale Dichte.',
          steps: [
            {
              title: 'Parameter ablesen',
              explanation: 'Maximum = $\\mu$, Abstand zum Wendepunkt = $\\sigma$.',
              math: '\\mu = 50,\\quad \\sigma = 54 - 50 = 4,\\quad \\varphi(50) = \\frac{1}{4\\sqrt{2\\pi}} \\approx 0{,}100',
            },
          ],
          result: '$\\mu = 50$, $\\sigma = 4$, $\\varphi_{\\max} \\approx 0{,}100$.',
        },
        drills: [
          {
            id: 'd-6-1-a',
            mode: 'ohne-hilfsmittel',
            title: 'Bedeutung von Wendepunkten & Symmetrie',
            prompt: 'Eine Normalverteilung hat Wendepunkte bei $x = 18$ und $x = 26$. Gib $\\mu$ und $\\sigma$ an.',
            steps: [
              {
                title: 'Mitte & halber Abstand',
                explanation: 'Symmetrieachse liegt mittig zwischen beiden Wendepunkten.',
                math: '\\mu = \\frac{18+26}{2} = 22,\\quad \\sigma = 26 - 22 = 4',
              },
            ],
            finalAnswer: '$\\mu = 22$, $\\sigma = 4$.',
          },
          {
            id: 'd-6-1-b',
            mode: 'mit-hilfsmitteln',
            title: 'Dichte prüfen (CAS)',
            prompt: 'Zeige mit CAS, dass $\\int_{-\\infty}^{\\infty} \\varphi_{0;1}(x)\\,dx = 1$ gilt und berechne $\\varphi_{0;1}(0)$.',
            steps: [
              {
                title: 'CAS-Auswertung',
                explanation: 'Standardnormalverteilung.',
                math: '\\varphi_{0;1}(0) = \\frac{1}{\\sqrt{2\\pi}} \\approx 0{,}399',
              },
            ],
            finalAnswer: 'Gesamtfläche $= 1$, $\\varphi_{0;1}(0) \\approx 0{,}399$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-6-1',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Punktwahrscheinlichkeit',
          prompt: 'Erkläre kurz, warum bei normalverteiltem $X$ gilt: $P(X \\le 10) = P(X < 10)$.',
          steps: [
            {
              title: 'Fläche eines Punktes',
              explanation: '$P(X=10) = \\int_{10}^{10} \\varphi(x)\\,dx = 0$.',
            },
          ],
          finalAnswer: 'Weil $P(X = 10) = 0$ ist.',
        },
      },
      {
        id: 'lb-6-2',
        lbId: 'lb-6',
        stepCode: '6.2',
        title: 'Erwartungswert, Varianz & Standardabweichung',
        subtitle: 'Wirkung von μ (Verschiebung) und σ (Streckung/Stauchung) inkl. Sigma-Regeln',
        relatedTopicId: 'sto-4',
        kurzCheck: [
          {
            id: 'kc-6-2-1',
            question: 'Wie verändert sich die Glockenkurve, wenn $\\sigma$ halbiert wird (bei gleichem $\\mu$)?',
            expectedAnswer: 'Sie wird schmaler und doppelt so hoch (Maximum steigt wegen Faktor $\\frac{1}{\\sigma}$).',
            feedback: 'Da die Gesamtfläche immer $1$ bleiben muss, macht kleineres $\\sigma$ die Kurve steiler und höher!',
          },
        ],
        erklaerung: {
          kern:
            'Bei $X \\sim N(\\mu;\\sigma^2)$ verschiebt $\\mu$ die Kurve entlang der $x$-Achse; $\\sigma$ steuert die Streuung und damit Breite und Höhe. Die Sigma-Regeln liefern schnelle Näherungen ohne CAS.',
          herleitung:
            'Symmetrie zur Achse $x=\\mu$: $P(\\mu - \\sigma \\le X \\le \\mu + \\sigma) \\approx 68{,}3\\,\\%$; $2\\sigma \\approx 95{,}4\\,\\%$; $3\\sigma \\approx 99{,}7\\,\\%$.',
          notwendigVsHinreichend:
            'Achte auf die Schreibweise: Manchmal steht $N(\\mu;\\sigma)$ und manchmal $N(\\mu;\\sigma^2)$ — immer prüfen, ob Varianz oder Standardabweichung gemeint ist!',
          fehlerquellen: [
            'Varianz $\\sigma^2$ direkt in die CAS-Funktion `normCdf` einsetzen statt $\\sigma$!',
          ],
          formulas: [
            { label: 'Sigma-Regeln', latex: 'P(|X-\\mu|\\le \\sigma)\\approx 68{,}3\\,\\%,\\; P(|X-\\mu|\\le 2\\sigma)\\approx 95{,}4\\,\\%,\\; P(|X-\\mu|\\le 3\\sigma)\\approx 99{,}7\\,\\%' },
          ],
        },
        musterbeispiel: {
          title: 'Sigma-Regel im Sachkontext',
          task: 'Füllmenge: $\\mu = 500\\,\\text{g}$, $\\sigma = 5\\,\\text{g}$. Welcher Anteil der Packungen liegt zwischen $490\\,\\text{g}$ und $510\\,\\text{g}$ bzw. unter $490\\,\\text{g}$?',
          steps: [
            {
              title: '2σ-Intervall ablesen',
              explanation: '$[490; 510] = [\\mu - 2\\sigma; \\mu + 2\\sigma]$.',
              math: 'P(490 \\le X \\le 510) \\approx 95{,}4\\,\\% \\implies P(X < 490) \\approx \\frac{100-95{,}4}{2} = 2{,}3\\,\\%',
            },
          ],
          result: 'Ca. $95{,}4\\,\\%$ im Intervall; ca. $2{,}3\\,\\%$ unter $490\\,\\text{g}$.',
        },
        drills: [
          {
            id: 'd-6-2-a',
            mode: 'ohne-hilfsmittel',
            title: 'Einseitiger Schwanzbereich per Sigma-Regel',
            prompt: 'Körperlänge sei normalverteilt mit $\\mu = 175\\,\\text{cm}$, $\\sigma = 8\\,\\text{cm}$. Schätze ohne Hilfsmittel $P(X > 183)$.',
            steps: [
              {
                title: '1σ-Regel & Symmetrie',
                explanation: '$183 = \\mu + \\sigma$. Außen liegen ca. $100\\,\\% - 68{,}3\\,\\% = 31{,}7\\,\\%$, oben die Hälfte.',
                math: 'P(X > 183) \\approx 15{,}9\\,\\%',
              },
            ],
            finalAnswer: 'Etwa $15{,}9\\,\\%$ (gerundet $16\\,\\%$).',
          },
          {
            id: 'd-6-2-b',
            mode: 'mit-hilfsmitteln',
            title: 'Varianz vs. Standardabweichung (CAS)',
            prompt: 'Für $X \\sim N(20;\\, 9)$ ($\\sigma^2 = 9$!) berechne $P(17 \\le X \\le 26)$ mit CAS.',
            steps: [
              {
                title: 'Erst Wurzel ziehen!',
                explanation: '$\\sigma = \\sqrt{9} = 3$.',
                math: '\\operatorname{normCdf}(17, 26, 20, 3) \\approx 0{,}819',
              },
            ],
            finalAnswer: 'Etwa $81{,}9\\,\\%$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-6-2',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Kurvenvergleich',
          prompt: 'Welche Kurve ist breiter: $N(10; 2^2)$ oder $N(5; 5^2)$?',
          steps: [
            {
              title: 'σ vergleichen',
              explanation: '$5 > 2 \\implies$ größere Streuung, breiter und flacher.',
            },
          ],
          finalAnswer: '$N(5; 5^2)$ ist breiter (und flacher).',
        },
      },
      {
        id: 'lb-6-3',
        lbId: 'lb-6',
        stepCode: '6.3',
        title: 'Berechnen von Wahrscheinlichkeiten',
        subtitle: 'Standardisierung (z-Transformation), Vorwärts- und Umkehraufgaben mit dem CAS',
        relatedTopicId: 'sto-4',
        relatedQuestionIds: ['q-sto-5'],
        kurzCheck: [
          {
            id: 'kc-6-3-1',
            question: 'Wie lautet die Standardisierungsformel $Z$ für $X \\sim N(\\mu; \\sigma^2)$?',
            expectedAnswer: '$Z = \\frac{X - \\mu}{\\sigma} \\sim N(0; 1)$.',
            feedback: 'Damit lässt sich jede Normalverteilung auf die Standardnormalverteilung zurückführen (wichtig auch für Umkehraufgaben nach $\\mu$ oder $\\sigma$!).',
          },
        ],
        erklaerung: {
          kern:
            'Vorwärtsaufgaben berechnen $P(a \\le X \\le b)$ direkt per CAS `normCdf(a, b, μ, σ)`. Umkehraufgaben suchen eine Grenze $k$ (via `invNorm`), oder den unbekannten Parameter $\\mu$ bzw. $\\sigma$ über die $z$-Standardisierung.',
          herleitung:
            'Bei $P(X \\le x_0) = p$ gilt $\\Phi\\left(\\frac{x_0 - \\mu}{\\sigma}\\right) = p \\iff \\frac{x_0 - \\mu}{\\sigma} = z_p$.',
          notwendigVsHinreichend:
            'Bei unbekanntem $\\sigma > 0$ ergibt sich die Gleichung eindeutig über $z_p = \\frac{x_0 - \\mu}{\\sigma}$.',
          fehlerquellen: [
            'Bei `invNorm(p)` die falsche Fläche (rechte statt linke Fläche!) eingeben.',
          ],
          formulas: [
            { label: 'z-Transformation', latex: 'z = \\frac{x - \\mu}{\\sigma},\\qquad P(X \\le x) = \\Phi(z)' },
          ],
        },
        musterbeispiel: {
          title: 'Unbekannte Standardabweichung bestimmen',
          task: 'Füllmenge $\\mu = 250\\,\\text{ml}$. Höchstens $5\\,\\%$ sollen weniger als $245\\,\\text{ml}$ enthalten. Bestimme das maximal zulässige $\\sigma$.',
          steps: [
            {
              title: 'z-Wert ablesen',
              explanation: 'Für linke Fläche $0{,}05$ liefert `invNorm(0.05)`:',
              math: 'z_{0{,}05} \\approx -1{,}645',
            },
            {
              title: 'Nach σ auflösen',
              explanation: '$\\frac{245 - 250}{\\sigma} = -1{,}645$.',
              math: '\\sigma = \\frac{-5}{-1{,}645} \\approx 3{,}04\\,\\text{ml}',
            },
          ],
          result: '$\\sigma$ darf höchstens ca. $3{,}04\\,\\text{ml}$ betragen.',
        },
        drills: [
          {
            id: 'd-6-3-a',
            mode: 'mit-hilfsmitteln',
            title: 'Intervall & Quantil (CAS)',
            prompt: 'Für $X \\sim N(100;\\, 15^2)$ berechne mit CAS $P(85 \\le X \\le 120)$ sowie den Wert $k$, der nur von $10\\,\\%$ überschritten wird.',
            steps: [
              {
                title: 'CAS normCdf & invNorm',
                explanation: 'Für „10% darüber“ ist die linke Fläche $0{,}90$.',
                math: 'P(85\\le X\\le 120)\\approx 0{,}750;\\quad k = \\operatorname{invNorm}(0{,}9, 100, 15) \\approx 119{,}2',
              },
            ],
            finalAnswer: '$P \\approx 75{,}0\\,\\%$ und $k \\approx 119{,}2$.',
            relatedQuestionId: 'q-sto-5',
          },
          {
            id: 'd-6-3-b',
            mode: 'ohne-hilfsmittel',
            title: 'z-Wert interpretieren',
            prompt: 'Welcher Wert $x$ hat bei $\\mu = 40, \\sigma = 5$ den $z$-Wert $z = -2$?',
            steps: [
              {
                title: 'Umstellen',
                explanation: '$x = \\mu + z\\cdot\\sigma$.',
                math: 'x = 40 + (-2)\\cdot 5 = 30',
              },
            ],
            finalAnswer: '$x = 30$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-6-3',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Linke vs. rechte Fläche',
          prompt: 'Wenn $P(X > k) = 0{,}025$, welche Fläche setzt du in `invNorm` ein?',
          steps: [
            {
              title: 'Gegenfläche',
              explanation: '$P(X \\le k) = 1 - 0{,}025 = 0{,}975$.',
            },
          ],
          finalAnswer: '$0{,}975$ (entspricht $z \\approx +1{,}96$).',
        },
      },
      {
        id: 'lb-6-4',
        lbId: 'lb-6',
        stepCode: '6.4',
        title: 'Binomial- und Normalverteilung',
        subtitle: 'Satz von Moivre-Laplace, Laplace-Bedingung ($\\sigma > 3$) & Stetigkeitskorrektur',
        relatedTopicId: 'sto-4',
        kurzCheck: [
          {
            id: 'kc-6-4-1',
            question: 'Wie lautet die Faustregel (Laplace-Bedingung), damit eine Binomialverteilung gut durch eine Normalverteilung approximiert wird?',
            expectedAnswer: '$\\sigma = \\sqrt{n\\cdot p\\cdot(1-p)} > 3$ (bzw. $\\sigma^2 > 9$).',
            feedback: 'Bei kleinem $n$ oder extremem $p$ ist das Histogramm schief — dann ist die Normalapproximation ungenau!',
          },
        ],
        erklaerung: {
          kern:
            'Für große $n$ (sofern die Laplace-Bedingung $\\sigma > 3$ erfüllt ist) nähert sich das Histogramm von $B_{n;p}$ der Glockenkurve $N(\\mu; \\sigma^2)$ mit $\\mu = np$ und $\\sigma = \\sqrt{np(1-p)}$ an. Die Stetigkeitskorrektur ($\\pm 0{,}5$) verbessert die Näherung deutlich.',
          herleitung:
            'Jeder diskrete Histogrammbalken bei $k$ erstreckt sich von $k - 0{,}5$ bis $k + 0{,}5$. Deshalb approximiert man $P(a \\le X \\le b) \\approx \\int_{a-0{,}5}^{b+0{,}5} \\varphi_{\\mu;\\sigma}(x)\\,dx$.',
          notwendigVsHinreichend:
            'Ohne Prüfung von $\\sigma > 3$ darf die Näherung nicht einfach eingesetzt werden!',
          fehlerquellen: [
            'Stetigkeitskorrektur umgekehrt ansetzen (bei $a \\le X \\le b$ wird das Intervall BREITER: $[a-0{,}5;\\; b+0{,}5]$!).',
          ],
          formulas: [
            { label: 'Laplace-Bedingung', latex: '\\sigma = \\sqrt{np(1-p)} > 3' },
            { label: 'Stetigkeitskorrektur', latex: 'P(a \\le X \\le b) \\approx \\Phi_{\\mu;\\sigma}(b + 0{,}5) - \\Phi_{\\mu;\\sigma}(a - 0{,}5)' },
          ],
        },
        musterbeispiel: {
          title: 'Approximation von B(100; 0,5)',
          task: 'Prüfe die Laplace-Bedingung für $X \\sim B_{100;\\,0{,}5}$ und stelle die Näherung für $P(45 \\le X \\le 55)$ mit Stetigkeitskorrektur auf.',
          steps: [
            {
              title: 'μ, σ & Laplace-Bedingung',
              explanation: '$\\mu = 50$, $\\sigma = \\sqrt{25} = 5 > 3\\;\\checkmark$.',
              math: 'P(45 \\le X \\le 55) \\approx \\Phi_{50;5}(55{,}5) - \\Phi_{50;5}(44{,}5) \\approx 72{,}9\\,\\%',
            },
          ],
          result: 'Laplace erfüllt ($\\sigma = 5 > 3$); Näherung ca. $72{,}9\\,\\%$.',
        },
        drills: [
          {
            id: 'd-6-4-a',
            mode: 'ohne-hilfsmittel',
            title: 'Laplace-Bedingung prüfen',
            prompt: 'Prüfe ohne Hilfsmittel für $B_{200;\\,0{,}1}$ und $B_{20;\\,0{,}1}$, ob die Normalapproximation zulässig ist.',
            steps: [
              {
                title: 'σ² = np(1-p) > 9 prüfen',
                explanation: 'Quadrat spart das Wurzelziehen!',
                math: '200\\cdot 0{,}1\\cdot 0{,}9 = 18 > 9\\;\\checkmark;\\quad 20\\cdot 0{,}1\\cdot 0{,}9 = 1{,}8 < 9\\;\\times',
              },
            ],
            finalAnswer: 'Für $B_{200;\\,0{,}1}$ ja; für $B_{20;\\,0{,}1}$ nein.',
          },
          {
            id: 'd-6-4-b',
            mode: 'mit-hilfsmitteln',
            title: 'Exakt vs. Normalnäherung vergleichen (CAS)',
            prompt: 'Vergleiche für $X \\sim B_{100;\\,0{,}4}$ den exakten Wert $P(X \\le 45)$ mit der Normalapproximation (mit Stetigkeitskorrektur).',
            steps: [
              {
                title: 'Werte berechnen',
                explanation: '$\\mu = 40$, $\\sigma = \\sqrt{24} \\approx 4{,}90$.',
                math: '\\text{exakt: } 0{,}869;\\quad \\operatorname{normCdf}(-\\infty, 45{,}5, 40, \\sqrt{24}) \\approx 0{,}869',
              },
            ],
            finalAnswer: 'Nahezu identisch: ca. $86{,}9\\,\\%$.',
          },
        ],
        zusatzaufgabe: {
          id: 'z-6-4',
          mode: 'ohne-hilfsmittel',
          title: 'Zusatz-Gate: Einzelbalken mit Stetigkeitskorrektur',
          prompt: 'Mit welchen Grenzen approximierst du $P(X = 50)$ durch eine Normalverteilung?',
          steps: [
            {
              title: 'Balkenbreite 1',
              explanation: 'Links und rechts je $0{,}5$.',
              math: 'P(X = 50) \\approx \\Phi_{\\mu;\\sigma}(50{,}5) - \\Phi_{\\mu;\\sigma}(49{,}5)',
            },
          ],
          finalAnswer: '$[49{,}5;\\; 50{,}5]$.',
        },
      },
    ],
  },
];
