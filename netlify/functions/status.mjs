// GET /.netlify/functions/status  ->  {"open": true|false}
// Sales are open only when the Netlify environment variable SALES_OPEN is "true".
import { json } from '../lib/pay.mjs';

export default async () => json({ open: String(process.env.SALES_OPEN || '').trim().toLowerCase() === 'true' });
