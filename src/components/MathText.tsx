import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

interface MathBlockProps {
  latex: string;
  className?: string;
}

function renderKatexToHtml(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return latex;
  }
}

export const MathBlock: React.FC<MathBlockProps> = ({ latex, className = '' }) => {
  const html = renderKatexToHtml(latex, true);
  return (
    <div
      className={`overflow-x-auto text-[#F7F8F8] ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  // Split by display $$...$$ or inline $...$
  const lines = text.split('\n');

  return (
    <span className={className}>
      {lines.map((line, lineIdx) => {
        const tokens = line.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g);
        return (
          <React.Fragment key={lineIdx}>
            {tokens.map((token, idx) => {
              if (token.startsWith('$$') && token.endsWith('$$') && token.length > 4) {
                const expr = token.slice(2, -2);
                const html = renderKatexToHtml(expr, true);
                return (
                  <span
                    key={idx}
                    className="block my-2 overflow-x-auto"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                );
              }
              if (token.startsWith('$') && token.endsWith('$') && token.length > 2) {
                const expr = token.slice(1, -1);
                const html = renderKatexToHtml(expr, false);
                return (
                  <span
                    key={idx}
                    className="inline-block align-baseline"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                );
              }
              return <React.Fragment key={idx}>{token}</React.Fragment>;
            })}
            {lineIdx < lines.length - 1 && <br />}
          </React.Fragment>
        );
      })}
    </span>
  );
};
