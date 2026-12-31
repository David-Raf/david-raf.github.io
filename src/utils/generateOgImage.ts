import satori from 'satori';
import { html } from 'satori-html';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// ---- Settings you can change ----
const NAME = 'David Rafalski';
const TOP_COLOR = '#24446f';    // background, top left
const BOTTOM_COLOR = '#16233f'; // background, bottom right
const ACCENT = '#60a5fa';   // ringdown color
const CYCLES = 5;           // how many swings before the curve reaches the edge
const DECAY = 3.4;          // higher = settles sooner
const HEIGHT = 150;         // height of the first swing (px)

async function loadGoogleFont(font: string, text: string) {
    const API = `https://fonts.googleapis.com/css2?family=${font}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(API, {
        headers: { "User-Agent": "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1" }
    })).text();
    const resource = css.match(/src: url\((.+)\) format\('(opentype|truetype)'\)/);
    if (!resource) throw new Error("Failed to download dynamic font");
    const res = await fetch(resource[1]);
    return res.arrayBuffer();
}

// A damped oscillation, drawn from the left margin to the right edge
function ringdown() {
    const left = 80, right = 1210, middle = 485, steps = 400;
    let path = '';
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = middle - HEIGHT * Math.exp(-DECAY * t) * Math.sin(2 * Math.PI * CYCLES * t);
        path += `${i ? 'L' : 'M'}${(left + (right - left) * t).toFixed(1)} ${y.toFixed(1)}`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
        <path d="M0 ${middle}H1200" stroke="#64748b" stroke-width="2" stroke-dasharray="4 12"/>
        <path d="${path}" fill="none" stroke="${ACCENT}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
    return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

const curve = ringdown();
const logo = `data:image/svg+xml;base64,${readFileSync(resolve('public/logo.svg')).toString('base64')}`;

export async function generateOgImage(title: string, subtitle: string) {
    const textToLoad = title + subtitle + NAME + "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 -…";
    const interBold = await loadGoogleFont("Inter:wght@700", textToLoad);
    const serifBold = await loadGoogleFont("Source+Serif+4:wght@700", textToLoad);

    // Longer titles get smaller text so they always fit on two lines
    const size = title.length <= 24 ? 88 : title.length <= 48 ? 68 : 54;
    const shown = title.length > 80 ? title.slice(0, 77).trimEnd() + '…' : title;
    const label = subtitle === NAME ? 'E-Portfolio' : subtitle;

    const markup = html`
        <div style="background-image: linear-gradient(135deg, ${TOP_COLOR}, ${BOTTOM_COLOR}); width: 1200px; height: 630px; display: flex; position: relative; font-family: 'Inter';">
            <img src="${curve}" style="position: absolute; top: 0; left: 0; width: 1200px; height: 630px;" />
            <div style="display: flex; flex-direction: column; width: 1200px; padding: 60px 80px;">
                <div style="display: flex; align-items: center;">
                    <img src="${logo}" style="width: 92px; height: 92px; border-radius: 46px; border: 3px solid ${ACCENT};" />
                    <div style="display: flex; flex-direction: column; margin-left: 24px;">
                        <span style="color: #f1f5f9; font-size: 32px; font-weight: 700;">${NAME}</span>
                        <span style="color: #b6c4d8; font-size: 24px; font-weight: 700; margin-top: 4px;">${label}</span>
                    </div>
                </div>
                <div style="display: flex; color: #ffffff; font-family: 'Source Serif 4'; font-size: ${size}px; font-weight: 700; line-height: 1.2; margin-top: 26px; max-width: 1040px;">
                    ${shown}
                </div>
            </div>
        </div>
    `;

    const svg = await satori(markup as any, {
        width: 1200,
        height: 630,
        fonts: [
            { name: "Inter", data: interBold, weight: 700, style: "normal" },
            { name: "Source Serif 4", data: serifBold, weight: 700, style: "normal" },
        ],
    });

    return new Uint8Array(new Resvg(svg).render().asPng());
}
