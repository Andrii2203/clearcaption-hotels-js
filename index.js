// clearcaption-hotels: Google Hotels prices for your dates from Node / Deno / Bun / edge, with every booking site. Zero dependencies (fetch).
// Runs on Apify (Google Hotels Scraper by ClearCaption). A hotel without a price is free.
const API = 'https://api.apify.com/v2';
const ACTOR = (globalThis.process?.env?.CLEARCAPTION_HOTELS_ACTOR) || 'clearcaption~google-hotels-scraper';

export class ScrapeError extends Error {
  constructor(msg, items = []) { super(msg); this.name = 'ScrapeError'; this.items = items; }
}

const tok = (t) => t || globalThis.process?.env?.APIFY_TOKEN || (() => { throw new Error('APIFY_TOKEN is not set'); })();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function call(url, token, init = {}) {
  const r = await fetch(url, { ...init, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } });
  if (!r.ok) throw new ScrapeError(`Apify API ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return r.json();
}

/** Any actor input -> array of rows. */
export async function run(input, { token, pollMs = 5000, timeoutMs = 3600000 } = {}) {
  const t = tok(token);
  const { data } = await call(`${API}/acts/${ACTOR}/runs`, t, { method: 'POST', body: JSON.stringify(input) });
  const t0 = Date.now();
  let st = data;
  while (['READY', 'RUNNING'].includes(st.status)) {
    if (Date.now() - t0 > timeoutMs) throw new ScrapeError(`run ${data.id} still running after ${timeoutMs} ms`);
    await sleep(pollMs);
    st = (await call(`${API}/actor-runs/${data.id}`, t)).data;
  }
  const items = [];
  for (let off = 0; ; off += 1000) {
    const page = await call(`${API}/datasets/${st.defaultDatasetId}/items?clean=true&limit=1000&offset=${off}`, t);
    items.push(...page);
    if (page.length < 1000) break;
  }
  if (st.status !== 'SUCCEEDED') throw new ScrapeError(`${st.status}: ${st.statusMessage || ''}`.trim(), items);
  return items;
}

/** checkIn: '2027-02-05' or a number of days from today. */
const dates = ({ checkIn = 30, nights = 2, checkOut }) => ({
  ...(typeof checkIn === 'number' ? { checkInDaysFromToday: checkIn } : { checkInDate: checkIn }),
  ...(checkOut ? { checkOutDate: checkOut } : { nights }),
});

/** Hotels with prices in a city, area or near a landmark. opts: checkIn, nights, checkOut, maxHotels, currency and any actor field, e.g. minStars: 4 */
export function search(locations, opts = {}) {
  const { token, checkIn, nights, checkOut, maxHotels = 20, currency = 'USD', ...filters } = opts;
  return run({ locations: [].concat(locations), ...dates(opts), maxHotelsPerLocation: maxHotels, currency, ...filters }, { token });
}

/** Specific hotels by name (add the city), with the price on every booking site. By link or ID: run({ hotels: [...] }) */
export function hotels(names, opts = {}) {
  const { token, checkIn, nights, checkOut, currency = 'USD', bookingPrices = true, ...filters } = opts;
  return run({ hotelNames: [].concat(names), ...dates(opts), currency, includeBookingPrices: bookingPrices, ...filters }, { token });
}
