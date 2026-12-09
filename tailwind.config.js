/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    // At 640-1279px the container is as wide as the viewport, so without padding the
    // tablet layout ran edge to edge. Phones (<640) and wide desktop (>=1280) keep 0.
    // Explicit px-* utilities on a container still win over this.
    container: {
      padding: { sm: "1.5rem", lg: "1.5rem", xl: "0" },
    },
    extend: {
      fontFamily: {
        archivo: ["Archivo", "sans-serif"],
      },
      colors: {
        "custom-black": {
          900: "#001a00",
        },
        "custom-green": {
          DEFAULT: "#badad5",
          dark: "#a6b6e0",
        },
        "custom-blue": "#a6b6e0",
        "custom-dark": "#233d36",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
