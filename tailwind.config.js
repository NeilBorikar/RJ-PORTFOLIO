export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: "#0a0e27",
          surface: "#10172a",
          card: "#151e3f",
          border: "#1f2d5c"
        },
        primary: {
          purple: "#7c3aed",
          cyan: "#06b6d4",
          pink: "#ec4899",
          blue: "#3b82f6",
          violet: "#8b5cf6"
        },
        accent: {
          glow: "rgba(124, 58, 237, 0.2)",
          glassBorder: "rgba(255, 255, 255, 0.08)"
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-hero': 'linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
        'glow-purple': 'radial-gradient(circle at 20% 50%, rgba(124, 58, 237, 0.15) 0%, transparent 50%)',
        'glow-cyan': 'radial-gradient(circle at 80% 20%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)',
      },
      boxShadow: {
        'glow-sm': '0 0 20px rgba(124, 58, 237, 0.15)',
        'glow-md': '0 0 40px rgba(124, 58, 237, 0.2)',
        'glow-lg': '0 0 60px rgba(124, 58, 237, 0.25)',
        'glow-cyan': '0 0 40px rgba(6, 182, 212, 0.15)',
        'glass': '0 8px 32px rgba(31, 38, 135, 0.1)',
      },
      backdropBlur: {
        'glass': '20px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'shimmer': 'shimmer 8s infinite',
        'scroll-down': 'scrollDown 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        scrollDown: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(10px)' },
        }
      },
      transitionDuration: {
        '2000': '2000ms',
      },
      spacing: {
        'section': '6rem',
      },
      fontFamily: {
        'sans': ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      }
    }
  },
  plugins: [],
}