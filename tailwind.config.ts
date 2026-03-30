import type { Config } from "tailwindcss";

export default {
    content: ["./app.vue", "./pages/**/*.vue", "./components/**/*.vue", "./layouts/**/*.vue", "./composables/**/*.ts"],
    theme: {
        extend: {
            colors: {
                nuxt: {
                    DEFAULT: "#00dc82",
                    dark: "#00b368",
                    light: "#00f090",
                },
            },
            fontFamily: {
                sans: ["Segoe UI", "system-ui", "sans-serif"],
            },
        },
    },
} satisfies Config;
