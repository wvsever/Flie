/**
 * Synthetic site photos for the demo company: procedural textures of brick,
 * floor tiles, concrete, insulation boards and formwork, encoded as PNG with
 * node:zlib. Nothing is taken from a real site or person, and no image
 * library is needed. Each image is deterministic for its seed.
 */
import { crc32, deflateSync } from 'node:zlib';

export type PhotoScene = 'brick' | 'tiles' | 'concrete' | 'insulation' | 'formwork';

const WIDTH = 640;
const HEIGHT = 480;

type Rgb = readonly [number, number, number];

function prng(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp = (value: number): number => Math.max(0, Math.min(255, Math.round(value)));
const shade = (colour: Rgb, delta: number): Rgb => [
  colour[0] + delta,
  colour[1] + delta,
  colour[2] + delta,
];

/** One pixel per call; `cell` is a stable per-region random value in 0..1. */
type Painter = (x: number, y: number, noise: number, cell: (key: number) => number) => Rgb;

function brick(x: number, y: number, noise: number, cell: (key: number) => number): Rgb {
  const rowHeight = 32;
  const brickWidth = 88;
  const row = Math.floor(y / rowHeight);
  const offset = row % 2 === 0 ? 0 : brickWidth / 2;
  const column = Math.floor((x + offset) / brickWidth);
  const inMortar = y % rowHeight < 5 || (x + offset) % brickWidth < 5;
  if (inMortar) return shade([186, 180, 168], noise * 18);
  const tone = cell(row * 1000 + column);
  return shade([150 + tone * 40, 64 + tone * 18, 46 + tone * 10], noise * 22);
}

function tiles(x: number, y: number, noise: number, cell: (key: number) => number): Rgb {
  const size = 120;
  const tx = Math.floor(x / size);
  const ty = Math.floor(y / size);
  // Removed tiles on the right show the screed underneath.
  if (x > WIDTH * 0.62 + Math.sin(y / 37) * 30) return shade([128, 124, 118], noise * 30);
  if (x % size < 4 || y % size < 4) return shade([92, 90, 86], noise * 10);
  const tone = cell(ty * 100 + tx) * 20;
  return shade([196 + tone, 192 + tone, 184 + tone], noise * 12);
}

function concrete(x: number, y: number, noise: number): Rgb {
  const blotch = Math.sin(x / 53) * Math.cos(y / 41) * 10 + Math.sin((x + y) / 97) * 8;
  const crack = Math.abs(y - (HEIGHT * 0.55 + Math.sin(x / 23) * 14 + x * 0.12)) < 1.4 ? -60 : 0;
  return shade([150, 150, 146], blotch + noise * 34 + crack);
}

function insulation(x: number, y: number, noise: number, cell: (key: number) => number): Rgb {
  const boardWidth = 200;
  const boardHeight = 150;
  const bx = Math.floor(x / boardWidth);
  const by = Math.floor(y / boardHeight);
  const offset = by % 2 === 0 ? 0 : boardWidth / 2;
  const joint = (x + offset) % boardWidth < 6 || y % boardHeight < 6;
  if (joint) return shade([206, 208, 212], noise * 8); // Aluminium tape.
  const tone = cell(by * 100 + bx) * 14;
  return shade([214 + tone, 196 + tone, 142], noise * 16);
}

function formwork(x: number, y: number, noise: number, cell: (key: number) => number): Rgb {
  const plank = 72;
  const index = Math.floor(x / plank);
  if (x % plank < 3) return [58, 40, 26];
  const tone = cell(index) * 30;
  const grain = Math.sin(y / (6 + cell(index + 50) * 6) + Math.sin(x / 9) * 1.6) * 10;
  const knotY = 40 + cell(index + 100) * (HEIGHT - 80);
  const knot = Math.hypot((x % plank) - 20 - cell(index + 200) * 32, y - knotY) < 6 ? -45 : 0;
  return shade([176 + tone, 128 + tone * 0.7, 80], grain + noise * 14 + knot);
}

const PAINTERS: Record<PhotoScene, Painter> = { brick, tiles, concrete, insulation, formwork };

function chunk(type: string, data: Buffer): Buffer {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}

/** A 640 × 480 PNG of a scene, lit unevenly like a phone photo. */
export function sitePhoto(scene: PhotoScene, seed: number): Uint8Array {
  const random = prng(seed);
  const cells = new Map<number, number>();
  const cell = (key: number): number => {
    let value = cells.get(key);
    if (value === undefined) {
      value = prng(seed * 7919 + key)();
      cells.set(key, value);
    }
    return value;
  };
  const paint = PAINTERS[scene];
  const lightX = WIDTH * (0.2 + random() * 0.6);
  const lightY = HEIGHT * (0.1 + random() * 0.4);
  const raw = Buffer.alloc((WIDTH * 3 + 1) * HEIGHT);
  let offset = 0;
  for (let y = 0; y < HEIGHT; y += 1) {
    raw[offset++] = 0; // Filter: none.
    for (let x = 0; x < WIDTH; x += 1) {
      const noise = random() - 0.5;
      const [r, g, b] = paint(x, y, noise, cell);
      // Vignette and a soft light spot.
      const light = 1.08 - Math.hypot(x - lightX, y - lightY) / (WIDTH * 1.4);
      raw[offset++] = clamp(r * light);
      raw[offset++] = clamp(g * light);
      raw[offset++] = clamp(b * light);
    }
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(WIDTH, 0);
  header.writeUInt32BE(HEIGHT, 4);
  header[8] = 8; // Bit depth.
  header[9] = 2; // Truecolour.
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
