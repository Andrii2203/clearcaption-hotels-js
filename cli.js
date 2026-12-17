#!/usr/bin/env node
// clearcaption-hotels search Barcelona [--check-in 2027-02-05|30] [--nights 3] [--currency EUR] [-n 50] | hotel "Hotel Swing Krakow" | run '{"locations":["Rome"]}'  -> JSON lines
import { run, search, hotels, ScrapeError } from './index.js';
const a = process.argv.slice(2);
const opt = (k) => { const i = a.indexOf(k); if (i < 0) return undefined; const v = a[i + 1]; a.splice(i, 2); return v; };
const n = Number(opt('-n') ?? 20), ci = opt('--check-in') ?? '30', nights = Number(opt('--nights') ?? 2), currency = opt('--currency') ?? 'USD';
const [mode, ...targets] = a;
const fn = { search, hotel: hotels, run }[mode];
if (!fn || !targets.length) { console.error('usage: clearcaption-hotels search|hotel|run <targets...|json> [--check-in DATE|DAYS] [--nights N] [--currency C] [-n N]'); process.exit(2); }
const o = { checkIn: /^\d+$/.test(ci) ? Number(ci) : ci, nights, currency, ...(mode === 'search' ? { maxHotels: n } : {}) };
try {
  for (const t of await (mode === 'run' ? run(JSON.parse(targets[0])) : fn(targets, o))) console.log(JSON.stringify(t));
} catch (e) {
  if (e instanceof ScrapeError) { e.items.forEach((t) => console.log(JSON.stringify(t))); console.error(`error: ${e.message}`); process.exit(1); }
  throw e;
}
