// Generates unique, high-resolution 1200x750 PNG featured covers for every blog post
// using the site's real fonts and headless Chrome over CDP.
// Run: node ./node_modules/tsx/dist/cli.mjs scripts/generate-blog-covers.ts
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { BLOG_POSTS } from '../src/data/blogPosts';
import type { BlogPost } from '../src/data/blogTypes';

const OUT_DIR = path.resolve('public/assets/blog-covers');
const WIDTH = 1200;
const HEIGHT = 750;

const WORDMARK_PATH =
  'M99 65.4Q100.3 65.4 101 66.6Q101.8 67.8 101.8 69.9Q101.8 73.8 99.9 76.1Q90 88.2 78.8 88.2Q69.1 88.2 63.3 80.7Q57.5 73.2 57.5 59.2Q57.5 55.8 57.8 52.4Q51.2 53.6 43.4 54.2Q38.2 54.6 36.3 54.7Q34.3 64.9 30.7 79.7Q28.6 88.4 22.7 88.4Q16.3 88.4 16.3 82.6Q16.3 81.3 16.8 79Q20.2 65.3 22.2 55.8L17.4 56Q14.1 56 12.6 54.9Q11.1 53.7 11.1 51.1Q11.1 47.8 13 46.3Q14.9 44.7 19.3 44.5L24.6 44.3Q27.2 30.2 27.2 22.8Q27.2 18.1 25.8 16.4Q24.4 14.7 22.1 14.7Q15.1 14.7 6.3 26.4Q5 28.1 3.4 28.1Q2 28.1 1 26.8Q0 25.5 0 23.5Q0 20.4 2.5 16.9Q6.9 10.8 13.6 6.8Q20.3 2.9 27.2 2.9Q33.7 2.9 37.3 7.3Q40.8 11.8 40.8 21.2Q40.8 29.5 38.4 43.7L48.2 43.2Q54.5 42.9 59 42.2Q60.8 31.2 64.5 21.6Q68.2 12 73.7 6Q79.2 0 86 0Q91 0 93.9 4Q96.8 7.9 96.8 14.3Q96.8 39.1 71.5 48.7Q71.2 52.7 71.2 57Q71.2 67.5 73.8 71.9Q76.4 76.3 81.1 76.3Q85.2 76.3 88.6 74.2Q92 72 96.3 66.8Q97.5 65.4 99 65.4M85.5 8.7Q83.3 8.7 80.8 12.7Q78.4 16.7 76.2 23.6Q74 30.5 72.7 38.7Q80.7 35.4 84.5 29.3Q88.3 23.2 88.3 13.6Q88.3 11.3 87.5 10Q86.7 8.7 85.5 8.7M151.3 65.4Q152.6 65.4 153.4 66.6Q154.1 67.8 154.1 69.9Q154.1 73.9 152.2 76.1Q148.5 80.6 141.8 84.4Q135 88.2 127.3 88.2Q116.8 88.2 111 82.5Q105.2 76.8 105.2 66.9Q105.2 60 108.1 54.1Q111 48.1 116.2 44.6Q121.3 41.1 127.8 41.1Q133.6 41.1 137.1 44.5Q140.6 48 140.6 53.9Q140.6 60.8 135.7 65.8Q130.7 70.7 118.9 73.6Q121.4 78.2 128.4 78.2Q132.9 78.2 138.7 75Q144.4 71.9 148.6 66.8Q149.8 65.4 151.3 65.4M126.1 50.9Q122.4 50.9 119.9 55.2Q117.3 59.5 117.3 65.6L117.3 65.8Q123.2 64.4 126.6 61.6Q130 58.8 130 55.1Q130 53.2 129 52.1Q127.9 50.9 126.1 50.9M197.2 65.6Q198.5 65.6 199.3 66.8Q200 68.1 200 70Q200 72.3 199.3 73.6Q198.6 74.9 197.1 75.9L177.9 88.8Q174.1 109.5 168 121.3Q161.8 133.2 152.3 133.2Q147.2 133.2 144 130.1Q140.8 126.9 140.8 121.8Q140.8 117.1 143 112.2Q145.1 107.3 151 101Q156.8 94.6 167.5 86.4L167.8 84.1Q168.5 80.4 169.4 73.5Q167.4 80.7 163.8 84.5Q160.2 88.2 156.2 88.2Q151.7 88.2 148.9 84Q146 79.9 146 73.7Q146 66.2 147 60Q148 53.7 150.3 46.7Q151.3 43.7 153.1 42.4Q154.9 41.1 158.8 41.1Q161 41.1 161.9 41.8Q162.7 42.5 162.7 43.9Q162.7 44.7 161.6 49.3Q160.6 53 160 56Q159.2 60.1 158.6 63.9Q158 67.6 158 70Q158 73.8 160.1 73.8Q161.6 73.8 163.9 70.8Q166.1 67.8 168.7 61.7Q171.2 55.6 173.6 46.7Q174.4 43.7 176.1 42.4Q177.7 41.1 181 41.1Q183.3 41.1 184.2 41.7Q185.1 42.3 185.1 43.7Q185.1 46.2 182.5 60.9L179.9 77Q187.6 71.2 194.9 66.4Q196.2 65.6 197.2 65.6M153.4 123.5Q155.9 123.5 159 117.7Q162.1 111.9 165.2 98.4Q157.5 104.9 154.1 110.3Q150.6 115.6 150.6 119.6Q150.6 121.3 151.3 122.4Q151.9 123.5 153.4 123.5M219.9 88.2Q214.1 88.2 206.8 87.2Q202.8 86.7 201.3 85.1Q199.8 83.5 200 79.9Q200.7 70 203.3 55.5Q205.9 40.9 209.6 27.4Q210.3 24.9 212.4 23.9Q214.5 22.9 217.9 22.9Q224 22.9 224 26.3Q224 27.7 223.4 29.5Q220.8 37.5 218.2 51Q215.6 64.4 214.5 76.6Q217.5 76.9 221.3 76.9Q238.8 76.9 247.5 66.3Q256.1 55.7 256.1 38Q256.1 26.1 249.3 19.6Q242.5 13.1 230.1 13.1Q222.1 13.1 214.3 15.6Q206.4 18.1 200.1 22.2Q198.8 23.1 197.3 23.1Q195.6 23.1 194.6 21.7Q193.6 20.2 193.6 18.1Q193.6 15.7 194.4 14.2Q195.2 12.6 197.1 11.3Q204 6.6 213.3 4.1Q222.6 1.7 231.2 1.7Q243.4 1.7 252.3 6Q261.2 10.2 266 18.4Q270.8 26.6 270.8 38.2Q270.8 53.3 264.8 64.5Q258.8 75.8 247.3 82Q235.8 88.2 219.9 88.2M328.5 57Q329.8 57 330.5 58.3Q331.2 59.6 331.2 61.6Q331.2 66.4 328.3 67.3Q322.3 69.4 315.1 69.7Q313.2 78.1 307.6 83.2Q302 88.2 294.9 88.2Q288.9 88.2 284.7 85.3Q280.4 82.4 278.2 77.6Q276 72.8 276 67.2Q276 59.6 278.9 53.6Q281.8 47.7 286.9 44.4Q292 41 298.2 41Q305.8 41 310.5 46.3Q315.1 51.5 315.9 59.2Q320.6 58.9 327.1 57.2Q327.9 57 328.5 57M295.7 77.6Q298.9 77.6 301.3 75Q303.6 72.4 304.4 67.5Q301.3 65.4 299.7 62Q298 58.6 298 54.8Q298 53.2 298.3 51.6L297.8 51.6Q293.8 51.6 291.2 55.5Q288.5 59.3 288.5 66.3Q288.5 71.8 290.7 74.7Q292.8 77.6 295.7 77.6M369.7 65.4Q371 65.4 371.8 66.6Q372.5 67.8 372.5 69.9Q372.5 73.9 370.6 76.1Q366.3 81.4 361.2 84.8Q356.1 88.2 349.5 88.2Q329.1 88.2 329.1 59.5Q329.1 55.1 329.4 50.6L325.5 50.6Q322.5 50.6 321.5 49.5Q320.4 48.4 320.4 46Q320.4 40.4 324.9 40.4L330.6 40.4Q332.3 29.4 335.8 20.3Q339.3 11.2 344.3 5.8Q349.2 0.4 354.9 0.4Q359.1 0.4 361.5 4.1Q363.9 7.8 363.9 13.4Q363.9 28.9 350.9 40.4L362.1 40.4Q363.7 40.4 364.4 41.1Q365.1 41.8 365.1 43.7Q365.1 50.6 353.8 50.6L341.6 50.6Q341.4 55.6 341.4 58.4Q341.4 68.8 343.9 73Q346.3 77.2 351.6 77.2Q355.9 77.2 359.2 74.6Q362.5 72 367 66.8Q368.2 65.4 369.7 65.4M352.2 10Q350.7 10 348.9 13.8Q347 17.5 345.4 24.1Q343.7 30.8 342.6 38.9Q348.5 33.8 351.5 27.5Q354.4 21.1 354.4 15.9Q354.4 10 352.2 10M383 90.4Q377.8 90.4 375.1 88Q372.3 85.6 372.3 82.6Q372.3 80 374.2 78.1Q376.1 76.2 379.8 76.2Q381.1 76.2 382.9 76.5Q384.6 76.7 385.5 76.8Q385.4 74.2 384.4 71.9Q383.3 69.6 381.7 67.5Q380.1 65.3 378.7 63.7Q375.6 69.6 372.6 73.5Q369.5 77.4 365.9 80.9Q364.1 82.7 362.1 82.7Q360.5 82.7 359.5 81.5Q358.5 80.4 358.5 78.7Q358.5 76.7 359.9 75L361.2 73.4Q366.7 66.6 369.5 62.2Q371.2 59.3 373.5 54.5Q375.8 49.6 378 44.4Q379.9 40 385.9 40Q388.7 40 389.8 40.5Q390.9 41 390.9 42.1Q390.9 42.7 390.5 44Q390.1 45.3 389.4 46.6Q387.6 50.2 387.6 52.7Q387.6 54.2 388.7 56Q389.7 57.8 391.9 60.5Q395.1 64.7 396.8 67.7Q398.4 70.6 398.4 74.1Q398.4 75.1 398.2 76.9Q403.1 75 409.7 66.8Q410.9 65.4 412.4 65.4Q413.7 65.4 414.5 66.6Q415.2 67.8 415.2 69.9Q415.2 73.7 413.3 76.1Q408.3 82.3 403.8 84.5Q399.2 86.8 392.5 87Q388.5 90.4 383 90.4';

interface Theme {
  bg: string;
  glow: string;
  ink: string;
  pillBg: string;
  pillInk: string;
  accent: string;
  accentSoft: string;
  darkCard?: boolean;
}

const THEMES: Theme[] = [
  {
    bg: 'linear-gradient(135deg, #071b8c 0%, #0d32d6 52%, #3a5bff 100%)',
    glow: 'radial-gradient(60% 60% at 88% 12%, rgba(165, 220, 247, 0.36), transparent 68%)',
    ink: '#ffffff',
    pillBg: 'rgba(255,255,255,0.16)',
    pillInk: '#e6f0ff',
    accent: '#284bff',
    accentSoft: '#e4ebff',
  },
  {
    bg: 'linear-gradient(140deg, #e0d7ff 0%, #c8b8ff 48%, #d7e4ff 100%)',
    glow: 'radial-gradient(65% 60% at 15% 92%, rgba(91, 61, 245, 0.24), transparent 65%)',
    ink: '#171042',
    pillBg: 'rgba(23,16,66,0.10)',
    pillInk: '#2c1e75',
    accent: '#5b3df5',
    accentSoft: '#ece7ff',
  },
  {
    bg: 'linear-gradient(145deg, #0b1033 0%, #241975 54%, #5b3df5 100%)',
    glow: 'radial-gradient(58% 58% at 92% 85%, rgba(196, 181, 253, 0.36), transparent 65%)',
    ink: '#ffffff',
    pillBg: 'rgba(196,181,253,0.18)',
    pillInk: '#ece7ff',
    accent: '#6d4aff',
    accentSoft: '#ede8ff',
  },
  {
    bg: 'linear-gradient(145deg, #d7fae9 0%, #99f0ce 50%, #b4f0ff 100%)',
    glow: 'radial-gradient(60% 60% at 85% 15%, rgba(255, 255, 255, 0.55), transparent 65%)',
    ink: '#072a27',
    pillBg: 'rgba(7,42,39,0.10)',
    pillInk: '#0a423c',
    accent: '#0d8a6a',
    accentSoft: '#d8f9ec',
  },
  {
    bg: 'linear-gradient(145deg, #f5f6ff 0%, #e4e9ff 52%, #e9e0ff 100%)',
    glow: 'radial-gradient(60% 60% at 88% 85%, rgba(124, 92, 255, 0.22), transparent 65%)',
    ink: '#12152e',
    pillBg: 'rgba(18,21,46,0.08)',
    pillInk: '#353d6e',
    accent: '#3e2ce8',
    accentSoft: '#e8e5ff',
  },
  {
    bg: 'linear-gradient(140deg, #061830 0%, #0d3a68 55%, #1968b3 100%)',
    glow: 'radial-gradient(58% 58% at 82% 14%, rgba(125, 211, 252, 0.38), transparent 65%)',
    ink: '#ffffff',
    pillBg: 'rgba(125,211,252,0.16)',
    pillInk: '#dcf2ff',
    accent: '#0284c7',
    accentSoft: '#e0f2fe',
  },
  {
    bg: 'linear-gradient(145deg, #210e3f 0%, #4e1f87 54%, #8238cf 100%)',
    glow: 'radial-gradient(60% 55% at 85% 15%, rgba(244, 178, 255, 0.30), transparent 66%)',
    ink: '#ffffff',
    pillBg: 'rgba(244,178,255,0.16)',
    pillInk: '#f6e4ff',
    accent: '#7c3aed',
    accentSoft: '#f3e8ff',
  },
  {
    bg: 'linear-gradient(145deg, #d3f6ff 0%, #bae6fd 52%, #ccd5ff 100%)',
    glow: 'radial-gradient(60% 60% at 15% 15%, rgba(255, 255, 255, 0.55), transparent 65%)',
    ink: '#0b193b',
    pillBg: 'rgba(11,25,59,0.10)',
    pillInk: '#17326e',
    accent: '#1d4ed8',
    accentSoft: '#dbeafe',
  },
  {
    bg: 'linear-gradient(145deg, #090c20 0%, #161d4a 55%, #2c3582 100%)',
    glow: 'radial-gradient(58% 58% at 84% 20%, rgba(124, 92, 255, 0.42), transparent 65%)',
    ink: '#ffffff',
    pillBg: 'rgba(255,255,255,0.13)',
    pillInk: '#dde3ff',
    accent: '#5b3df5',
    accentSoft: '#eae6ff',
  },
  {
    bg: 'linear-gradient(145deg, #c2d4ff 0%, #a5bdff 50%, #c8bdff 100%)',
    glow: 'radial-gradient(60% 60% at 85% 88%, rgba(255, 255, 255, 0.45), transparent 65%)',
    ink: '#091852',
    pillBg: 'rgba(9,24,82,0.10)',
    pillInk: '#152b80',
    accent: '#1d3df5',
    accentSoft: '#e0e7ff',
  },
  {
    bg: 'linear-gradient(145deg, #2b0f36 0%, #641d67 52%, #a22d79 100%)',
    glow: 'radial-gradient(60% 55% at 86% 18%, rgba(255, 179, 196, 0.34), transparent 65%)',
    ink: '#ffffff',
    pillBg: 'rgba(255,179,196,0.18)',
    pillInk: '#ffe4ec',
    accent: '#be185d',
    accentSoft: '#fce7f3',
  },
  {
    bg: 'linear-gradient(145deg, #ede9fe 0%, #ddd6fe 50%, #dbeafe 100%)',
    glow: 'radial-gradient(60% 60% at 82% 16%, rgba(255, 255, 255, 0.60), transparent 65%)',
    ink: '#1c154a',
    pillBg: 'rgba(28,21,74,0.09)',
    pillInk: '#362a85',
    accent: '#4f46e5',
    accentSoft: '#e0e7ff',
  },
];

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const clip = (s: string, max: number) => {
  const clean = s.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
};

const shortCoverTitle = (p: BlogPost) => {
  if (p.coverTitle) return p.coverTitle;
  const main = p.title.split(/[:—?]/)[0].trim();
  return clip(main, 52);
};

const shortHeading = (h: string, max = 32) =>
  clip(
    h
      .replace(/^\d+\.\s*/, '')
      .replace(/^(How to|Why|What|The|Step \d+:)\s+/i, (m) => (h.length > max ? '' : m)),
    max
  );

const CHECK_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
const X_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
const ARROW_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;

// Hand-crafted right-hand visuals for the 16 flagship posts on /blog.
function flagshipVisual(post: BlogPost, theme: Theme): string | null {
  switch (post.slug) {
    case 'how-to-check-if-chatgpt-recommends-your-brand':
      return `
        <div class="ui-head"><span class="ui-title">5-engine brand check</span><span class="pill pill-ok">10 prompts</span></div>
        <div class="prompt-box">“Best ${esc('B2B option')} for small teams?”</div>
        <div class="rows">
          ${[
            ['ChatGPT', 'Named #1', true],
            ['Perplexity', 'Cited', true],
            ['Claude', 'Named #2', true],
            ['Gemini', 'Missing', false],
            ['Google AI', 'Cited', true],
          ]
            .map(
              ([eng, st, ok]) =>
                `<div class="row ${ok ? 'row-hi' : ''}"><span class="dot" style="background:${ok ? '#10b981' : '#f43f5e'}"></span><span class="row-main">${eng}</span><span class="tag ${ok ? 'tag-ok' : 'tag-bad'}">${st}</span></div>`
            )
            .join('')}
        </div>`;

    case 'which-ai-crawlers-to-allow':
      return `
        <div class="ui-head"><span class="ui-title mono">robots.txt</span><span class="pill pill-muted">3 allow · 1 block</span></div>
        <div class="rows">
          ${[
            ['OAI-SearchBot', true],
            ['PerplexityBot', true],
            ['Claude-SearchBot', true],
            ['GPTBot (training)', false],
          ]
            .map(
              ([bot, ok]) =>
                `<div class="row ${ok ? '' : 'row-dim'}"><span class="row-main mono">${bot}</span><span class="tag ${ok ? 'tag-ok' : 'tag-bad'}">${ok ? CHECK_SVG : X_SVG} ${ok ? 'Allow' : 'Block'}</span></div>`
            )
            .join('')}
        </div>
        <div class="ui-foot mono"><span>User-agent rules</span><b>200 OK</b></div>`;

    case 'seo-vs-aeo-vs-geo':
      return `
        <div class="ui-head"><span class="ui-title">Three search layers</span><span class="pill pill-accent">One stack</span></div>
        <div class="layers">
          <div class="layer" style="background:#eef2ff;border-color:#c7d2fe"><span class="l-num" style="background:#1d4ed8">SEO</span><div><b>Get crawled &amp; ranked</b><small>Technical hygiene, links, intent</small></div></div>
          <div class="layer" style="background:#f3e8ff;border-color:#d8b4fe"><span class="l-num" style="background:#6d28d9">AEO</span><div><b>Win the direct answer</b><small>Clear facts, FAQ, structured data</small></div></div>
          <div class="layer" style="background:#dcfce7;border-color:#86efac"><span class="l-num" style="background:#047857">GEO</span><div><b>Get recommended by AI</b><small>Entity proof &amp; third-party citations</small></div></div>
        </div>`;

    case 'do-you-need-llms-txt':
      return `
        <div class="term">
          <div class="term-bar"><span class="dots"><i style="background:#fb7185"></i><i style="background:#fcd34d"></i><i style="background:#34d399"></i></span><span class="mono">/llms.txt</span></div>
          <div class="term-body mono">
            <div><em>1</em><span class="c-h1"># Your Brand</span></div>
            <div><em>2</em><span class="c-q">&gt; One-line plain summary</span></div>
            <div><em>3</em><span class="c-h2">## Core pages</span></div>
            <div><em>4</em><span class="c-li">- /services — what we do</span></div>
            <div><em>5</em><span class="c-li">- /pricing — clear plans</span></div>
            <div><em>6</em><span class="c-li">- /about — team &amp; proof</span></div>
          </div>
          <div class="term-foot mono"><span>Markdown index</span><b>200 OK</b></div>
        </div>`;

    case 'why-ai-recommends-your-competitors':
      return `
        <div class="ui-head"><span class="ui-title">Citation gap audit</span><span class="pill pill-bad">3 signals</span></div>
        <div class="bars-h">
          ${[
            ['Category clarity', 92, 44],
            ['Independent mentions', 86, 28],
            ['Quotable pricing/facts', 80, 35],
          ]
            .map(
              ([lbl, a, b]) => `
            <div class="bh-item">
              <div class="bh-top"><span>${lbl}</span><small>Rival ${a}% vs You ${b}%</small></div>
              <div class="bh-track"><i style="width:${a}%;background:#cbd5e1"></i><i class="bh-you" style="width:${b}%;background:${theme.accent}"></i></div>
            </div>`
            )
            .join('')}
        </div>`;

    case 'how-to-track-traffic-from-ai-assistants':
      return `
        <div class="ui-head"><span class="ui-title">AI referral sources</span><span class="pill pill-ok">Tracked</span></div>
        <div class="rows">
          ${[
            ['chatgpt.com', 'Referrer', '64%'],
            ['perplexity.ai', 'Referrer', '22%'],
            ['claude.ai', 'Referrer', '9%'],
            ['“How did you find us?”', 'Self-reported', '+dark AI'],
          ]
            .map(
              ([src, kind, val], idx) =>
                `<div class="row ${idx === 3 ? 'row-hi' : ''}"><span class="row-main mono">${src}</span><span class="sub-chip">${kind}</span><b class="val">${val}</b></div>`
            )
            .join('')}
        </div>`;

    case 'write-pages-ai-can-quote':
      return `
        <div class="ui-head"><span class="ui-title">Quotability check</span><span class="pill pill-ok">4 / 4 pass</span></div>
        <div class="diff-bad"><span>${X_SVG}</span> “World-class innovative solutions for seamless scale.”</div>
        <div class="diff-good"><span>${CHECK_SVG}</span> “Plans start at $5,000/mo with 6 finished pages and weekly tracking.”</div>
        <div class="chips"><span>Short sentences</span><span>Named facts</span><span>Direct answer first</span></div>`;

    case 'first-90-days-of-aeo':
      return `
        <div class="ui-head"><span class="ui-title">90-day AEO plan</span><span class="pill pill-ok">Day 90</span></div>
        <div class="prog"><i style="width:100%"></i></div>
        <div class="rows">
          ${[
            ['D14', 'Baseline 5-engine audit', false],
            ['D45', 'Technical & entity fixes', false],
            ['D60', 'Quotable buyer pages live', false],
            ['D90', 'Re-test & citation lift', true],
          ]
            .map(
              ([d, txt, hi]) =>
                `<div class="row ${hi ? 'row-hi' : ''}"><span class="day mono">${d}</span><span class="row-main">${txt}</span><span class="chk ${hi ? 'chk-hi' : ''}">${CHECK_SVG}</span></div>`
            )
            .join('')}
        </div>`;

    case 'how-to-choose-an-aeo-agency':
      return `
        <div class="ui-head"><span class="ui-title">Agency vetting checklist</span><span class="pill pill-accent">9 questions</span></div>
        <div class="rows">
          ${[
            ['Shows real baseline prompts', true],
            ['You own all code & content', true],
            ['Fixes site & outside citations', true],
            ['Promises “#1 in ChatGPT”', false],
          ]
            .map(
              ([txt, ok]) =>
                `<div class="row ${ok ? '' : 'row-bad'}"><span class="chk ${ok ? 'chk-ok' : 'chk-bad'}">${ok ? CHECK_SVG : X_SVG}</span><span class="row-main">${txt}</span></div>`
            )
            .join('')}
        </div>`;

    case 'what-to-do-when-ai-sends-you-a-lead':
      return `
        <div class="ui-head"><span class="ui-title">AI referral handoff</span><span class="pill pill-ok">Under 2 min</span></div>
        <div class="flow-v">
          <div class="f-node"><span class="f-badge" style="background:#dbeafe;color:#1e40af">1</span><div><b>High-intent buyer arrives</b><small>Pre-sold from ChatGPT shortlist</small></div></div>
          <div class="f-node"><span class="f-badge" style="background:#ede9fe;color:#5b21b6">2</span><div><b>Instant qualified reply</b><small>Answers specifics &amp; offers times</small></div></div>
          <div class="f-node f-done"><span class="f-badge" style="background:#059669;color:#fff">${CHECK_SVG}</span><div><b>Call booked &amp; logged</b><small>Calendar + CRM synced automatically</small></div></div>
        </div>`;

    case 'how-much-does-aeo-cost':
      return `
        <div class="ui-head"><span class="ui-title">AEO pricing tiers</span><span class="pill pill-accent">90-day term</span></div>
        <div class="tiers">
          <div class="tier"><small>Growth</small><b>$5,000</b><span>6 pages · 25 prompts</span></div>
          <div class="tier tier-hi"><small>Scale</small><b>$7,500</b><span>9 pages · PR + 1 agent</span></div>
          <div class="tier"><small>Dominate</small><b>$9,500</b><span>12 pages · 75 prompts</span></div>
        </div>
        <div class="ui-foot"><span>Finished work, not audits only</span><b>Month-to-month after</b></div>`;

    case 'how-long-does-aeo-take':
      return `
        <div class="ui-head"><span class="ui-title">Expected timeline</span><span class="pill pill-accent">Honest pace</span></div>
        <div class="rows">
          ${[
            ['Weeks 1–2', 'Audit & crawler access'],
            ['Weeks 3–6', 'Core pages & schema live'],
            ['Weeks 7–10', 'Citations & reviews grow'],
            ['Day 90', 'Measurable answer shift'],
          ]
            .map(
              ([w, txt], i) =>
                `<div class="row ${i === 3 ? 'row-hi' : ''}"><span class="day mono">${w}</span><span class="row-main">${txt}</span></div>`
            )
            .join('')}
        </div>`;

    case 'ai-search-for-local-businesses':
      return `
        <div class="ui-head"><span class="ui-title">Local AI signals</span><span class="pill pill-ok">Maps + AI</span></div>
        <div class="rows">
          ${[
            ['Exact Google Business category', 'Verified'],
            ['Matching NAP across directories', '100%'],
            ['Recent detailed reviews', 'Active'],
            ['Service + city pages on site', 'Indexed'],
          ]
            .map(
              ([lbl, tag], i) =>
                `<div class="row ${i === 0 ? 'row-hi' : ''}"><span class="chk chk-ok">${CHECK_SVG}</span><span class="row-main">${lbl}</span><span class="sub-chip">${tag}</span></div>`
            )
            .join('')}
        </div>`;

    case 'get-more-google-reviews':
      return `
        <div class="ui-head"><span class="ui-title">Review system</span><span class="pill pill-ok">Policy-safe</span></div>
        <div class="stars">★★★★★ <span>Consistent, honest reviews</span></div>
        <div class="rows">
          ${[
            ['Ask within 24h of delivery', true],
            ['One-tap direct review link', true],
            ['Owner reply to every review', true],
            ['Gating or paying for stars', false],
          ]
            .map(
              ([txt, ok]) =>
                `<div class="row ${ok ? '' : 'row-bad'}"><span class="chk ${ok ? 'chk-ok' : 'chk-bad'}">${ok ? CHECK_SVG : X_SVG}</span><span class="row-main">${txt}</span></div>`
            )
            .join('')}
        </div>`;

    case 'how-fast-should-you-reply-to-leads':
      return `
        <div class="ui-head"><span class="ui-title">Response window</span><span class="pill pill-accent">Speed to lead</span></div>
        <div class="bars-h">
          ${[
            ['Under 1 minute', 96, '#10b981'],
            ['5–15 minutes', 68, '#6366f1'],
            ['1–4 hours', 34, '#f59e0b'],
            ['Next morning', 14, '#f43f5e'],
          ]
            .map(
              ([lbl, pct, col]) => `
            <div class="bh-item">
              <div class="bh-top"><span>${lbl}</span><small>${pct}% contact chance</small></div>
              <div class="bh-track"><i style="width:${pct}%;background:${col}"></i></div>
            </div>`
            )
            .join('')}
        </div>`;

    case 'what-is-an-ai-agent':
      return `
        <div class="ui-head"><span class="ui-title">How an AI agent runs</span><span class="pill pill-ok">With guardrails</span></div>
        <div class="flow-v">
          <div class="f-node"><span class="f-badge" style="background:#e0e7ff;color:#3730a3">1</span><div><b>Trigger arrives</b><small>Form, email, call, or ticket</small></div></div>
          <div class="f-node"><span class="f-badge" style="background:#ede9fe;color:#5b21b6">2</span><div><b>Reads rules &amp; CRM</b><small>Checks availability, pricing, history</small></div></div>
          <div class="f-node f-done"><span class="f-badge" style="background:#059669;color:#fff">3</span><div><b>Acts or hands off</b><small>Books slot, logs record, escalates edge cases</small></div></div>
        </div>`;

    default:
      return null;
  }
}

// Tailored visual builder for all other 56 posts, using each post's own real sections/table/city.
function postSpecificVisual(post: BlogPost, index: number, theme: Theme): string {
  const headings = post.sections.map((s) => shortHeading(s.heading, 34)).filter(Boolean);
  const takeaways = post.keyTakeaways.map((t) => clip(t, 44)).filter(Boolean);
  const h = (i: number, fallback: string) => esc(headings[i] ?? fallback);

  // City agency guides get a crisp region-specific evaluation card.
  if (post.category === 'US AI Agencies 2027') {
    const city = post.location ?? clip(post.title.replace(/^How to choose an AI agency (in|for) /i, ''), 26);
    const checks = [
      'Fixed scope & timeline',
      'Client owns code & data',
      'Weekly live demos',
      'Named senior engineers',
    ];
    return `
      <div class="ui-head"><span class="ui-title">${esc(clip(city, 24))}</span><span class="pill pill-accent">Vetting guide</span></div>
      <div class="rows">
        ${checks
          .map(
            (c, i) =>
              `<div class="row ${i === 0 ? 'row-hi' : ''}"><span class="chk chk-ok">${CHECK_SVG}</span><span class="row-main">${c}</span></div>`
          )
          .join('')}
      </div>
      <div class="ui-foot"><span>${esc(post.readTime)}</span><b>Buyer scorecard</b></div>`;
  }

  // Rotate across 6 distinct structural archetypes based on index so neighboring cards look genuinely different.
  const variant = index % 6;

  if (variant === 0 && post.comparisonTable && post.comparisonTable.rows.length >= 2) {
    const headers = post.comparisonTable.headers.slice(0, 3).map((x) => esc(clip(x, 15)));
    const rows = post.comparisonTable.rows.slice(0, 3);
    return `
      <div class="ui-head"><span class="ui-title">${esc(clip(post.comparisonTable.title, 26))}</span><span class="pill pill-accent">Compare</span></div>
      <div class="mini-table">
        <div class="mt-head">${headers.map((x) => `<span>${x}</span>`).join('')}</div>
        ${rows
          .map(
            (r) =>
              `<div class="mt-row">${r
                .slice(0, 3)
                .map((c, ci) => `<span class="${ci === 0 ? 'mt-key' : ''}">${esc(clip(c, 18))}</span>`)
                .join('')}</div>`
          )
          .join('')}
      </div>`;
  }

  if (variant === 1) {
    // 3-step pipeline flow from real headings
    return `
      <div class="ui-head"><span class="ui-title">System blueprint</span><span class="pill pill-ok">3 stages</span></div>
      <div class="flow-v">
        ${[0, 1, 2]
          .map(
            (i) => `
          <div class="f-node ${i === 2 ? 'f-done' : ''}">
            <span class="f-badge" style="background:${i === 2 ? '#059669' : theme.accentSoft};color:${i === 2 ? '#fff' : theme.accent}">${i + 1}</span>
            <div><b>${h(i, 'Core step')}</b><small>${esc(clip(takeaways[i] ?? post.secondaryKeywords[i] ?? post.targetKeyword, 38))}</small></div>
          </div>`
          )
          .join('')}
      </div>`;
  }

  if (variant === 2) {
    // Structured architecture / stack layers
    const tags = [post.targetKeyword, ...post.secondaryKeywords].slice(0, 3);
    return `
      <div class="ui-head"><span class="ui-title">Architecture stack</span><span class="pill pill-accent">Production</span></div>
      <div class="layers">
        <div class="layer" style="background:#eef2ff;border-color:#c7d2fe"><span class="l-num" style="background:#1d4ed8">L1</span><div><b>${h(0, 'Foundation')}</b><small>${esc(clip(tags[0] ?? '', 34))}</small></div></div>
        <div class="layer" style="background:#f3e8ff;border-color:#d8b4fe"><span class="l-num" style="background:#6d28d9">L2</span><div><b>${h(1, 'Orchestration')}</b><small>${esc(clip(tags[1] ?? '', 34))}</small></div></div>
        <div class="layer" style="background:#dcfce7;border-color:#86efac"><span class="l-num" style="background:#047857">L3</span><div><b>${h(2, 'Verification')}</b><small>${esc(clip(tags[2] ?? '', 34))}</small></div></div>
      </div>`;
  }

  if (variant === 3) {
    // Code / config spec terminal card tailored to the post
    const k1 = clip(post.targetKeyword.toLowerCase().replace(/[^a-z0-9]+/g, '_'), 18);
    return `
      <div class="term">
        <div class="term-bar"><span class="dots"><i style="background:#fb7185"></i><i style="background:#fcd34d"></i><i style="background:#34d399"></i></span><span class="mono">${esc(clip(post.slug, 24))}.yml</span></div>
        <div class="term-body mono">
          <div><em>1</em><span class="c-h1">workflow:</span> <span class="c-q">${esc(k1)}</span></div>
          <div><em>2</em><span class="c-h2">steps:</span></div>
          <div><em>3</em><span class="c-li">  - ${esc(clip(headings[0] ?? 'audit', 26))}</span></div>
          <div><em>4</em><span class="c-li">  - ${esc(clip(headings[1] ?? 'build', 26))}</span></div>
          <div><em>5</em><span class="c-li">  - ${esc(clip(headings[2] ?? 'verify', 26))}</span></div>
          <div><em>6</em><span class="c-h1">guardrails:</span> <span class="c-ok">enabled</span></div>
        </div>
        <div class="term-foot mono"><span>${esc(post.category)}</span><b>Ready</b></div>
      </div>`;
  }

  if (variant === 4) {
    // Horizontal signal breakdown bars using real section headings
    const weights = [92, 84, 76, 68];
    return `
      <div class="ui-head"><span class="ui-title">Key levers</span><span class="pill pill-ok">Playbook</span></div>
      <div class="bars-h">
        ${[0, 1, 2, 3]
          .map(
            (i) => `
          <div class="bh-item">
            <div class="bh-top"><span>${h(i, `Step ${i + 1}`)}</span><small>0${i + 1}</small></div>
            <div class="bh-track"><i style="width:${weights[i]}%;background:${i === 0 ? theme.accent : '#6366f1'}"></i></div>
          </div>`
          )
          .join('')}
      </div>`;
  }

  // variant 5: Actionable checklist from real headings & takeaways
  return `
    <div class="ui-head"><span class="ui-title">Inside this guide</span><span class="pill pill-accent">${esc(post.readTime)}</span></div>
    <div class="rows">
      ${[0, 1, 2, 3]
        .map(
          (i) =>
            `<div class="row ${i === 0 ? 'row-hi' : ''}"><span class="chk ${i === 0 ? 'chk-hi' : 'chk-ok'}">${CHECK_SVG}</span><span class="row-main">${h(i, `Part ${i + 1}`)}</span></div>`
        )
        .join('')}
    </div>
    <div class="ui-foot"><span>${esc(clip(post.targetKeyword, 28))}</span><b>${ARROW_SVG}</b></div>`;
}

function renderCardHtml(post: BlogPost, index: number): string {
  const theme = THEMES[index % THEMES.length];
  const title = shortCoverTitle(post);
  const longTitle = title.length > 36;
  const catLabel = post.category === 'US AI Agencies 2027' ? 'Choosing an agency' : post.category;
  const visual = flagshipVisual(post, theme) ?? postSpecificVisual(post, index, theme);

  return `
  <div class="card" data-slug="${esc(post.slug)}" style="background:${theme.bg};color:${theme.ink}">
    <div class="mesh" style="background:${theme.glow}"></div>
    <div class="grid-dots"></div>
    <div class="left">
      <div class="top-row">
        <svg class="wordmark" viewBox="0 0 416 134" fill="currentColor"><path d="${WORDMARK_PATH}"/></svg>
        <span class="cat-pill" style="background:${theme.pillBg};color:${theme.pillInk}">${esc(catLabel)}</span>
      </div>
      <div class="title-wrap">
        <div class="cover-title ${longTitle ? 'cover-title--long' : ''}">${esc(title)}</div>
        <div class="meta-line" style="color:${theme.pillInk}">${esc(post.readTime)} · HeyDots Guide</div>
      </div>
    </div>
    <div class="art-wrap">
      <div class="art-card">${visual}</div>
    </div>
  </div>`;
}

function buildHtml(port: number): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
@font-face { font-family: 'Inter'; src: url('http://127.0.0.1:${port}/fonts/inter-latin.woff2') format('woff2'); font-weight: 100 900; }
@font-face { font-family: 'Instrument Serif'; src: url('http://127.0.0.1:${port}/fonts/instrument-serif-latin.woff2') format('woff2'); font-weight: 400; }
@font-face { font-family: 'JetBrains Mono'; src: url('http://127.0.0.1:${port}/fonts/jetbrains-mono-latin.woff2') format('woff2'); font-weight: 100 800; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { background: #000; font-family: 'Inter', system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.card {
  position: relative;
  width: ${WIDTH}px;
  height: ${HEIGHT}px;
  overflow: hidden;
  display: flex;
}
.mesh { position: absolute; inset: 0; pointer-events: none; }
.grid-dots {
  position: absolute; inset: 0; pointer-events: none;
  background-image: radial-gradient(currentColor 1.1px, transparent 1.2px);
  background-size: 32px 32px;
  opacity: 0.11;
}
.left {
  position: relative; z-index: 2;
  width: 53%;
  padding: 58px 36px 58px 64px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.top-row { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; }
.wordmark { width: 144px; height: auto; opacity: 0.96; }
.cat-pill {
  font-size: 18px; font-weight: 600; letter-spacing: -0.01em;
  padding: 8px 16px; border-radius: 999px;
}
.title-wrap { display: flex; flex-direction: column; gap: 22px; }
.cover-title {
  font-family: 'Instrument Serif', Georgia, serif;
  font-size: 74px; line-height: 1.01; letter-spacing: -0.02em;
  text-wrap: balance;
}
.cover-title--long { font-size: 62px; line-height: 1.04; }
.meta-line { font-size: 20px; font-weight: 500; opacity: 0.85; letter-spacing: -0.01em; }
.art-wrap {
  position: relative; z-index: 2;
  width: 47%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 44px 44px 44px 12px;
}
.art-card {
  width: 540px;
  border-radius: 34px;
  background: rgba(255, 255, 255, 0.97);
  color: #13162d;
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-shadow: 0 36px 80px -22px rgba(4, 7, 40, 0.52), 0 0 0 1px rgba(15, 23, 62, 0.08);
  transform: rotate(-2deg);
}
.ui-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.ui-title { font-size: 23px; font-weight: 700; letter-spacing: -0.025em; color: #12152e; }
.mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }
.pill {
  font-size: 14px; font-weight: 700; padding: 6px 13px; border-radius: 999px; white-space: nowrap;
}
.pill-ok { background: #dcfce7; color: #065f46; }
.pill-accent { background: #ede9fe; color: #4c1d95; }
.pill-muted { background: #eef1f8; color: #434b68; }
.pill-bad { background: #ffe4e6; color: #9f1239; }
.prompt-box {
  background: #f1f3fb; border: 1px solid #dfe3f2; border-radius: 16px;
  padding: 13px 16px; font-size: 17px; font-weight: 600; color: #1e2347;
}
.rows { display: flex; flex-direction: column; gap: 10px; }
.row {
  display: flex; align-items: center; gap: 12px;
  padding: 12px 15px; border-radius: 15px; background: #f2f4fb;
  font-size: 17px; font-weight: 500; color: #191d38;
}
.row-hi { background: #e8e2ff; color: #1b1147; font-weight: 600; }
.row-dim { background: #f5f6fa; color: #646c87; }
.row-bad { background: #fff1f2; color: #881337; }
.row-main { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dot { width: 10px; height: 10px; border-radius: 999px; flex-shrink: 0; }
.tag {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 14px; font-weight: 700; padding: 4px 10px; border-radius: 999px;
}
.tag-ok { background: #dcfce7; color: #065f46; }
.tag-bad { background: #ffe4e6; color: #9f1239; }
.sub-chip { font-size: 13px; font-weight: 600; color: #4c5475; background: rgba(255,255,255,0.8); padding: 4px 9px; border-radius: 8px; }
.val { font-size: 16px; font-weight: 700; color: #1b1147; }
.chk {
  width: 26px; height: 26px; border-radius: 999px; display: grid; place-items: center; flex-shrink: 0;
  background: #e2e8f0; color: #334155;
}
.chk-ok { background: #dcfce7; color: #059669; }
.chk-hi { background: #5b3df5; color: #fff; }
.chk-bad { background: #ffe4e6; color: #e11d48; }
.day { font-size: 14px; font-weight: 700; color: #4f46e5; min-width: 58px; }
.prog { height: 10px; border-radius: 999px; background: #e5e7f5; overflow: hidden; }
.prog i { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, #3b82f6, #7c3aed, #10b981); }
.layers { display: flex; flex-direction: column; gap: 12px; }
.layer {
  display: flex; align-items: center; gap: 14px;
  padding: 14px 16px; border-radius: 18px; border: 1.5px solid transparent;
}
.l-num {
  min-width: 54px; height: 38px; border-radius: 11px; color: #fff;
  display: grid; place-items: center; font-size: 15px; font-weight: 800; flex-shrink: 0;
}
.layer b { display: block; font-size: 18px; color: #11152c; }
.layer small { display: block; font-size: 14.5px; color: #434b6b; margin-top: 2px; }
.term {
  background: #0d1229; color: #e2e8f0; border-radius: 22px; overflow: hidden; margin: -6px;
}
.term-bar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 14px 18px; background: #151c3d; font-size: 14px; color: #a5b4fc;
}
.dots { display: flex; gap: 7px; }
.dots i { width: 11px; height: 11px; border-radius: 999px; display: block; }
.term-body { padding: 18px 20px; display: flex; flex-direction: column; gap: 9px; font-size: 15.5px; line-height: 1.45; }
.term-body div { display: flex; gap: 14px; }
.term-body em { font-style: normal; color: #64748b; width: 16px; text-align: right; flex-shrink: 0; }
.c-h1 { color: #c4b5fd; font-weight: 700; }
.c-h2 { color: #7dd3fc; font-weight: 700; }
.c-q { color: #fde68a; }
.c-li { color: #e2e8f0; }
.c-ok { color: #6ee7b7; font-weight: 700; }
.term-foot {
  display: flex; justify-content: space-between; padding: 12px 20px;
  border-top: 1px solid rgba(255,255,255,0.09); font-size: 14px; color: #94a3b8;
}
.term-foot b { color: #34d399; }
.bars-h { display: flex; flex-direction: column; gap: 14px; }
.bh-item { display: flex; flex-direction: column; gap: 7px; }
.bh-top { display: flex; justify-content: space-between; font-size: 16px; font-weight: 600; color: #191d38; }
.bh-top small { font-size: 14px; font-weight: 600; color: #525b80; }
.bh-track { position: relative; height: 14px; border-radius: 999px; background: #e8ebf6; overflow: hidden; }
.bh-track i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 999px; display: block; }
.diff-bad, .diff-good {
  display: flex; gap: 12px; align-items: flex-start;
  padding: 15px 16px; border-radius: 16px; font-size: 16.5px; line-height: 1.45; font-weight: 500;
}
.diff-bad { background: #fff1f2; color: #9f1239; text-decoration: line-through; }
.diff-good { background: #ecfdf5; color: #065f46; font-weight: 600; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chips span { background: #eef2ff; color: #3730a3; font-size: 14px; font-weight: 600; padding: 6px 12px; border-radius: 999px; }
.flow-v { display: flex; flex-direction: column; gap: 12px; }
.f-node {
  display: flex; align-items: center; gap: 14px;
  padding: 14px 16px; border-radius: 17px; background: #f2f4fb;
}
.f-done { background: #ecfdf5; border: 1.5px solid #a7f3d0; }
.f-badge {
  width: 36px; height: 36px; border-radius: 11px; display: grid; place-items: center;
  font-size: 16px; font-weight: 800; flex-shrink: 0;
}
.f-node b { display: block; font-size: 17.5px; color: #12152e; }
.f-node small { display: block; font-size: 14.5px; color: #4b5373; margin-top: 2px; }
.tiers { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.tier {
  background: #f2f4fb; border-radius: 18px; padding: 16px 14px;
  display: flex; flex-direction: column; gap: 6px;
}
.tier-hi { background: #1b1147; color: #fff; }
.tier small { font-size: 14px; font-weight: 600; opacity: 0.78; }
.tier b { font-size: 26px; font-weight: 800; letter-spacing: -0.03em; }
.tier span { font-size: 13px; line-height: 1.35; opacity: 0.85; }
.stars { font-size: 24px; color: #f59e0b; display: flex; align-items: center; gap: 10px; }
.stars span { font-size: 16px; font-weight: 600; color: #334155; }
.mini-table { display: flex; flex-direction: column; border: 1px solid #e2e6f3; border-radius: 16px; overflow: hidden; }
.mt-head, .mt-row { display: grid; grid-template-columns: 1.15fr 1fr 1fr; gap: 8px; padding: 12px 14px; font-size: 14.5px; }
.mt-head { background: #1b1147; color: #fff; font-weight: 700; }
.mt-row { border-top: 1px solid #e2e6f3; background: #fff; color: #3f4663; }
.mt-row:nth-child(even) { background: #f6f7fc; }
.mt-key { font-weight: 700; color: #12152e; }
.ui-foot {
  display: flex; align-items: center; justify-content: space-between;
  padding-top: 12px; border-top: 1px solid #e6e9f5; font-size: 15px; color: #4c5475;
}
.ui-foot b { color: #1b1147; display: inline-flex; align-items: center; }
</style>
</head>
<body>
${BLOG_POSTS.map((p, i) => renderCardHtml(p, i)).join('\n')}
</body>
</html>`;
}

function findChrome(): string {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) throw new Error('Chrome or Edge executable not found');
  return found;
}

class CDP {
  private ws: WebSocket;
  private id = 0;
  private pending = new Map<number, { resolve: (v: any) => void; reject: (e: any) => void }>();
  constructor(url: string) {
    this.ws = new WebSocket(url);
    this.ws.onmessage = (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const p = this.pending.get(msg.id)!;
        this.pending.delete(msg.id);
        if (msg.error) p.reject(new Error(msg.error.message));
        else p.resolve(msg.result);
      }
    };
  }
  async open() {
    if (this.ws.readyState === WebSocket.OPEN) return;
    await new Promise<void>((res, rej) => {
      this.ws.onopen = () => res();
      this.ws.onerror = (e) => rej(e);
    });
  }
  send(method: string, params: Record<string, unknown> = {}): Promise<any> {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    this.ws.close();
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  // Serve fonts + HTML locally so Chrome loads exact self-hosted fonts with zero external requests.
  const fontsDir = path.resolve('public/fonts');
  let html = '';
  const server = http.createServer((req, res) => {
    if (req.url?.startsWith('/fonts/')) {
      const file = path.join(fontsDir, path.basename(req.url));
      if (fs.existsSync(file)) {
        res.writeHead(200, { 'Content-Type': 'font/woff2' });
        fs.createReadStream(file).pipe(res);
        return;
      }
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  });
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  const port = (server.address() as any).port;
  html = buildHtml(port);

  const chromePath = findChrome();
  const userData = path.resolve('node_modules/.cache/chrome-covers');
  fs.rmSync(userData, { recursive: true, force: true });
  fs.mkdirSync(userData, { recursive: true });
  const debugPort = 9220 + Math.floor(Math.random() * 600);
  const proc = spawn(
    chromePath,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--hide-scrollbars',
      `--remote-debugging-port=${debugPort}`,
      `--user-data-dir=${userData}`,
      `--window-size=${WIDTH},${HEIGHT}`,
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  try {
    let targetWs = '';
    for (let attempt = 0; attempt < 50; attempt++) {
      try {
        const list = (await fetch(`http://127.0.0.1:${debugPort}/json/list`).then((r) => r.json())) as any[];
        const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (page) {
          targetWs = page.webSocketDebuggerUrl;
          break;
        }
      } catch {
        // wait for Chrome to bind
      }
      await new Promise((r) => setTimeout(r, 120));
    }
    if (!targetWs) throw new Error('Timed out connecting to headless Chrome CDP');

    const cdp = new CDP(targetWs);
    await cdp.open();
    await cdp.send('Page.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: WIDTH,
      height: HEIGHT,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}/` });

    // Wait for page load & fonts ready
    for (let i = 0; i < 40; i++) {
      const ready = await cdp.send('Runtime.evaluate', {
        expression: 'document.readyState === "complete" && document.fonts.status === "loaded" && document.querySelectorAll(".card").length',
        returnByValue: true,
      });
      if (ready?.result?.value === BLOG_POSTS.length) break;
      await new Promise((r) => setTimeout(r, 150));
    }
    await new Promise((r) => setTimeout(r, 250));

    let totalBytes = 0;
    for (let i = 0; i < BLOG_POSTS.length; i++) {
      const slug = BLOG_POSTS[i].slug;
      const shot = await cdp.send('Page.captureScreenshot', {
        format: 'png',
        captureBeyondViewport: true,
        clip: { x: 0, y: i * HEIGHT, width: WIDTH, height: HEIGHT, scale: 1 },
      });
      const buf = Buffer.from(shot.data, 'base64');
      fs.writeFileSync(path.join(OUT_DIR, `${slug}.png`), buf);
      totalBytes += buf.length;
    }
    cdp.close();
    console.log(`Generated ${BLOG_POSTS.length} unique 1200x750 PNG covers (${(totalBytes / 1024 / 1024).toFixed(2)} MB total, avg ${Math.round(totalBytes / BLOG_POSTS.length / 1024)} KB)`);
  } finally {
    proc.kill();
    server.close();
    try {
      fs.rmSync(userData, { recursive: true, force: true });
    } catch {
      // Chrome on Windows can hold temp profile files briefly after exit.
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
