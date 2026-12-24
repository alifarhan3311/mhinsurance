/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // Replaces Tailwind's default palette, so only brand colours can be used.
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      ink: { DEFAULT: '#14120E', 900: '#0A0906', 500: '#2E2B24' },
      bone: { DEFAULT: '#EFEEE8', 300: '#DEDCD2' },
      // Amber is too light for text on white or bone. Use it for shapes, or text on ink.
      amber: { DEFAULT: '#FFB648', 600: '#F5A124' },
      stone: { 600: '#5E5A51', 400: '#A7A398' },
      danger: '#B3261E',
    },
    extend: {
      fontFamily: {
        sans: ['"Inter Variable"', '"Inter Fallback"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // One word across the whole screen.
        giant: ['min(19.4vw, 30svh)', { lineHeight: '0.8', letterSpacing: '-0.065em' }],
        hero: ['clamp(2.5rem, 0.6rem + 9vw, 8.5rem)', { lineHeight: '0.94', letterSpacing: '-0.05em' }],
        display: ['clamp(2.75rem, 1.5rem + 4.6vw, 6rem)', { lineHeight: '1', letterSpacing: '-0.045em' }],
        title: ['clamp(2.125rem, 1.4rem + 2.6vw, 4rem)', { lineHeight: '1.04', letterSpacing: '-0.04em' }],
        heading: ['clamp(1.375rem, 1.25rem + 0.5vw, 1.75rem)', { lineHeight: '1.2', letterSpacing: '-0.025em' }],
        lead: ['clamp(1.125rem, 1.05rem + 0.35vw, 1.375rem)', { lineHeight: '1.55' }],
      },
      maxWidth: { container: '90rem' },
      spacing: {
        gutter: 'clamp(1.25rem, 4vw, 4rem)',
        section: 'clamp(5rem, 9vw, 9rem)',
        frame: 'clamp(0.5rem, 0.9vw, 0.875rem)',
        header: '5rem',
      },
      borderRadius: { control: '0.875rem', card: '1.25rem', panel: 'clamp(1.5rem, 2.4vw, 2.25rem)' },
      transitionTimingFunction: { reveal: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      keyframes: {
        'link-in': {
          from: { opacity: '0', transform: 'translateY(1.5rem)' },
          to: { opacity: '1', transform: 'none' },
        },
        ring: { from: { strokeDashoffset: '125.7' }, to: { strokeDashoffset: '0' } },
        marquee: { to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        ring: 'ring 6s linear forwards',
        'link-in': 'link-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};
