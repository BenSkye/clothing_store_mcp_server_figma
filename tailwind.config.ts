import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#f6f6f6',
        surface: '#ffffff',
        text: '#000000',
        muted: 'rgba(0, 0, 0, 0.6)',
        border: 'rgba(0, 0, 0, 0.1)',
        accent: '#111111',
        soft: '#f0f0f0'
      },
      boxShadow: {
        card: '0 10px 30px rgba(0, 0, 0, 0.06)'
      },
      backgroundImage: {
        hero: 'linear-gradient(135deg, #f7f7f7 0%, #ededed 100%)',
        banner: 'linear-gradient(135deg, #111111 0%, #2b2b2b 100%)'
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Arial', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;