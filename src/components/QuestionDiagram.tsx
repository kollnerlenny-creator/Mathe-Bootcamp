import React from 'react';
import { QuestionDiagramId } from '../types';

interface QuestionDiagramProps {
  diagram: QuestionDiagramId;
}

export const QuestionDiagram: React.FC<QuestionDiagramProps> = ({ diagram }) => {
  if (diagram === 'iqb-ana-2-2') {
    const w = 300;
    const h = 240;
    const mapX = (x: number) => 150 + x * 38;
    const mapY = (y: number) => 120 - y * 28;

    const pts: string[] = [];
    for (let x = -3.35; x <= 3.35; x += 0.08) {
      const y = (1 / 3) * x * x * x - 3 * x;
      if (y >= -4.1 && y <= 4.1) {
        pts.push(`${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`);
      }
    }

    return (
      <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-lg p-3 flex flex-col items-center">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="w-full max-w-[300px] h-auto"
          role="img"
          aria-label="Graph von f mit Nullstellen bei -3, 0, 3 und Steigung -3 im Ursprung"
        >
          {[-3, -2, -1, 1, 2, 3].map((gx) => (
            <line
              key={`gx-${gx}`}
              x1={mapX(gx)}
              y1={12}
              x2={mapX(gx)}
              y2={h - 12}
              stroke="#E6DEC8"
              strokeWidth="1"
            />
          ))}
          {[-3, -2, -1, 1, 2, 3].map((gy) => (
            <line
              key={`gy-${gy}`}
              x1={14}
              y1={mapY(gy)}
              x2={w - 14}
              y2={mapY(gy)}
              stroke="#E6DEC8"
              strokeWidth="1"
            />
          ))}

          <line x1={14} y1={mapY(0)} x2={w - 10} y2={mapY(0)} stroke="#5B5146" strokeWidth="1.2" />
          <line x1={mapX(0)} y1={h - 10} x2={mapX(0)} y2={10} stroke="#5B5146" strokeWidth="1.2" />
          <text x={w - 16} y={mapY(0) - 6} fill="#5B5146" fontSize="11" fontFamily="monospace">
            x
          </text>
          <text x={mapX(0) + 6} y={20} fill="#5B5146" fontSize="11" fontFamily="monospace">
            y
          </text>

          {[-3, -2, -1, 1, 2, 3].map((v) => (
            <text
              key={`lx-${v}`}
              x={mapX(v)}
              y={mapY(0) + 12}
              fill="#5B5146"
              fontSize="9"
              textAnchor="middle"
              fontFamily="monospace"
            >
              {v}
            </text>
          ))}
          {[-3, -2, -1, 1, 2, 3].map((v) => (
            <text
              key={`ly-${v}`}
              x={mapX(0) - 7}
              y={mapY(v) + 3}
              fill="#5B5146"
              fontSize="9"
              textAnchor="end"
              fontFamily="monospace"
            >
              {v}
            </text>
          ))}

          <polyline
            fill="none"
            stroke="#B85021"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={pts.join(' ')}
          />
        </svg>
        <span className="mt-1.5 text-[11px] font-mono text-[#837769]">
          Graph der ursprungssymmetrischen Funktion f
        </span>
      </div>
    );
  }

  if (diagram === 'iqb-ana-2-3') {
    const w = 320;
    const h = 250;
    const mapX = (x: number) => 140 + x * 34;
    const mapY = (y: number) => 125 - y * 24;

    return (
      <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-lg p-3 flex flex-col items-center">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="w-full max-w-[320px] h-auto"
          role="img"
          aria-label="Graph von f mit Nullstellen bei -1,5 und 0"
        >
          {[-3, -2, -1, 1, 2, 3, 4].map((gx) => (
            <line
              key={`gx-${gx}`}
              x1={mapX(gx)}
              y1={12}
              x2={mapX(gx)}
              y2={h - 12}
              stroke="#E6DEC8"
              strokeWidth="1"
            />
          ))}
          {[-4, -3, -2, -1, 1, 2, 3, 4].map((gy) => (
            <line
              key={`gy-${gy}`}
              x1={14}
              y1={mapY(gy)}
              x2={w - 14}
              y2={mapY(gy)}
              stroke="#E6DEC8"
              strokeWidth="1"
            />
          ))}

          <line x1={14} y1={mapY(0)} x2={w - 10} y2={mapY(0)} stroke="#5B5146" strokeWidth="1.2" />
          <line x1={mapX(0)} y1={h - 10} x2={mapX(0)} y2={10} stroke="#5B5146" strokeWidth="1.2" />
          <text x={w - 16} y={mapY(0) - 6} fill="#5B5146" fontSize="11" fontFamily="monospace">
            x
          </text>
          <text x={mapX(0) + 6} y={20} fill="#5B5146" fontSize="11" fontFamily="monospace">
            y
          </text>

          {[-3, -2, -1, 1, 2, 3, 4].map((v) => (
            <text
              key={`lx-${v}`}
              x={mapX(v)}
              y={mapY(0) + 12}
              fill="#5B5146"
              fontSize="9"
              textAnchor="middle"
              fontFamily="monospace"
            >
              {v}
            </text>
          ))}
          {[-4, -3, -2, -1, 1, 2, 3, 4].map((v) => (
            <text
              key={`ly-${v}`}
              x={mapX(0) - 7}
              y={mapY(v) + 3}
              fill="#5B5146"
              fontSize="9"
              textAnchor="end"
              fontFamily="monospace"
            >
              {v}
            </text>
          ))}

          <path
            d={`M ${mapX(-2.35)} ${mapY(-4)} C ${mapX(-2.0)} ${mapY(-2.4)}, ${mapX(-1.75)} ${mapY(-1.0)}, ${mapX(-1.5)} ${mapY(0)} C ${mapX(-1.25)} ${mapY(0.55)}, ${mapX(-0.9)} ${mapY(0.62)}, ${mapX(-0.75)} ${mapY(0.55)} C ${mapX(-0.5)} ${mapY(0.45)}, ${mapX(-0.25)} ${mapY(0.15)}, ${mapX(0)} ${mapY(0)} C ${mapX(0.6)} ${mapY(0.5)}, ${mapX(1.6)} ${mapY(1.4)}, ${mapX(4.1)} ${mapY(2.95)}`}
            fill="none"
            stroke="#B85021"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx={mapX(-1.5)} cy={mapY(0)} r="3.2" fill="#26734D" />
          <circle cx={mapX(0)} cy={mapY(0)} r="3.2" fill="#26734D" />
        </svg>
        <span className="mt-1.5 text-[11px] font-mono text-[#837769]">
          Graph von f mit Nullstellen bei -1,5 und 0
        </span>
      </div>
    );
  }

  if (diagram === 'iqb-agla-2-2') {
    const w = 240;
    const h = 290;
    const mapS = (s: number) => 120 + s * 22;
    const mapT = (t: number) => 165 - t * 17;

    return (
      <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-lg p-3 flex flex-col items-center">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="w-full max-w-[230px] h-auto"
          role="img"
          aria-label="Gerade im s-t-Koordinatensystem mit Steigung 5"
        >
          {[-4, -2, 2, 4].map((gs) => (
            <line
              key={`gs-${gs}`}
              x1={mapS(gs)}
              y1={12}
              x2={mapS(gs)}
              y2={h - 12}
              stroke="#E6DEC8"
              strokeWidth="1"
            />
          ))}
          {[-6, -4, -2, 2, 4, 6, 8].map((gt) => (
            <line
              key={`gt-${gt}`}
              x1={16}
              y1={mapT(gt)}
              x2={w - 16}
              y2={mapT(gt)}
              stroke="#E6DEC8"
              strokeWidth="1"
            />
          ))}

          <line x1={16} y1={mapT(0)} x2={w - 12} y2={mapT(0)} stroke="#5B5146" strokeWidth="1.2" />
          <line x1={mapS(0)} y1={h - 10} x2={mapS(0)} y2={10} stroke="#5B5146" strokeWidth="1.2" />
          <text x={w - 16} y={mapT(0) - 6} fill="#5B5146" fontSize="11" fontFamily="monospace">
            s
          </text>
          <text x={mapS(0) + 6} y={20} fill="#5B5146" fontSize="11" fontFamily="monospace">
            t
          </text>

          {[-4, -2, 2, 4].map((v) => (
            <text
              key={`ls-${v}`}
              x={mapS(v)}
              y={mapT(0) + 12}
              fill="#5B5146"
              fontSize="9"
              textAnchor="middle"
              fontFamily="monospace"
            >
              {v}
            </text>
          ))}
          {[-6, -4, -2, 2, 4, 6, 8].map((v) => (
            <text
              key={`lt-${v}`}
              x={mapS(0) - 7}
              y={mapT(v) + 3}
              fill="#5B5146"
              fontSize="9"
              textAnchor="end"
              fontFamily="monospace"
            >
              {v}
            </text>
          ))}

          <line
            x1={mapS(-1.3)}
            y1={mapT(-6.5)}
            x2={mapS(1.7)}
            y2={mapT(8.5)}
            stroke="#B85021"
            strokeWidth="2.2"
          />
        </svg>
        <span className="mt-1.5 text-[11px] font-mono text-[#837769]">
          Dargestellte Gerade im (s|t)-Koordinatensystem
        </span>
      </div>
    );
  }

  // iqb-sto-2-1: Würfelnetze A und B
  const renderNet = (
    title: string,
    row: [number, number, number, number],
    top: number,
    bottom: number
  ) => {
    const cell = 32;
    const x0 = 10;
    const y0 = 10;
    const cells = [
      { x: x0 + 2 * cell, y: y0, val: top },
      { x: x0, y: y0 + cell, val: row[0] },
      { x: x0 + cell, y: y0 + cell, val: row[1] },
      { x: x0 + 2 * cell, y: y0 + cell, val: row[2] },
      { x: x0 + 3 * cell, y: y0 + cell, val: row[3] },
      { x: x0 + 2 * cell, y: y0 + 2 * cell, val: bottom },
    ];
    return (
      <div className="flex flex-col items-center gap-1.5">
        <svg viewBox="0 0 150 116" className="w-36 h-auto" role="img" aria-label={`Netz von ${title}`}>
          {cells.map((c, idx) => (
            <g key={idx}>
              <rect
                x={c.x}
                y={c.y}
                width={cell}
                height={cell}
                fill="#F3EDE2"
                stroke="#B85021"
                strokeOpacity="0.7"
                strokeWidth="1.2"
              />
              <text
                x={c.x + cell / 2}
                y={c.y + cell / 2 + 4}
                fill="#241E18"
                fontSize="13"
                fontWeight="600"
                fontFamily="monospace"
                textAnchor="middle"
              >
                {c.val}
              </text>
            </g>
          ))}
        </svg>
        <span className="text-[11px] font-mono text-[#837769]">{title}</span>
      </div>
    );
  };

  return (
    <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-lg p-4 flex flex-wrap items-center justify-center gap-8">
      {renderNet('Würfel A', [3, 3, 5, 3], 5, 5)}
      {renderNet('Würfel B', [4, 4, 4, 4], 1, 1)}
    </div>
  );
};
