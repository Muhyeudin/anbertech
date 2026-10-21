/**
 * Rasterises the AnberTech mark into the PNG and ICO files the app needs.
 * Run with `npm run brand:assets` after editing app/icon.svg.
 *
 * Outputs:
 *   app/favicon.ico              multi-size ICO (16, 32, 48)
 *   app/apple-icon.png           180px apple touch icon
 *   public/icons/icon-192.png    manifest icon
 *   public/icons/icon-512.png    manifest icon
 *   public/icons/icon-maskable-512.png  manifest maskable icon (safe-zone padding)
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const markSvg = await readFile(path.join(root, "app", "icon.svg"));
const BACKGROUND = { r: 7, g: 11, b: 26, alpha: 1 }; // #070B1A

/** Renders the mark at `size` px. `fill` is the share of the canvas it covers. */
async function renderMark(size, { fill, background }) {
  const markSize = Math.round(size * fill);
  const offset = Math.round((size - markSize) / 2);
  const mark = await sharp(markSvg, { density: 1024 }).resize(markSize, markSize).png().toBuffer();

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: background ?? { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: mark, top: offset, left: offset }])
    .png()
    .toBuffer();
}

/** Packs PNG buffers into an ICO container. PNG-in-ICO is supported by all current browsers. */
function buildIco(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  let offset = header.length;
  images.forEach(({ size, png }, index) => {
    const entry = 6 + index * 16;
    header.writeUInt8(size === 256 ? 0 : size, entry);
    header.writeUInt8(size === 256 ? 0 : size, entry + 1);
    header.writeUInt8(0, entry + 2);
    header.writeUInt8(0, entry + 3);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });

  return Buffer.concat([header, ...images.map((image) => image.png)]);
}

const favicons = await Promise.all(
  [16, 32, 48].map(async (size) => ({ size, png: await renderMark(size, { fill: 0.9 }) })),
);
await writeFile(path.join(root, "app", "favicon.ico"), buildIco(favicons));

await writeFile(
  path.join(root, "app", "apple-icon.png"),
  await renderMark(180, { fill: 0.7, background: BACKGROUND }),
);

await writeFile(
  path.join(root, "public", "icons", "icon-192.png"),
  await renderMark(192, { fill: 0.8 }),
);
await writeFile(
  path.join(root, "public", "icons", "icon-512.png"),
  await renderMark(512, { fill: 0.8 }),
);
await writeFile(
  path.join(root, "public", "icons", "icon-maskable-512.png"),
  await renderMark(512, { fill: 0.6, background: BACKGROUND }),
);

console.log("Brand assets generated.");
