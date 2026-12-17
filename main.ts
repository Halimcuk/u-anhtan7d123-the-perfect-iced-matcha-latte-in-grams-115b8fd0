import { existsSync, mkdirSync, accessSync, constants, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Perfect Iced Matcha Latte in Grams — one short recipe, gate 1-500 chars.
// Ratios: 4g matcha : 60g water (1:15) : 160g milk, 75C water, spoon-layered.
const entry = `Iced Matcha Latte, 1 glass
4g ceremonial matcha, 60g water, 160g cold whole milk, 12g honey, 100g ice.
Sift matcha into a bowl, add 75°C water and whisk with a bamboo chasen in a brisk W motion for 20 seconds until glossy, jade-green and finely foamed; stir in honey.
Put ice and milk in a glass, then slowly pour matcha over the back of a spoon so it floats in a green layer. Stir to drink.
Tip: 75°C, never boiling, keeps umami sweet, not bitter; 4:60:160 stays bold as ice melts.
`;

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // fall through to local output
    }
  }
  return join(process.cwd(), "output");
}

if (entry.length < 1 || entry.length > 500) {
  throw new Error(`entry.txt must be 1-500 characters, got ${entry.length}`);
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars) to ${dir}`);
