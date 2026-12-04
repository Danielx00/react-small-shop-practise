/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        content: 'var(--text)',
        muted: 'var(--muted)',
        subtle: 'var(--subtle)',
        line: 'var(--border)',
        field: 'var(--input-border)',
        'field-bg': 'var(--input-bg)',
        accent: 'var(--accent)',
        'on-accent': 'var(--on-accent)',
        'active-bg': 'var(--active-bg)',
        'active-text': 'var(--active-text)',
        danger: 'var(--error)',
        sale: 'var(--sale)',
        'ok-bg': 'var(--ok-bg)',
        'ok-text': 'var(--ok-text)',
        'info-bg': 'var(--info-bg)',
        'info-text': 'var(--info-text)',
        tile: {
          indigo: 'var(--tile-indigo)',
          sky: 'var(--tile-sky)',
          amber: 'var(--tile-amber)',
          emerald: 'var(--tile-emerald)',
          rose: 'var(--tile-rose)',
        },
        'title-button': 'var(--title-button)',
      },
    },
  },
  plugins: [],
};
