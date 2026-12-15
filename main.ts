import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `TEMPLATE: "[PRODUCT] showing [KEY SURFACE/FINISH], centered on [BACKGROUND: seamless light-gray sweep], softbox camera-left at 45 degrees, white reflector camera-right, soft contact shadow, shot at [ANGLE: three-quarter eye-level], tight framing, full product visible, [LENS: 85mm f/8], sharp edge-to-edge, true color, clean catalog style, no props, hands, or text."
EXAMPLE: "Matte ceramic mug showing speckled cream glaze, centered on a seamless light-gray sweep, softbox camera-left at 45 degrees, white reflector camera-right, soft contact shadow, shot at a three-quarter eye-level view, tight framing, full product visible, 85mm f/8, sharp edge-to-edge, true color, clean catalog style, no props, hands, or text."`;

const chars = [...entry].length;
const words = entry.trim().split(/\s+/).filter(Boolean).length;

if (chars < 1 || chars > 780) {
  throw new Error(`entry must be 1-780 characters, got ${chars}`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (words > 120) {
  throw new Error(`entry must be at most 120 words, got ${words}`);
}

mkdirSync("output", { recursive: true });
writeFileSync(join("output", "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`chars=${chars} words=${words}`);
