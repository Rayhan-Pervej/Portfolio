import type { Config } from 'tailwindcss';

/** Black page with a faint grid and glass cards. Values are in globals.css, for dark and light. */
const config: Config = {
  content: ['./src/components/**/*.{ts,tsx}', './src/app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        page: 'var(--page)',
        glass: 'var(--glass)',
        well: 'var(--well)',
        solid: 'var(--solid)',
        line: 'var(--line)',
        edge: 'var(--edge)',
        ink: 'var(--ink)',
        quiet: 'var(--quiet)',
        accent: 'var(--accent)',
        result: 'var(--result)',
        cyan: 'var(--cyan)',
        question: 'var(--question)',
        dot: 'var(--dot)',
        rated: 'var(--rated)',
      },
      fontFamily: {
        sans: ['var(--font-grotesk)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        ring: 'spin 8s linear infinite',
      },
      keyframes: {
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
      },
    },
  },
  plugins: [],
};

export default config;
