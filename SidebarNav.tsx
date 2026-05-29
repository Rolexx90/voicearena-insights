@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  --font-display: "Space Grotesk", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
  
  --color-arena-bg: #f8fafc;
  --color-arena-card: #ffffff;
  --color-arena-text: #0f172a;
}

@layer base {
  body {
    background-color: var(--color-arena-bg);
    color: var(--color-arena-text);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
  }
}

