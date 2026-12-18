import { searchIndex } from '../../lib/search';
export async function GET() {
  return new Response(JSON.stringify(await searchIndex('ja')), { headers: { 'content-type': 'application/json' } });
}
