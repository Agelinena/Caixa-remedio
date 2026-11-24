// Gera docs/img/ligacoes.svg: como ligar cada tipo de componente.
// Uso (na raiz do repo): node docs/img/fonte/ligacoes.mjs docs/img/ligacoes.svg
import { writeFileSync } from "node:fs";
const W = 1020, PW = 480, PH = 230, G = 20;
let s = "";
const t = (x, y, txt, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${o.size || 14}" text-anchor="${o.a || "middle"}" fill="${o.c || "#111827"}"${o.b ? ' font-weight="bold"' : ""}>${txt}</text>\n`;
const fio = (pts, c = "#111827") => `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="${c}" stroke-width="2.5"/>\n`;
const pino = (x, y, nome, c) =>
  `<rect x="${x - 42}" y="${y - 16}" width="84" height="32" rx="6" fill="#1f2937"/>` + t(x, y + 5, nome, { c: "#f9fafb", b: 1, size: 13 }) +
  (c ? t(x, y + 34, c, { size: 11, c: "#4b5563" }) : "");
const gnd = (x, y) => fio([[x, y], [x, y + 12]]) +
  `<line x1="${x - 14}" y1="${y + 12}" x2="${x + 14}" y2="${y + 12}" stroke="#111827" stroke-width="2.5"/>` +
  `<line x1="${x - 9}" y1="${y + 18}" x2="${x + 9}" y2="${y + 18}" stroke="#111827" stroke-width="2.5"/>` +
  `<line x1="${x - 4}" y1="${y + 24}" x2="${x + 4}" y2="${y + 24}" stroke="#111827" stroke-width="2.5"/>` + t(x, y + 42, "GND", { size: 12, b: 1 });
const resistor = (x, y, rot) => {
  let p = [[x - 30, y], [x - 22, y]];
  for (let i = 0; i < 6; i++) p.push([x - 18 + i * 7.2, y + (i % 2 ? 7 : -7)]);
  p.push([x + 22, y], [x + 30, y]);
  return fio(p, "#92400e") + t(x, y - 14, rot, { size: 12, b: 1, c: "#92400e" });
};
const painel = (i, titulo, sub, corpo) => {
  const x = G + (i % 2) * (PW + G), y = 70 + Math.floor(i / 2) * (PH + G);
  return `<g transform="translate(${x},${y})"><rect width="${PW}" height="${PH}" rx="12" fill="#f9fafb" stroke="#d1d5db"/>` +
    t(16, 28, titulo, { a: "start", b: 1, size: 17 }) + sub.split("\n").map((l, k) => t(16, 48 + k * 16, l, { a: "start", size: 12, c: "#4b5563" })).join("") + corpo + "</g>\n";
};
// 1 LED
let c1 = pino(70, 120, "D13…", "pino do LED do dia") + fio([[112, 120], [150, 120]]) + resistor(180, 120, "330 Ω") + fio([[210, 120], [250, 120]]);
c1 += `<polygon points="250,104 250,136 282,120" fill="#fecaca" stroke="#b42318" stroke-width="2.5"/><line x1="284" y1="102" x2="284" y2="138" stroke="#b42318" stroke-width="3"/>`;
c1 += `<line x1="270" y1="98" x2="282" y2="86" stroke="#b42318" stroke-width="2"/><line x1="278" y1="102" x2="290" y2="90" stroke="#b42318" stroke-width="2"/>`;
c1 += t(250, 158, "perna longa (+)", { size: 11, c: "#b42318" }) + t(300, 82, "perna curta (−)", { size: 11, c: "#b42318", a: "start" });
c1 += fio([[284, 120], [360, 120], [360, 150]]) + gnd(360, 150);
c1 += t(240, 214, "Azul ou branco: use 100 Ω no lugar de 330 Ω", { size: 12, c: "#4b5563" });
s += painel(0, "LED (7×)", "Domingo D13 · Segunda D14 · Terça D27 · Quarta RX2\nQuinta TX2 · Sexta D18 · Sábado D19", c1);
// 2 Reed
let c2 = pino(70, 120, "D23…", "pino do reed do dia") + fio([[112, 120], [190, 120]]);
c2 += `<rect x="190" y="106" width="110" height="28" rx="14" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>`;
c2 += fio([[198, 120], [250, 117]], "#374151") + fio([[240, 123], [292, 120]], "#374151");
c2 += t(245, 98, "reed (sem lado certo)", { size: 11, c: "#0369a1" }) + fio([[300, 120], [360, 120], [360, 150]]) + gnd(360, 150);
c2 += t(240, 214, "Sem resistor: o firmware liga o pull-up interno", { size: 12, c: "#4b5563" });
s += painel(1, "Reed switch (7×)", "Domingo D23 · Segunda D25 · Terça D26 · Quarta D32\nQuinta D33 · Sexta D5 · Sábado D15", c2);
// 3 Botao
let c3 = pino(70, 120, "D12", "botão") + fio([[112, 120], [200, 120]]);
c3 += `<circle cx="204" cy="120" r="4" fill="#111827"/><circle cx="276" cy="120" r="4" fill="#111827"/>`;
c3 += fio([[200, 104], [280, 104]], "#6d28d9") + fio([[240, 104], [240, 84]], "#6d28d9") + fio([[228, 84], [252, 84]], "#6d28d9");
c3 += fio([[280, 120], [360, 120], [360, 126]]) + gnd(360, 126);
c3 += t(220, 200, "Tátil 6×6 mm: use duas pernas de lados opostos", { size: 12, c: "#4b5563" });
c3 += t(220, 218, "Não ligue nada que leve o D12 ao 3V3 (a placa não liga)", { size: 12, c: "#b42318" });
s += painel(2, "Botão (1×)", "Toque curto silencia · 3 s pareia o app\n10 s apaga o Wi-Fi · 20 s apaga tudo", c3);
// 4 Buzzer direto
let c4 = pino(70, 120, "D4", "buzzer") + fio([[112, 120], [200, 120]]);
c4 += `<circle cx="240" cy="120" r="30" fill="#ffedd5" stroke="#c2410c" stroke-width="2.5"/>` + t(240, 125, "BUZZER", { size: 11, b: 1, c: "#c2410c" });
c4 += t(200, 108, "+", { size: 16, b: 1, c: "#c2410c" }) + t(282, 108, "−", { size: 16, b: 1, c: "#c2410c" });
c4 += fio([[270, 120], [360, 120], [360, 126]]) + gnd(360, 126);
c4 += t(220, 200, "Tem que ser ATIVO (apita sozinho ligado em 3V3/GND)", { size: 12, c: "#4b5563" });
c4 += t(220, 218, "Ficou baixo? Use a ligação com transistor (abaixo)", { size: 12, c: "#4b5563" });
s += painel(3, "Buzzer ativo — ligação direta", "Mais simples; o som sai em 3,3 V", c4);
// 5 Buzzer com transistor
let c5 = pino(60, 150, "D4", "") + fio([[102, 150], [130, 150]]) + resistor(160, 150, "1 kΩ") + fio([[190, 150], [240, 150]]);
c5 += `<circle cx="262" cy="150" r="26" fill="#fff" stroke="#111827" stroke-width="2"/><line x1="248" y1="136" x2="248" y2="164" stroke="#111827" stroke-width="3"/>`;
c5 += fio([[248, 143], [270, 128], [270, 100]]) + fio([[248, 157], [270, 172], [270, 190]]);
c5 += t(296, 154, "BC547", { size: 11, b: 1, a: "start" }) + t(276, 118, "C", { size: 11, a: "start" }) + t(276, 186, "E", { size: 11, a: "start" }) + t(236, 146, "B", { size: 11, a: "end" });
c5 += gnd(270, 190);
c5 += `<circle cx="270" cy="78" r="20" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>` + t(270, 82, "BZ", { size: 11, b: 1, c: "#c2410c" });
c5 += t(256, 104, "−", { size: 13, b: 1, c: "#c2410c" }) + t(256, 62, "+", { size: 13, b: 1, c: "#c2410c" });
c5 += fio([[270, 58], [270, 50], [400, 50]]) + pino(420, 66, "VIN", "5 V do USB");
c5 += t(410, 190, "BC547 de frente (face reta):", { size: 11, c: "#4b5563" }) + t(410, 207, "C · B · E", { size: 13, b: 1 });
s += painel(4, "Buzzer com transistor (opcional)", "Mais alto: o buzzer recebe 5 V", c5);
// 6 RTC
let c6 = `<rect x="40" y="70" width="140" height="130" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>` + t(110, 92, "RTC DS3231", { size: 13, b: 1, c: "#15803d" });
const rl = [["VCC", "3V3"], ["GND", "GND"], ["SDA", "D21"], ["SCL", "D22"]];
rl.forEach(([a, b], i) => {
  const y = 116 + i * 24;
  c6 += t(170, y + 4, a, { size: 12, b: 1, a: "end" }) + fio([[180, y], [330, y]], i === 0 ? "#b42318" : i === 1 ? "#111827" : "#15803d");
  c6 += `<rect x="330" y="${y - 10}" width="70" height="20" rx="5" fill="#1f2937"/>` + t(365, y + 4, b, { size: 12, b: 1, c: "#f9fafb" });
});
c6 += t(240, 222, "SQW e 32K ficam soltos · CR2032: tire o resistor de carga", { size: 12, c: "#4b5563" });
s += painel(5, "RTC DS3231 (1×)", "Guarda a hora sem internet", c6);
const H = 70 + 3 * (PH + G) + 10;
const out = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Arial, Helvetica, sans-serif">
<rect width="100%" height="100%" fill="#ffffff"/>
${t(W / 2, 34, "Como ligar cada componente no ESP32", { size: 22, b: 1 })}${t(W / 2, 56, "Todos os GND vão no GND do ESP32 · nenhum resistor de pull-up · firmware 0.2.1", { size: 14, c: "#374151" })}${s}</svg>\n`;
writeFileSync(process.argv[2], out);
