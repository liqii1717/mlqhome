import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      backgroundImage: {
        'soft-gradient': 'radial-gradient(circle at top, rgba(250,248,245,0.9), transparent 55%)',
      },
    },
  },
  plugins: [],
};

export default config;
