/** @type {import('tailwindcss').Config} */
// Design tokens extracted directly from the Stitch export (DESIGN.md + code.html).
// These are the REAL colors your generated screens used, so the React build
// matches the Figma/Stitch look exactly.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Core surfaces
        surface: '#fff8f6',
        'surface-bright': '#fff8f6',
        'surface-dim': '#e3d8d4',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#fdf1ed',
        'surface-container': '#f7ebe8',
        'surface-container-high': '#f2e6e2',
        'surface-container-highest': '#ece0dd',
        // Text
        'on-surface': '#201a18',
        'on-surface-variant': '#4e463a',
        'inverse-surface': '#352f2d',
        'inverse-on-surface': '#faeeeb',
        outline: '#7f7668',
        'outline-variant': '#d1c5b5',
        // Primary = deep bronze-gold (Lumière = light/prestige)
        primary: '#765a26',
        'on-primary': '#ffffff',
        'primary-container': '#c9a66b',
        'on-primary-container': '#533b09',
        'inverse-primary': '#e6c184',
        'primary-fixed': '#ffdea9',
        'primary-fixed-dim': '#e6c184',
        'on-primary-fixed': '#271900',
        // Secondary = blush
        secondary: '#735855',
        'on-secondary': '#ffffff',
        'secondary-container': '#fcd7d3',
        'on-secondary-container': '#785c59',
        'secondary-fixed': '#ffdad6',
        'secondary-fixed-dim': '#e2beba',
        // Tertiary = sage (availability / positive)
        tertiary: '#566342',
        'on-tertiary': '#ffffff',
        'tertiary-container': '#a2b089',
        'on-tertiary-container': '#374325',
        // Semantic
        error: '#ba1a1a',
        'on-error': '#ffffff',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',
        background: '#fff8f6',
        'on-background': '#201a18',
        'surface-variant': '#ece0dd',
      },
      fontFamily: {
        display: ['"Libre Caslon Text"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'headline-lg': ['56px', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'headline-md': ['40px', { lineHeight: '1.2' }],
        'headline-sm': ['28px', { lineHeight: '1.3' }],
        'headline-lg-mobile': ['36px', { lineHeight: '1.2' }],
        'body-lg': ['18px', { lineHeight: '1.6' }],
        'body-md': ['16px', { lineHeight: '1.6' }],
        'body-sm': ['14px', { lineHeight: '1.5' }],
        'label-md': ['15px', { lineHeight: '1', letterSpacing: '0.3px' }],
        caption: ['12px', { lineHeight: '1.4' }],
      },
      spacing: {
        xs: '4px',
        sm: '12px',
        md: '24px',
        lg: '48px',
        xl: '80px',
        gutter: '24px',
        'margin-mobile': '16px',
      },
      maxWidth: {
        'container-max': '1200px',
      },
      borderRadius: {
        sm: '0.25rem',
        DEFAULT: '0.5rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.5rem',
        full: '9999px',
      },
      boxShadow: {
        card: '0 8px 24px rgba(43, 37, 35, 0.06)',
        'card-hover': '0 12px 32px rgba(43, 37, 35, 0.10)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out',
      },
    },
  },
  plugins: [],
}
