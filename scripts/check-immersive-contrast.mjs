import { readFileSync } from 'node:fs'

const themes = JSON.parse(readFileSync(new URL('../src/data/project-themes.json', import.meta.url), 'utf8'))
const luminance = hex => {
  const channels = hex.replace('#', '').match(/.{2}/g).map(value => parseInt(value, 16) / 255)
  const linear = channels.map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]
}
const contrast = (a, b) => {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (values[0] + 0.05) / (values[1] + 0.05)
}
let failed = false
for (const [name, theme] of Object.entries(themes)) {
  const ink = contrast(theme.accent, '#FFFFFF') >= contrast(theme.accent, '#101010') ? '#FFFFFF' : '#101010'
  const ratios = {
    text: contrast(theme.bg, theme.fg),
    accent: contrast(theme.bg, theme.accent),
    button: contrast(theme.accent, ink),
  }
  const pass = Object.values(ratios).every(value => value >= 4.5)
  console.log(`${pass ? 'PASS' : 'FAIL'} ${name.padEnd(12)} text ${ratios.text.toFixed(2)}:1 · accent ${ratios.accent.toFixed(2)}:1 · button ${ratios.button.toFixed(2)}:1`)
  if (!pass) failed = true
}
if (failed) process.exitCode = 1
