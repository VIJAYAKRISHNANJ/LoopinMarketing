/**
 * Builds the favicon set and default social image from the logo (GC-06.2).
 *
 *   npm run brand:assets
 *
 * Sources:
 *   brand/logo-mark.png   the infinity mark (transparent background)
 *   brand/logo-full.png   mark + "LOOPIN MARKETING" wordmark
 *
 * Output:
 *   app/favicon.ico                    16 + 32 px
 *   public/icons/favicon-16.png        16 px
 *   public/icons/favicon-32.png        32 px
 *   public/icons/apple-touch-icon.png  180 px
 *   public/icons/icon-192.png          192 px
 *   public/icons/icon-512.png          512 px
 *   public/brand/logo-mark.png         copy used by the site header
 *   app/opengraph-image.png            1200 x 630 default share image
 *   app/twitter-image.png              same image for X / Twitter
 *
 * TEMPORARY SOURCE: the current PNGs were cut from a screenshot of the live
 * site. Replace them with the original logo files (ideally SVG, or PNG at
 * 1024 px or larger), run this script again and commit the output.
 */
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mark = await readFile(path.join(root, "brand/logo-mark.png"));
const full = await readFile(path.join(root, "brand/logo-full.png"));

const OBSIDIAN = "#050505";

await mkdir(path.join(root, "public/icons"), { recursive: true });
await mkdir(path.join(root, "public/brand"), { recursive: true });
await copyFile(
  path.join(root, "brand/logo-mark.png"),
  path.join(root, "public/brand/logo-mark.png"),
);

/** Square icon: the mark centred on a dark rounded tile so it shows on any tab colour. */
async function icon(size) {
  const radius = Math.round(size * 0.22);
  const inner = Math.round(size * (size <= 32 ? 0.92 : 0.78));
  const tile = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="${OBSIDIAN}"/></svg>`,
  );
  const art = await sharp(mark).resize(inner, inner, { fit: "inside" }).toBuffer();
  return sharp(tile)
    .composite([{ input: art, gravity: "center" }])
    .png()
    .toBuffer();
}

const sizes = {
  "favicon-16": 16,
  "favicon-32": 32,
  "apple-touch-icon": 180,
  "icon-192": 192,
  "icon-512": 512,
};
const buffers = {};
for (const [name, size] of Object.entries(sizes)) {
  buffers[name] = await icon(size);
  await writeFile(path.join(root, `public/icons/${name}.png`), buffers[name]);
}

// .ico that stores PNG images (supported by every current browser).
function toIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const entries = [];
  let offset = 6 + 16 * images.length;
  for (const { size, data } of images) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size, 0);
    e.writeUInt8(size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}
await writeFile(
  path.join(root, "app/favicon.ico"),
  toIco([
    { size: 16, data: buffers["favicon-16"] },
    { size: 32, data: buffers["favicon-32"] },
  ]),
);

// Default social share image, 1200 x 630: full logo centred on obsidian, gold base line.
const W = 1200;
const H = 630;
const background = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><radialGradient id="g" cx="50%" cy="45%" r="55%">
      <stop offset="0" stop-color="#F5C518" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#F5C518" stop-opacity="0"/>
    </radialGradient></defs>
    <rect width="100%" height="100%" fill="${OBSIDIAN}"/>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <rect x="0" y="${H - 6}" width="${W}" height="6" fill="#F5C518"/>
  </svg>`,
);
const logo = await sharp(full).resize({ height: 380, fit: "inside" }).toBuffer();
const og = await sharp(background)
  .composite([{ input: logo, gravity: "center" }])
  .png()
  .toBuffer();
await writeFile(path.join(root, "app/opengraph-image.png"), og);
await writeFile(path.join(root, "app/twitter-image.png"), og);

const alt = "LoopIn Marketing logo";
await writeFile(path.join(root, "app/opengraph-image.alt.txt"), alt);
await writeFile(path.join(root, "app/twitter-image.alt.txt"), alt);

console.log("Brand assets generated.");
