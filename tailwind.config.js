/** @type {import('tailwindcss').Config} */

// System font first: SF Pro on Apple devices, Inter elsewhere (see docs/REDESIGN.md)
const SANS = [
  '-apple-system',
  'BlinkMacSystemFont',
  '"SF Pro Text"',
  '"SF Pro"',
  '"Inter"',
  'system-ui',
  '"Segoe UI"',
  'Roboto',
  '"Helvetica Neue"',
  'Arial',
  'sans-serif',
];
const DISPLAY = [
  '-apple-system',
  'BlinkMacSystemFont',
  '"SF Pro Display"',
  '"SF Pro"',
  '"Inter"',
  'system-ui',
  '"Segoe UI"',
  'Roboto',
  'sans-serif',
];

export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: SANS,
        display: DISPLAY,
        // The serif headline face was retired on 11 Dec 2026; keep the key so any
        // leftover font-serif class renders in the display face, never a serif
        serif: DISPLAY,
        mono: ['ui-monospace', '"SF Mono"', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      colors: {
        accent: {
          DEFAULT: '#e63926', // brand vermilion: fills, dots, text on black
          fill: '#cc2f1d', // holds white text at 5.3:1
          ink: '#b8291a', // vermilion as text on white (6.2:1)
        },
        ink: {
          DEFAULT: '#0a0a0a',
          soft: '#1d1d1f',
        },
        mist: '#f5f5f7',
        graphite: '#141416',
      },
      borderRadius: {
        sheet: '34px',
        panel: '28px',
        card: '24px',
        control: '12px',
      },
      transitionTimingFunction: {
        'apple-out': 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
    },
  },
  plugins: [],
};
