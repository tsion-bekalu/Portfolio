export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { bg: "#FDFBF8", paper: "#FFFFFF", ink: "#1F1B18",
      sand: "rgb(var(--tint) / <alpha-value>)", accent: "rgb(var(--accent) / <alpha-value>)", btn: "rgb(var(--btn) / <alpha-value>)" },
    fontFamily: { display: ["Plus Jakarta Sans", "system-ui", "sans-serif"], sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"] },
    boxShadow: { soft: "0 8px 24px -12px rgba(31,27,24,.2)" }
  } }
};
