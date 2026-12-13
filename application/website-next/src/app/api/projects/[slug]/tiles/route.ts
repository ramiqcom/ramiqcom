import { NextResponse } from 'next/server';
import { getTileUrl, initEarthEngine } from '@/lib/earthengine';
import { earthEngineLayers } from '@/lib/ee-layers';

export const dynamic = 'force-dynamic';

// Reuse a project's map ID for an hour, so each page view does not ask Earth
// Engine for a new one.
const TTL_MS = 60 * 60 * 1000;
const cache = new Map<string, { url: string; expires: number }>();

export async function GET(_request: Request, { params }: { params: { slug: string } }) {
  const build = earthEngineLayers[params.slug];
  if (!build) {
    return NextResponse.json({ error: 'No Earth Engine map for this project' }, { status: 404 });
  }

  const cached = cache.get(params.slug);
  if (cached && cached.expires > Date.now()) {
    return NextResponse.json({ url: cached.url });
  }

  try {
    // ee.Image objects can only be built after the client is initialised.
    await initEarthEngine();
    const { image, vis } = build();
    const url = await getTileUrl(image, vis);
    cache.set(params.slug, { url, expires: Date.now() + TTL_MS });
    return NextResponse.json({ url });
  } catch (error) {
    console.error(`Earth Engine tiles for ${params.slug}:`, error);
    return NextResponse.json({ error: 'Earth Engine is not available right now' }, { status: 502 });
  }
}
