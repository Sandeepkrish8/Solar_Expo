export function fmtCountdown(targetDate) {
const now = new Date();
let diff = Math.max(0, targetDate - now);
const s = Math.floor(diff / 1000);
const d = Math.floor(s / 86400);
const h = Math.floor((s % 86400) / 3600);
const m = Math.floor((s % 3600) / 60);
const sc = s % 60;
return `${pad(d)}d ${pad(h)}h ${pad(m)}m ${pad(sc)}s`;
}


function pad(n) { return n.toString().padStart(2, "0"); }