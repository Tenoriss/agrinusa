module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: {
          DEFAULT: "#2D5016", // Deep forest green - agricultural authority and growth
          50: "#F0F4ED",
          100: "#D9E5CC",
          200: "#B8CFA0",
          300: "#96B874",
          400: "#7AA252",
          500: "#5E8C30",
          600: "#4A7026",
          700: "#36541C",
          800: "#223812",
          900: "#0E1C08",
        },
        // Secondary Colors
        secondary: {
          DEFAULT: "#8B4513", // Rich soil brown - traditional wisdom and stability
          50: "#F5F0EB",
          100: "#E6D4C4",
          200: "#D4B59A",
          300: "#C19670",
          400: "#B17D51",
          500: "#A16432",
          600: "#8B4513",
          700: "#6B350F",
          800: "#4B250B",
          900: "#2B1507",
        },
        // Accent Colors
        accent: {
          DEFAULT: "#F4A460", // Golden harvest - prosperity and achievement moments
          50: "#FEF9F4",
          100: "#FDEEE0",
          200: "#FBDCC1",
          300: "#F8C9A2",
          400: "#F6B681",
          500: "#F4A460",
          600: "#E08A3F",
          700: "#CC701E",
          800: "#A85A18",
          900: "#844412",
        },
        // Background Colors
        background: "#FEFEFE", // Clean canvas - content clarity and breathing room
        surface: "#F8F6F3", // Warm neutral - subtle content separation and depth
        // Text Colors
        text: {
          primary: "#1A1A1A", // Strong readability - extended content consumption comfort
          secondary: "#666666", // Clear hierarchy - supporting information without distraction
        },
        // Status Colors
        success: {
          DEFAULT: "#228B22", // Healthy crop green - positive reinforcement and growth
          50: "#F0F8F0",
          100: "#D4EDD4",
          200: "#A9DBA9",
          300: "#7EC97E",
          400: "#53B753",
          500: "#228B22",
          600: "#1E7A1E",
          700: "#1A691A",
          800: "#165816",
          900: "#124712",
        },
        warning: {
          DEFAULT: "#FF8C00", // Sunset orange - attention without agricultural alarm
          50: "#FFF5E6",
          100: "#FFE6B3",
          200: "#FFD480",
          300: "#FFC24D",
          400: "#FFB01A",
          500: "#FF8C00",
          600: "#E67A00",
          700: "#CC6800",
          800: "#B35600",
          900: "#994400",
        },
        error: {
          DEFAULT: "#CD5C5C", // Gentle earth red - helpful guidance over harsh criticism
          50: "#F9F2F2",
          100: "#F0DADA",
          200: "#E1B5B5",
          300: "#D29090",
          400: "#C36B6B",
          500: "#CD5C5C",
          600: "#B84848",
          700: "#A33434",
          800: "#8E2020",
          900: "#790C0C",
        },
        // Border Colors
        border: {
          DEFAULT: "#E5E5E5",
          accent: "#F4A460", // Golden harvest border
        },
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'], // Headlines and CTAs
        'source-sans': ['Source Sans Pro', 'sans-serif'], // Body text
        merriweather: ['Merriweather', 'serif'], // Accents and quotes
      },
      boxShadow: {
        'subtle': '0 4px 12px rgba(45, 80, 22, 0.1)', // Natural lighting effect
        'strong': '0 8px 24px rgba(45, 80, 22, 0.15)', // Modal and primary CTA elevation
      },
      transitionDuration: {
        '300': '300ms', // Gentle transitions for agricultural workflow efficiency
      },
      transitionTimingFunction: {
        'ease-out': 'ease-out', // Natural response feeling
      },
    },
  },
  plugins: [],
}