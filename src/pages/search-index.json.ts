import { searchIndex } from '../lib/search';
export async function GET() {
  return new Response(JSON.stringify(await searchIndex('en')), { headers: { 'content-type': 'application/json' } });
}
