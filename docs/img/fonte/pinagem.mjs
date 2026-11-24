// Gera docs/img/pinagem-esp32.svg (placa vista de cima, USB-C para baixo).
// Uso (na raiz do repo): node docs/img/fonte/pinagem.mjs docs/img/pinagem-esp32.svg
const C = {
  led: ["#fde2e1", "#b42318"], reed: ["#dbeafe", "#1d4ed8"], botao: ["#ede9fe", "#6d28d9"],
  buzzer: ["#ffedd5", "#c2410c"], rtc: ["#dcfce7", "#15803d"], pot: ["#e5e7eb", "#111827"],
  livre: ["#f3f4f6", "#9ca3af"],
};
const esq = [
  ["EN", "livre", "não usar (reset)"], ["VP", "livre", "livre"], ["VN", "livre", "livre"],
  ["D34", "livre", "livre"], ["D35", "livre", "livre"],
  ["D32", "reed", "Reed QUARTA"], ["D33", "reed", "Reed QUINTA"], ["D25", "reed", "Reed SEGUNDA"],
  ["D26", "reed", "Reed TERÇA"], ["D27", "led", "LED TERÇA"], ["D14", "led", "LED SEGUNDA"],
  ["D12", "botao", "BOTÃO"], ["D13", "led", "LED DOMINGO"], ["GND", "pot", "GND comum"],
  ["VIN", "pot", "5 V (buzzer c/ transistor)"],
];
const dir = [
  ["D23", "reed", "Reed DOMINGO"], ["D22", "rtc", "RTC SCL"], ["TX0", "livre", "não usar (USB)"],
  ["RX0", "livre", "não usar (USB)"], ["D21", "rtc", "RTC SDA"], ["D19", "led", "LED SÁBADO"],
  ["D18", "led", "LED SEXTA"], ["D5", "reed", "Reed SEXTA"], ["TX2", "led", "LED QUINTA"],
  ["RX2", "led", "LED QUARTA"], ["D4", "buzzer", "BUZZER (+)"], ["D2", "livre", "livre (LED azul)"],
  ["D15", "reed", "Reed SÁBADO"], ["GND", "pot", "GND comum"], ["3V3", "pot", "3,3 V (VCC do RTC)"],
];
const W = 980, top = 270, step = 34, bx0 = 370, bx1 = 610;
const by0 = 70, by1 = top + step * 14 + 60;
let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${by1 + 170}" viewBox="0 0 ${W} ${by1 + 170}" font-family="Arial, Helvetica, sans-serif">\n`;
s += `<rect width="100%" height="100%" fill="#ffffff"/>\n`;
s += `<text x="${W / 2}" y="34" font-size="22" font-weight="bold" text-anchor="middle" fill="#111827">Pinagem da caixa — ESP32 DevKit V1 (30 pinos), vista de cima, USB-C para baixo</text>\n`;
s += `<text x="${W / 2}" y="58" font-size="14" text-anchor="middle" fill="#374151">Firmware 0.2.1 · nenhum resistor de pull-up necessário · todos os GND ligados juntos</text>\n`;
// placa
s += `<rect x="${bx0}" y="${by0}" width="${bx1 - bx0}" height="${by1 - by0}" rx="14" fill="#1f2937"/>\n`;
s += `<rect x="${bx0 + 50}" y="${by0 + 10}" width="${bx1 - bx0 - 100}" height="170" rx="6" fill="#c0c4cc"/>\n`;
s += `<text x="${(bx0 + bx1) / 2}" y="${by0 + 95}" font-size="18" font-weight="bold" text-anchor="middle" fill="#374151">ESP-32</text>\n`;
s += `<text x="${(bx0 + bx1) / 2}" y="${by0 + 117}" font-size="12" text-anchor="middle" fill="#374151">(antena em cima)</text>\n`;
s += `<rect x="${(bx0 + bx1) / 2 - 30}" y="${by1 - 22}" width="60" height="34" rx="6" fill="#9ca3af"/>\n`;
s += `<text x="${(bx0 + bx1) / 2}" y="${by1 + 34}" font-size="14" font-weight="bold" text-anchor="middle" fill="#111827">USB-C</text>\n`;
s += `<text x="${bx0 + 40}" y="${by1 - 6}" font-size="11" text-anchor="middle" fill="#e5e7eb">EN</text>\n`;
s += `<text x="${bx1 - 40}" y="${by1 - 6}" font-size="11" text-anchor="middle" fill="#e5e7eb">BOOT</text>\n`;
const pill = (x, y, w, k, t, anchor) => {
  const [bg, fg] = C[k];
  const rx = anchor === "end" ? x - w : x;
  return `<rect x="${rx}" y="${y - 13}" width="${w}" height="26" rx="13" fill="${bg}" stroke="${fg}" stroke-width="1.5"/>` +
    `<text x="${rx + w / 2}" y="${y + 5}" font-size="14" font-weight="${k === "livre" ? "normal" : "bold"}" text-anchor="middle" fill="${fg}">${t}</text>\n`;
};
esq.forEach(([n, k, t], i) => {
  const y = top + i * step;
  s += `<line x1="${bx0 - 60}" y1="${y}" x2="${bx0 + 18}" y2="${y}" stroke="${C[k][1]}" stroke-width="2"/>`;
  s += `<circle cx="${bx0 + 18}" cy="${y}" r="7" fill="#d4af37" stroke="#7c5e10"/>`;
  s += `<text x="${bx0 + 32}" y="${y + 5}" font-size="14" fill="#f9fafb" font-weight="bold">${n}</text>\n`;
  s += pill(bx0 - 60, y, 230, k, t, "end");
});
dir.forEach(([n, k, t], i) => {
  const y = top + i * step;
  s += `<line x1="${bx1 - 18}" y1="${y}" x2="${bx1 + 60}" y2="${y}" stroke="${C[k][1]}" stroke-width="2"/>`;
  s += `<circle cx="${bx1 - 18}" cy="${y}" r="7" fill="#d4af37" stroke="#7c5e10"/>`;
  s += `<text x="${bx1 - 32}" y="${y + 5}" font-size="14" fill="#f9fafb" font-weight="bold" text-anchor="end">${n}</text>\n`;
  s += pill(bx1 + 60, y, 230, k, t, "start");
});
// legenda
const leg = [["led", "LED (pino → 330 Ω → LED → GND)"], ["reed", "Reed (pino ↔ reed ↔ GND)"],
  ["botao", "Botão (D12 ↔ botão ↔ GND)"], ["buzzer", "Buzzer ativo (D4 → + ; − → GND)"], ["rtc", "RTC DS3231 (I2C)"],
  ["pot", "Alimentação"], ["livre", "Não ligar nada"]];
let lx = 40, ly = by1 + 80;
leg.forEach(([k, t], i) => {
  const x = lx + (i % 3) * 310, y = ly + Math.floor(i / 3) * 34;
  s += `<rect x="${x}" y="${y - 12}" width="22" height="22" rx="5" fill="${C[k][0]}" stroke="${C[k][1]}" stroke-width="1.5"/>`;
  s += `<text x="${x + 30}" y="${y + 4}" font-size="13" fill="#111827">${t}</text>\n`;
});
s += `</svg>\n`;
import("node:fs").then(f => f.writeFileSync(process.argv[2], s));
