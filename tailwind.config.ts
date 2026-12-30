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
                obsidian: {
                    bg: "#07090F",
                    surface: "#0F1420",
                    elevated: "#151C2C",
                    border: "rgba(148, 163, 184, 0.16)",
                },
                accent: {
                    cyan: "#38BDF8",
                    emerald: "#10B981",
                },
            },
            fontFamily: {
                sans: ["var(--font-sans)", "system-ui", "sans-serif"],
                mono: ["var(--font-mono)", "ui-monospace", "monospace"],
            },
        },
    },
    plugins: [],
};

export default config;
