// Full text of every page, loaded by the search page after it opens (see src/utils/search-text.ts).
import { getSearchText } from '../utils/search-text';

export async function GET() {
	return new Response(JSON.stringify(await getSearchText()), { headers: { 'Content-Type': 'application/json' } });
}
