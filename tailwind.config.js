/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#000000',
        ink: '#070707',
        band: '#0a0a0a',
        story: '#0c0c0c',
        surface: '#121212',
        'surface-2': '#18181a',
        heading: '#f4f4f4',
        muted: '#9a9a97',
        'muted-2': '#767673',
        signal: '#feffb3',
        telemetry: '#22c55e',
        line: 'rgba(255, 255, 255, 0.10)',
        'line-faint': 'rgba(255, 255, 255, 0.05)',
        'line-strong': 'rgba(255, 255, 255, 0.35)',
        // Authentic FairShare Mobile App tokens (used inside the phone simulation viewport)
        'app-bg': '#F6F6F8',
        'app-ink': '#0B0B0C',
        'app-surface': '#FFFFFF',
        'app-low': '#F4F4F6',
        'app-mid': '#ECECEF',
        'app-muted': '#52525B',
        'app-border': '#D4D4D8',
        'app-success': '#15803D',
        'app-success-bg': '#DCFCE7',
        'app-success-ink': '#14532D',
        'app-warning': '#B45309',
        'app-warning-bg': '#FEF3C7',
        'app-warning-ink': '#78350F',
      },
      fontFamily: {
        sans: ['"Rethink Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        label: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        mono: ['"Geist Mono"', '"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        // Mobile app simulation typography matching mobile/tailwind.config.js
        'app-display': ['"Red Hat Text"', 'system-ui', 'sans-serif'],
        'app-body': ['"Instrument Sans"', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        terra: 'cubic-bezier(0.22, 1, 0.36, 1)',
        'terra-in-out': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
    },
  },
  plugins: [],
};
