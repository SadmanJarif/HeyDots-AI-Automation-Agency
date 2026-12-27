import React, { useId } from 'react';

export type EngineId = 'chatgpt' | 'gemini' | 'claude' | 'perplexity' | 'google';

export const ENGINES: { id: EngineId; name: string }[] = [
  { id: 'chatgpt', name: 'ChatGPT' },
  { id: 'gemini', name: 'Gemini' },
  { id: 'claude', name: 'Claude' },
  { id: 'perplexity', name: 'Perplexity' },
  { id: 'google', name: 'Google AI Overviews' },
];

const marks = (gradient: string): Record<EngineId, React.ReactNode> => ({
  chatgpt: (
    <path
      fill="#0b0e19"
      d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .75 7.1 5.98 5.98 0 0 0 .51 4.9 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.2 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.08Zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5ZM3.6 18.3a4.47 4.47 0 0 1-.53-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.98v5.68a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.87v.03Zm16.6 3.85L13.1 8.36 15.12 7.2a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.67a.79.79 0 0 0-.4-.67Zm2-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66l-.01.02ZM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08L8.7 5.46a.8.8 0 0 0-.39.68v6.72Zm1.1-2.36 2.6-1.5 2.6 1.5v3l-2.59 1.5-2.61-1.5v-3Z"
    />
  ),
  gemini: (
    <>
      <defs>
        <linearGradient id={gradient} x1="3" y1="20" x2="21" y2="4" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1c69ff" />
          <stop offset="0.6" stopColor="#6e7ff3" />
          <stop offset="1" stopColor="#c58bd8" />
        </linearGradient>
      </defs>
      <path fill={`url(#${gradient})`} d="M12 1c.5 6.2 4.8 10.5 11 11-6.2.5-10.5 4.8-11 11-.5-6.2-4.8-10.5-11-11 6.2-.5 10.5-4.8 11-11Z" />
    </>
  ),
  claude: (
    <g stroke="#d97757" strokeWidth="2.1" strokeLinecap="round">
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
        <path key={a} d={a % 60 === 0 ? 'M12 9V1.8' : 'M12 9V3'} transform={`rotate(${a + 8} 12 12)`} />
      ))}
    </g>
  ),
  perplexity: (
    <g fill="none" stroke="#1f7f8c" strokeWidth="1.7" strokeLinejoin="round">
      <path d="M12 2v20M5.4 2.6 12 8.4l6.6-5.8v5.6H5.4V2.6ZM12 8.4 5.4 14.6v6.6L12 15.4l6.6 5.8v-6.6L12 8.4Z" />
      <path d="M5.4 8.2H2.8v8h2.6M18.6 8.2h2.6v8h-2.6" />
    </g>
  ),
  google: (
    <g transform="scale(.5)">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59A14.5 14.5 0 0 1 9.77 24c0-1.6.28-3.14.76-4.59l-7.98-6.19A24 24 0 0 0 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </g>
  ),
});

/** Engine mark on a light tile. Decorative: always sits next to the engine name. */
export const EngineIcon: React.FC<{ id: EngineId; size?: number; className?: string }> = ({ id, size = 28, className = '' }) => {
  const gradient = useId();
  return (
  <span
    aria-hidden="true"
    className={`grid shrink-0 place-items-center bg-[#f7f7fc] ${className}`}
    style={{ width: size, height: size, borderRadius: size * 0.29 }}
  >
    <svg viewBox="0 0 24 24" width={size * 0.6} height={size * 0.6}>
      {marks(gradient)[id]}
    </svg>
  </span>
  );
};
