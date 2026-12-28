import React from 'react';

// Fixed pseudo-random field, so the server and the browser draw the same pixels.
const PIXELS = (() => {
  let a = 90210;
  const rand = () => {
    a = (a * 1664525 + 1013904223) >>> 0;
    return a / 4294967296;
  };
  return Array.from({ length: 230 }, () => {
    const depth = Math.pow(rand(), 1.9);
    return {
      x: Math.floor(rand() * 144) * 10,
      y: 590 - Math.floor(depth * 58) * 10,
      o: (1 - depth) * (0.35 + rand() * 0.65),
      d: rand() * 6,
      white: rand() > 0.7,
    };
  });
})();

const light = (p: (typeof PIXELS)[number], i: number) => (
  <rect key={i} x={p.x} y={p.y} width="8" height="8" fill={p.white ? '#fff' : '#8fa8ff'} opacity={p.o.toFixed(2)} />
);

/** City lights that rise from the horizon at the bottom of the footer. */
export const PixelRise: React.FC = () => (
  <svg aria-hidden="true" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice" className="pixel-rise absolute inset-x-0 bottom-0 h-[620px] w-full">
    {PIXELS.map((p, i) => (i % 4 ? light(p, i) : null))}
    {[0, 1, 2].map((g) => (
      <g key={g} className="pixel-blink" style={{ animationDelay: `${g * -1.7}s` }}>
        {PIXELS.map((p, i) => (i % 4 === 0 && (i / 4) % 3 === g ? light(p, i) : null))}
      </g>
    ))}
  </svg>
);
