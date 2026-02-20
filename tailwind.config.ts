import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "chat-bg": "#343541",
        "chat-sidebar": "#202123",
        "chat-input": "#40414f",
        "chat-hover": "#2a2b32",
        "chat-border": "#4d4d4f",
        "chat-user": "#343541",
        "chat-assistant": "#444654",
      },
    },
  },
  plugins: [],
};
export default config;
