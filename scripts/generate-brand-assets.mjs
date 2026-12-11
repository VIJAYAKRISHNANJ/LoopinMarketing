/**
 * Builds the favicon set and default social image from brand/logo-mark.svg (GC-06.2).
 *
 *   npm run brand:assets
 *
 * Output:
 *   app/favicon.ico                    16 + 32 px
 *   public/icons/favicon-16.png        16 px
 *   public/icons/favicon-32.png        32 px
 *   public/icons/apple-touch-icon.png  180 px
 *   public/icons/icon-192.png          192 px
 *   public/icons/icon-512.png          512 px
 *   app/opengraph-image.png            1200 x 630 default share image
 *   app/twitter-image.png              same image for X / Twitter
 *
 * Run it again whenever the logo or brand colours change, then commit the output.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const markSvg = await readFile(path.join(root, "brand/logo-mark.svg"));

const BLACK = "#000000";
const GOLD = "#F2C14E";
const GREY = "#A8A8A8";

await mkdir(path.join(root, "public/icons"), { recursive: true });

const png = (size) => sharp(markSvg, { density: 1200 }).resize(size, size).png().toBuffer();

const sizes = {
  "favicon-16": 16,
  "favicon-32": 32,
  "apple-touch-icon": 180,
  "icon-192": 192,
  "icon-512": 512,
};
const buffers = {};
for (const [name, size] of Object.entries(sizes)) {
  buffers[name] = await png(size);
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
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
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

// Default social share image, 1200 x 630.
const W = 1200;
const H = 630;
const background = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="100%" height="100%" fill="${BLACK}"/>
  <rect x="0" y="${H - 8}" width="${W}" height="8" fill="${GOLD}"/>
  <text x="96" y="352" font-family="Cormorant, Georgia, 'Times New Roman', serif" font-size="96" font-weight="600" fill="#FFFFFF">LoopIn Marketing</text>
  <text x="100" y="420" font-family="'Instrument Sans', Arial, Helvetica, sans-serif" font-size="30" letter-spacing="6" fill="${GREY}">DIGITAL MARKETING AGENCY</text>
</svg>`);
const markForOg = await png(120);
const og = await sharp(background)
  .composite([{ input: markForOg, left: 96, top: 150 }])
  .png()
  .toBuffer();
await writeFile(path.join(root, "app/opengraph-image.png"), og);
await writeFile(path.join(root, "app/twitter-image.png"), og);

const alt = "LoopIn Marketing – Digital Marketing Agency";
await writeFile(path.join(root, "app/opengraph-image.alt.txt"), alt);
await writeFile(path.join(root, "app/twitter-image.alt.txt"), alt);

console.log("Brand assets generated.");
