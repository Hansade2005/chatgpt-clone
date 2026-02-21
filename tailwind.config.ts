import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "token-main-surface-primary": "var(--main-surface-primary)",
        "token-sidebar": "var(--token-sidebar)",
        "token-surface-primary": "var(--surface-primary)",
        "token-surface-secondary": "var(--surface-secondary)",
        "token-text-primary": "var(--text-primary)",
        "token-text-secondary": "var(--text-secondary)",
        "token-text-tertiary": "var(--text-tertiary)",
        "token-border": "var(--token-border)",
        "token-code-header": "var(--code-header)",
        "token-code-inline": "var(--code-inline)",
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "none",
          },
        },
        invert: {
          css: {
            "--tw-prose-body": "var(--text-primary)",
            "--tw-prose-headings": "var(--text-primary)",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
