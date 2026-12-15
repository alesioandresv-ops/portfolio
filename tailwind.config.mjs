/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Manrope', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        base: '#070b14',
        surface: '#0d1424',
        ink: '#e8eefc',
        muted: '#9aa7c2',
        accent: '#4ef2d6',
        accent2: '#7c8cff',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(78,242,214,0.25), 0 10px 40px -10px rgba(78,242,214,0.35)',
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(124,140,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(124,140,255,0.08) 1px, transparent 1px)',
      }
    },
  },
  plugins: [],
}
