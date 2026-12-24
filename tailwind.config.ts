import type { Config } from 'tailwindcss'

/**
 * Shayan design system — spring-inspired minimal dark & light.
 * Accent: crisp blue. Neutrals: pure black/charcoal & clean alabaster.
 */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#f5f5f7',
          raised: '#ffffff',
          muted: '#eaeaef',
          dark: '#000000',
          'dark-raised': '#0e0e11',
          'dark-muted': '#18181c',
        },
        ink: {
          DEFAULT: '#111113',
          muted: '#6e6e73',
          faint: '#8e8e93',
          inverse: '#ffffff',
        },
        line: {
          DEFAULT: '#e2e2e7',
          strong: '#c7c7cc',
          dark: '#222227',
          'dark-strong': '#34343b',
        },
        accent: {
          DEFAULT: '#3b82f6',
          hover: '#2563eb',
          muted: '#dbeafe',
          'dark-muted': '#172554',
        },
      },
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1.25rem' }],
        sm: ['0.875rem', { lineHeight: '1.375rem' }],
        base: ['1rem', { lineHeight: '1.625rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.5rem', { lineHeight: '1.875rem' }],
        '2xl': ['2.25rem', { lineHeight: '1.3' }],
        '3xl': ['3rem', { lineHeight: '1.3' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      borderRadius: {
        sm: '0.25rem',
        DEFAULT: '0.375rem',
        md: '0.5rem',
        lg: '0.75rem',
      },
      transitionDuration: {
        theme: '200ms',
      },
      maxWidth: {
        content: '80rem',
      },
    },
  },
  plugins: [],
} satisfies Config
