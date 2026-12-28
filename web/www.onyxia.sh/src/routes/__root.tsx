import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
// NOTE: Loaded as a string (not as an url) so it can be inlined in the head of the shell.
import setColorSchemeAsapScript from "#/setColorSchemeAsap.js?raw";
import { SITE_TITLE, SITE_DESCRIPTION, SITE_URL } from "#/constants";

const previewImageUrl = `${SITE_URL}/preview.png`;

export const Route = createRootRoute({
    head: () => ({
        meta: [
            {
                charSet: "utf-8"
            },
            {
                name: "viewport",
                content: "width=device-width, initial-scale=1"
            },
            { title: SITE_TITLE },
            { name: "description", content: SITE_DESCRIPTION },
            { property: "og:url", content: SITE_URL },
            { property: "og:type", content: "website" },
            { property: "og:title", content: SITE_TITLE },
            { property: "og:description", content: SITE_DESCRIPTION },
            { property: "og:image", content: previewImageUrl },
            { name: "twitter:card", content: "summary_large_image" },
            { name: "twitter:title", content: SITE_TITLE },
            { name: "twitter:description", content: SITE_DESCRIPTION },
            { name: "twitter:image", content: previewImageUrl }
        ],
        links: [
            ...[
                "/fonts/FunnelDisplay/FunnelDisplay-Variable.woff2",
                "/fonts/IBMPlexMono/IBMPlexMono-SemiBold.woff2"
            ].map(href => ({
                rel: "preload",
                href,
                as: "font",
                type: "font/woff2",
                crossOrigin: "anonymous" as const
            })),
            {
                rel: "stylesheet",
                type: "text/css",
                href: "/fonts/FunnelDisplay/font.css"
            },
            { rel: "stylesheet", type: "text/css", href: "/fonts/IBMPlexMono/font.css" },
            { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }
        ]
    }),
    shellComponent: RootDocument
});

function RootDocument({ children }: { children: ReactNode }) {
    return (
        // NOTE: suppressHydrationWarning because the inline script below
        // sets attributes on <html> before React hydrates.
        <html lang="en" suppressHydrationWarning>
            <head>
                <HeadContent />
                {/*
                NOTE: This is an optimization to avoid having a white flash
                while the main app bundle is being downloaded and evaluated
                */}
                <script
                    data-script-purpose="Set dark/light mode ASAP"
                    dangerouslySetInnerHTML={{ __html: setColorSchemeAsapScript }}
                />
            </head>
            <body>
                {children}
                <Scripts />
            </body>
        </html>
    );
}
