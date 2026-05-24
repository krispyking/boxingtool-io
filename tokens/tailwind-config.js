/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1A3A52',
          light: '#234B6A',
          dark: '#0F2636',
        },
        steel: {
          DEFAULT: '#3D4A54',
          light: '#566573',
          dark: '#2A343C',
        },
        cyan: {
          DEFAULT: '#00D9FF',
          light: '#33E1FF',
          dark: '#00ADCC',
        },
        copper: {
          DEFAULT: '#B87333',
          light: '#D4944F',
          dark: '#8F5A28',
        },
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'SF Mono', 'Consolas', 'monospace'],
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      boxShadow: {
        card: '0 2px 8px rgba(26, 58, 82, 0.06)',
        'card-hover': '0 8px 24px rgba(26, 58, 82, 0.10)',
        glow: '0 0 20px rgba(0, 217, 255, 0.2)',
        'glow-lg': '0 0 40px rgba(0, 217, 255, 0.35)',
      },
    },
  },
}
