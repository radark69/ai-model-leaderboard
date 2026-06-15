import sharp from "sharp"
import fs from "fs"
import path from "path"

const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#09090b"/>
  <text x="80" y="320" font-family="system-ui,sans-serif" font-size="64" font-weight="800" fill="white">AI Model Tier List</text>
  <text x="80" y="390" font-family="system-ui,sans-serif" font-size="28" fill="#a1a1aa">Compare the best AI models by community ELO scores</text>
  <rect x="80" y="450" width="200" height="8" rx="4" fill="#4f46e5"/>
</svg>`

const outPath = path.join(process.cwd(), "public", "og-image.png")

await sharp(Buffer.from(svg))
  .resize(1200, 630)
  .png()
  .toFile(outPath)

console.log("Generated OG image:", outPath)
