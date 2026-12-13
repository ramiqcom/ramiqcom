import { projects } from '@/data/portfolio';

// Proxies the project COGs from DATA_BASE_URL, so the browser reads them from
// this site and the bucket needs no CORS rules for range requests. Only the
// files named by a project map are served, so this is not an open proxy.

export const dynamic = 'force-dynamic';

const ALLOWED = new Set(
  projects.flatMap((project) => (project.map?.kind === 'cog' ? [project.map.path] : [])),
);

// Request headers passed on to the bucket, and response headers passed back.
const FORWARD_REQUEST = ['range', 'if-none-match', 'if-modified-since', 'if-range'];
const FORWARD_RESPONSE = [
  'accept-ranges',
  'cache-control',
  'content-length',
  'content-range',
  'content-type',
  'etag',
  'last-modified',
];

type Params = { params: { path: string[] } };

async function proxy(request: Request, { params }: Params, method: 'GET' | 'HEAD') {
  const path = params.path.join('/');
  if (!ALLOWED.has(path)) {
    return new Response('Not found', { status: 404 });
  }

  const base = process.env.DATA_BASE_URL?.replace(/\/+$/, '');
  if (!base) {
    return new Response('DATA_BASE_URL is not set', { status: 503 });
  }

  const headers = new Headers();
  for (const name of FORWARD_REQUEST) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  let upstream: Response;
  try {
    upstream = await fetch(`${base}/${path}`, { method, headers, cache: 'no-store' });
  } catch {
    return new Response('The data source could not be reached', { status: 502 });
  }

  const responseHeaders = new Headers();
  for (const name of FORWARD_RESPONSE) {
    const value = upstream.headers.get(name);
    if (value) responseHeaders.set(name, value);
  }

  return new Response(method === 'HEAD' ? null : upstream.body, {
    status: upstream.status,
    headers: responseHeaders,
  });
}

export function GET(request: Request, context: Params) {
  return proxy(request, context, 'GET');
}

export function HEAD(request: Request, context: Params) {
  return proxy(request, context, 'HEAD');
}
