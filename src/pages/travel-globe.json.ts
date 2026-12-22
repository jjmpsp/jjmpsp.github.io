// The globe outlines for /travel.html, as TopoJSON. See src/utils/world.ts.
import type { APIRoute } from 'astro';
import { worldTopology } from '../utils/world';

export const GET: APIRoute = () => new Response(JSON.stringify(worldTopology()), { headers: { 'Content-Type': 'application/json' } });
