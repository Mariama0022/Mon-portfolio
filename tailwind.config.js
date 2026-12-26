/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: {
          DEFAULT: 'rgb(var(--paper) / <alpha-value>)',
          subtle: 'rgb(var(--paper-subtle) / <alpha-value>)',
          elevated: 'rgb(var(--paper-elevated) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
          secondary: 'rgb(var(--ink-secondary) / <alpha-value>)',
          muted: 'rgb(var(--ink-muted) / <alpha-value>)',
          faint: 'rgb(var(--ink-faint) / <alpha-value>)',
        },
        rule: {
          DEFAULT: 'rgb(var(--rule) / <alpha-value>)',
          strong: 'rgb(var(--rule-strong) / <alpha-value>)',
        },
        burgundy: {
          DEFAULT: 'rgb(var(--burgundy) / <alpha-value>)',
          hover: 'rgb(var(--burgundy-hover) / <alpha-value>)',
          soft: 'rgb(var(--burgundy-soft) / <alpha-value>)',
          fg: 'rgb(var(--burgundy-fg) / <alpha-value>)',
        },
        olive: {
          DEFAULT: 'rgb(var(--olive) / <alpha-value>)',
        },
      },
      animation: {
        'editorial-in': 'editorialIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
      keyframes: {
        editorialIn: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
