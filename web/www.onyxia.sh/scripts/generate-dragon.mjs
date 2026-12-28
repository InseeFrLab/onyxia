// Generates src/assets/dragon.svg, the animated illustration of the hero section.
//
// The dragon is made of blocks, like the logo. It is drawn from the map below,
// which reproduces the "onyxia-image-simple" artwork of the Figma file.
// The blocks assemble from the center when the image loads, then shimmer.
//
// Usage: node scripts/generate-dragon.mjs

import { writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// L: light, B: base, D: dark, X: darkest, W: white (eye, teeth and claws)
const map = `
                BLB  DBBBBLB
              BDDBLLBDDBBBLLD
             BLLLBLLBBDBBLLLD
             LDLDDDLBBBBBLLDD
             LBBLWLBBBBBLDLDL
            LBBBWDBBBLLDBDLDL
            LBBBBBBBLLDWBDDLX
  BL       BLLBBBBLDWLDDDBD
 DBL       BLLLBBLDDWWWDD
 LBL        LLLLDDLDWWWDD
XLLLX       LLLLLLLDWWWWD
BLLLD    LLLDLLDXXLLDDDDDD
LLLLLLLLBBLLLLLBBDXDDLLLDDLD
BLLLLLLBBBBLLDLLBBDXDLLLLDDDD
 DLLLLBBBBBBLLDLLLBBDBLLBDDBB
 LLLLLBBBBBBLLDDDLLLBDDDBBBLB
  DDLLBBBBBBLLLDDWDDLLBDDBBBL
  DDLLBBBLLLLLLDDDDDDLLLBBBLD
  BDLLLBBLLLLLLDDDDDW DDLLL
   LDLLBLLDLLLLDDDDDWD
    DLLLLLDDDLLLDDDDWDD
     DLLLLDDDLLLLDD  DDL
     DLLLDDDDDDDDDDL DD
     DDLLDDDDDDDWWD
    BDDDDDDDDDDWWWD
    DLDDWD   BDWWWDX
    DLDDW     DDDDDDL
    LLLLLDL   DDDDDDDD
    LLLDLDDD   DDDDDDL
     DLLDLDDL   DDD
      DLWDDWW
      DDDWW
`;

// Size of a block and of the space between two blocks, as in the artwork.
const BLOCK = 16;
const GAP = 8;
const PITCH = BLOCK + GAP;

/**
 * For each kind of block: its color and the color it briefly turns to when it shimmers.
 * The oranges are the theme's accent colors (primary-700 to primary-500), plus the
 * artwork's lighter tint. The white blocks follow the theme so that they stay
 * visible in light mode; they dim instead of changing color.
 */
const kinds = {
    L: { fill: "#FF7652", shimmerFill: "#FE3711" },
    B: { fill: "#FE3711", shimmerFill: "#FF7652" },
    D: { fill: "#D9270C", shimmerFill: "#FE3711" },
    X: { fill: "#B21E07", shimmerFill: "#D9270C" },
    W: {
        fill: "#F4EBE3",
        themeClass: "fill:theme.colors.useCases.contents['content-primary']"
    }
};

const rows = map.split("\n").slice(1, -1);
const columnCount = Math.max(...rows.map(row => row.length));
const width = columnCount * PITCH - GAP;
const height = rows.length * PITCH - GAP;

const blocks = rows.flatMap((row, y) =>
    [...row].flatMap((kind, x) => (kind === " " ? [] : [{ kind, x, y }]))
);

// A seeded generator so that the output is the same on every run.
const random = (() => {
    let seed = 0x0a11ce;
    return () => {
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
})();

const format = value => `${Number(value.toFixed(2))}`.replace(/^(-?)0\./, "$1.");

const center = { x: (columnCount - 1) / 2, y: (rows.length - 1) / 2 };
const maxDistance = Math.max(
    ...blocks.map(({ x, y }) => Math.hypot(x - center.x, y - center.y))
);

const groups = Object.entries(kinds).map(([kind, { fill, themeClass }]) => {
    const rects = blocks
        .filter(block => block.kind === kind)
        .map(({ x, y }) => {
            const distance = Math.hypot(x - center.x, y - center.y) / maxDistance;
            // When the block appears: the further from the center the later.
            const appearDelay = distance * 0.9 + random() * 0.25;
            // How often the block shimmers, and where it starts in that cycle.
            const shimmerPeriod = 4 + random() * 7;
            const shimmerDelay = -random() * shimmerPeriod;

            return `<rect x="${x * PITCH}" y="${y * PITCH}" width="${BLOCK}" height="${BLOCK}" style="--a:${format(appearDelay)}s;--p:${format(shimmerPeriod)}s;--s:${format(shimmerDelay)}s"/>`;
        });

    const className = [`dragon-${kind}`, themeClass].filter(Boolean).join(" ");

    return [`<g class="${className}" fill="${fill}">`, ...rects, "</g>"].join("\n");
});

// NOTE: The SVG is inlined in the page, hence the "dragon-" prefix on every name.
const style = `
.dragon-blocks rect {
    transform-box: fill-box;
    transform-origin: center;
    animation:
        dragon-appear .5s cubic-bezier(.2, .9, .3, 1.3) var(--a) both,
        dragon-dim var(--p) ease-in-out var(--s) infinite;
}
${Object.entries(kinds)
    .filter(([, { shimmerFill }]) => shimmerFill !== undefined)
    .map(
        ([kind, { fill, shimmerFill }]) => `.dragon-${kind} rect { animation-name: dragon-appear, dragon-shimmer-${kind}; }
@keyframes dragon-shimmer-${kind} {
    0%, 80%, 100% { fill: ${fill}; }
    87%, 93% { fill: ${shimmerFill}; }
}`
    )
    .join("\n")}
@keyframes dragon-appear {
    from { opacity: 0; transform: scale(0); }
}
@keyframes dragon-dim {
    0%, 80%, 100% { fill-opacity: 1; }
    87%, 93% { fill-opacity: .35; }
}
@media (prefers-reduced-motion: reduce) {
    .dragon-blocks rect { animation: none; }
}
`;

const svg = `<!-- Generated by scripts/generate-dragon.mjs, do not edit by hand. -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" fill="none">
<style>${style}</style>
<g class="dragon-blocks">
${groups.join("\n")}
</g>
</svg>
`;

const outputFilePath = resolve(
    dirname(fileURLToPath(import.meta.url)),
    "..",
    "src",
    "assets",
    "dragon.svg"
);

await writeFile(outputFilePath, svg);

console.log(`${outputFilePath}: ${blocks.length} blocks, ${svg.length} bytes`);
