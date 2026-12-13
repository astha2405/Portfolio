import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'void-bg': '#090914',
        'surface-panel': '#111124',
        'surface-elevated': '#181832',
        'surface-inset': '#0D0D1C',
        'neon-pink': '#F05ACB',
        'on-neon-pink': '#090914',
        'electric-purple': '#8B70FF',
        'on-electric-purple': '#090914',
        'purple-deep': '#32009A',
        'purple-muted': '#AF9EFF',
        'pixel-green': '#43F5A0',
        'on-pixel-green': '#090914',
        'soft-white': '#EDE5F3',
        'text-muted': '#ACA9B9',
        'border-subtle': '#302F3C',
      },
      borderRadius: {
        none: '0px',
        sm: '2px',
        DEFAULT: '4px',
        md: '6px',
        lg: '8px',
        full: '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        section: '48px',
        'page-margin': '24px',
      },
      fontFamily: {
        display: ['"Press Start 2P"', 'sans-serif'],
        headline: ['"Press Start 2P"', 'sans-serif'],
        title: ['"Press Start 2P"', 'sans-serif'],
        body: ['"Space Grotesk"', 'sans-serif'],
        label: ['"JetBrains Mono"', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['38px', { lineHeight: '52px', letterSpacing: '1.5px', fontWeight: '400' }],
        'display-lg-mobile': ['22px', { lineHeight: '32px', letterSpacing: '1px', fontWeight: '400' }],
        'headline-lg': ['20px', { lineHeight: '30px', letterSpacing: '1px', fontWeight: '400' }],
        'headline-md': ['14px', { lineHeight: '22px', letterSpacing: '0.75px', fontWeight: '400' }],
        'title-sm': ['11px', { lineHeight: '18px', letterSpacing: '0.5px', fontWeight: '400' }],
        'body-lg': ['17px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['15px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'label-mono': ['13px', { lineHeight: '20px', letterSpacing: '0.5px', fontWeight: '600' }],
        'label-xs': ['10px', { lineHeight: '16px', letterSpacing: '0.5px', fontWeight: '400' }],
      },
      transitionDuration: {
        'button-snap': '120ms',
        'panel-enter': '350ms',
      },
      transitionDelay: {
        'button-snap': '0ms',
        'panel-enter': '0ms',
      },
      transitionTimingFunction: {
        'button-snap': 'ease-out',
        'panel-enter': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
  plugins: [forms],
};
