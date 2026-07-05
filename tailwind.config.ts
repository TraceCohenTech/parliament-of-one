import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0A0B0D',
        paper: '#F2ECE0',
        aye: '#2E9E5B',
        nay: '#C9432F',
        abstain: '#D9A441',
        wire: '#4FB3C9',
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
        mono: ['ui-monospace', 'SF Mono', 'Menlo', 'monospace'],
      },
      keyframes: {
        gavel: {
          '0%': { opacity: '0', transform: 'translateY(-8px) rotate(-2deg)' },
          '60%': { opacity: '1', transform: 'translateY(2px) rotate(0.5deg)' },
          '100%': { opacity: '1', transform: 'translateY(0) rotate(0deg)' },
        },
        pulsering: {
          '0%': { transform: 'scale(1)', opacity: '0.7' },
          '70%': { transform: 'scale(2.2)', opacity: '0' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        fadein: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        gavel: 'gavel 0.7s cubic-bezier(0.2,0.8,0.3,1) both',
        pulsering: 'pulsering 1.8s ease-out infinite',
        fadein: 'fadein 0.8s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
