/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // Replaces Tailwind's default palette, so only brand colours can be used.
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      ink: { DEFAULT: '#0B1F3A', 900: '#071526', 700: '#0B1F3A', 500: '#1C3557' },
      brand: { DEFAULT: '#0E7C66', 600: '#0A6453', 400: '#2FA68C', 50: '#E8F4F1' },
      // Gold and slate-400 are below 4.5:1 on cream. Use them for text on ink only.
      gold: { DEFAULT: '#C9A227', 400: '#E0BE4A' },
      cream: { DEFAULT: '#FAF8F4', 100: '#F3EFE8' },
      slate: { 600: '#5B6676', 400: '#8E97A3' },
      danger: '#B3261E',
    },
    extend: {
      fontFamily: {
        display: ['"Fraunces Variable"', '"Fraunces Fallback"', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', '"Inter Fallback"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        display: ['clamp(2.75rem, 1.6rem + 4.3vw, 5.5rem)', { lineHeight: '1.02', letterSpacing: '-0.035em' }],
        title: ['clamp(2.125rem, 1.5rem + 2.2vw, 3.5rem)', { lineHeight: '1.08', letterSpacing: '-0.025em' }],
        heading: ['clamp(1.375rem, 1.25rem + 0.5vw, 1.75rem)', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
        lead: ['clamp(1.125rem, 1.05rem + 0.35vw, 1.375rem)', { lineHeight: '1.55' }],
      },
      maxWidth: { container: '90rem' },
      spacing: {
        gutter: 'clamp(1.25rem, 4vw, 4rem)',
        section: 'clamp(5rem, 10.5vw, 10rem)',
        header: '5rem',
      },
      borderRadius: { control: '0.875rem', card: '1.25rem', panel: '1.75rem' },
      transitionTimingFunction: { reveal: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      keyframes: {
        'link-in': {
          from: { opacity: '0', transform: 'translateY(1.5rem)' },
          to: { opacity: '1', transform: 'none' },
        },
        marquee: { to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        'link-in': 'link-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};
