import sharp from "sharp"
import fs from "fs"
import path from "path"

const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0b1020"/>
      <stop offset="100%" stop-color="#11192c"/>
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8ea7ff"/>
      <stop offset="100%" stop-color="#a78bfa"/>
    </linearGradient>
    <radialGradient id="orb1" cx="20%" cy="30%" r="50%">
      <stop offset="0%" stop-color="#8ea7ff" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#8ea7ff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="orb2" cx="80%" cy="70%" r="50%">
      <stop offset="0%" stop-color="#a78bfa" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#a78bfa" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#orb1)"/>
  <rect width="1200" height="630" fill="url(#orb2)"/>
  <rect x="80" y="80" width="160" height="160" rx="16" fill="url(#accent)"/>
  <text x="160" y="195" font-family="Inter, system-ui, sans-serif" font-size="64" font-weight="700" fill="#ffffff" text-anchor="middle">AI</text>
  <text x="280" y="195" font-family="Inter, system-ui, sans-serif" font-size="48" font-weight="700" fill="#faf9f5">Model Tier List</text>
  <text x="80" y="280" font-family="Inter, system-ui, sans-serif" font-size="24" fill="#a09d96">Compare the best AI models ranked by community ELO scores</text>
  <text x="80" y="320" font-family="Inter, system-ui, sans-serif" font-size="24" fill="#a09d96">S/A/B/C/D tiers — updated weekly from Arena AI &amp; OpenRouter</text>
  <rect x="80" y="390" width="240" height="6" rx="3" fill="url(#accent)"/>
  <rect x="80" y="430" width="60" height="40" rx="6" fill="#11192c" stroke="#2a2724" stroke-width="1"/>
  <text x="110" y="458" font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="700" fill="#a78bfa" text-anchor="middle">S</text>
  <rect x="148" y="430" width="60" height="40" rx="6" fill="#11192c" stroke="#2a2724" stroke-width="1"/>
  <text x="178" y="458" font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="700" fill="#5db8a6" text-anchor="middle">A</text>
  <rect x="216" y="430" width="60" height="40" rx="6" fill="#11192c" stroke="#2a2724" stroke-width="1"/>
  <text x="246" y="458" font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="700" fill="#34d399" text-anchor="middle">B</text>
  <rect x="284" y="430" width="60" height="40" rx="6" fill="#11192c" stroke="#2a2724" stroke-width="1"/>
  <text x="314" y="458" font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="700" fill="#8ea7ff" text-anchor="middle">C</text>
  <rect x="352" y="430" width="60" height="40" rx="6" fill="#11192c" stroke="#2a2724" stroke-width="1"/>
  <text x="382" y="458" font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="700" fill="#ef4444" text-anchor="middle">D</text>
</svg>`

const outPath = path.join(process.cwd(), "public", "og-image.png")

await sharp(Buffer.from(svg))
  .resize(1200, 630)
  .png()
  .toFile(outPath)

console.log("Generated OG image:", outPath)

