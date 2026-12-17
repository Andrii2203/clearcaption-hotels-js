// Offline test ($0): fake fetch -> inputs, polling, paging, partial data on failure. Run: node tests/offline.test.js
import * as cx from '../index.js';
const calls = []; const st = { status: 'SUCCEEDED', polls: 0, n: 2500 };
globalThis.setTimeout = (f) => f();
globalThis.fetch = async (url, init = {}) => {
  calls.push([init.method || 'GET', url, init.body && JSON.parse(init.body)]);
  const ok = (d) => ({ ok: true, json: async () => d });
  if (init.method === 'POST') return ok({ data: { id: 'RUN1', status: 'READY' } });
  if (url.includes('/actor-runs/')) { st.polls++; return ok({ data: { status: st.polls < 2 ? 'RUNNING' : st.status, defaultDatasetId: 'DS', statusMessage: '0 hotels: Google did not answer' } }); }
  const off = Number(new URL(url).searchParams.get('offset'));
  return ok(Array.from({ length: Math.max(0, Math.min(1000, st.n - off)) }, (_, i) => ({ id: String(off + i) })));
};
let pass = 0;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const rows = await cx.search('Barcelona', { token: 'T', checkIn: '2027-02-05', nights: 3, maxHotels: 2500, currency: 'EUR', minStars: 4 });
pass += same(calls[0][2], { locations: ['Barcelona'], checkInDate: '2027-02-05', nights: 3, maxHotelsPerLocation: 2500, currency: 'EUR', minStars: 4 });
pass += rows.length === 2500 && new Set(rows.map((r) => r.id)).size === 2500;
calls.length = 0; Object.assign(st, { polls: 0, n: 2 });
await cx.hotels('Hotel Swing Krakow', { token: 'T', checkIn: 14 });
pass += same(calls[0][2], { hotelNames: ['Hotel Swing Krakow'], checkInDaysFromToday: 14, nights: 2, currency: 'USD', includeBookingPrices: true });
calls.length = 0; Object.assign(st, { polls: 0, n: 2 });
await cx.search(['Rome', 'Paris'], { token: 'T', checkIn: '2027-02-05', checkOut: '2027-02-09' });
pass += same(calls[0][2], { locations: ['Rome', 'Paris'], checkInDate: '2027-02-05', checkOutDate: '2027-02-09', maxHotelsPerLocation: 20, currency: 'USD' });
Object.assign(st, { polls: 0, n: 7, status: 'FAILED' });
try { await cx.search('x', { token: 'T' }); } catch (e) { pass += e instanceof cx.ScrapeError && e.items.length === 7 && /did not answer/.test(e.message); }
console.log(`PASSED ${pass} of 5`);
