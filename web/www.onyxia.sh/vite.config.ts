import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { defineConfig, defaultClientConditions, defaultServerConditions } from "vite";
import viteReact from "@vitejs/plugin-react";

export default defineConfig({
    server: {
        port: 3000
    },
    resolve: {
        tsconfigPaths: true,
        // Consume the local copy of onyxia-ui from its sources.
        conditions: ["onyxia-source", ...defaultClientConditions],
        dedupe: [
            "react",
            "react-dom",
            "@emotion/react",
            "@emotion/styled",
            "@mui/material",
            "@mui/system",
            "tss-react"
        ]
    },
    ssr: {
        // Only relevant for rendering the shell.
        resolve: {
            conditions: ["onyxia-source", ...defaultServerConditions]
        }
    },
    plugins: [
        tanstackStart({
            // onyxia-ui does not support SSR: only the shell (src/routes/__root.tsx)
            // is rendered at build time, everything under src/routes/_app is client only.
            spa: {
                enabled: true
            }
        }),
        viteReact()
    ]
});
