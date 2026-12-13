'use client';

import 'maplibre-gl/dist/maplibre-gl.css';
import { useEffect, useRef, useState } from 'react';
import type { Legend, ProjectMap as ProjectMapConfig } from '@/data/portfolio';
import type { MapText } from '@/i18n/ui';

const BASEMAPS = {
  dark: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
  light: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
  satellite: {
    version: 8,
    sources: {
      imagery: {
        type: 'raster',
        tiles: [
          'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        ],
        tileSize: 256,
        maxzoom: 19,
        attribution: 'Imagery © Esri, Maxar, Earthstar Geographics',
      },
    },
    layers: [{ id: 'imagery', type: 'raster', source: 'imagery' }],
  },
} as const;

type Status = 'loading' | 'ready' | 'missing' | 'error';

type Props = {
  slug: string;
  config: ProjectMapConfig;
  /** Interface text in the page's language. */
  text: MapText;
};

export default function ProjectMap({ slug, config, text }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const setLayerOpacity = useRef<(value: number) => void>(() => {});
  const [status, setStatus] = useState<Status>('loading');
  const [message, setMessage] = useState('');
  const [opacity, setOpacity] = useState(config.opacity ?? 0.85);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    async function load() {
      // MapLibre 6 is ESM with named exports only. Its worker is copied to
      // public/ by the predev and prebuild scripts, as Next does not bundle it.
      const maplibregl = await import('maplibre-gl');
      maplibregl.setWorkerUrl(new URL('/maplibre-gl-worker.mjs', window.location.origin).href);
      if (cancelled || !container.current) return;

      const map = new maplibregl.Map({
        container: container.current,
        // The vector basemap follows the site's light or dark theme.
        style: (config.basemap === 'satellite'
          ? BASEMAPS.satellite
          : window.matchMedia('(prefers-color-scheme: dark)').matches
            ? BASEMAPS.dark
            : BASEMAPS.light) as any,
        center: config.center,
        zoom: config.zoom,
        attributionControl: { compact: true, customAttribution: config.attribution },
      });
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
      map.addControl(new maplibregl.ScaleControl({}), 'bottom-left');
      cleanup = () => map.remove();

      await map.once('load');
      if (cancelled) return;

      if (config.kind === 'ee') {
        const response = await fetch(`/api/projects/${slug}/tiles`);
        if (!response.ok) {
          const body = await response.json().catch(() => ({}));
          throw new Error(body.error || `${text.tileFailed} (${response.status})`);
        }
        const { url } = (await response.json()) as { url: string };
        if (cancelled) return;
        map.addSource('output', {
          type: 'raster',
          tiles: [url],
          tileSize: 256,
        });
        map.addLayer({
          id: 'output',
          type: 'raster',
          source: 'output',
          paint: { 'raster-opacity': opacity },
        });
        setLayerOpacity.current = (value) => map.setPaintProperty('output', 'raster-opacity', value);
        setStatus('ready');
        return;
      }

      // Same-origin proxy of DATA_BASE_URL (app/api/data), so no CORS is needed.
      const url = new URL(`/api/data/${config.path}`, window.location.origin).href;
      const head = await fetch(url, { method: 'HEAD' }).catch(() => undefined);
      if (head?.status === 503) {
        setStatus('missing');
        setMessage(text.notConfigured);
        return;
      }
      if (!head?.ok) {
        setStatus('missing');
        setMessage(text.notPublished);
        return;
      }

      const [{ MapboxOverlay }, { COGLayer }] = await Promise.all([
        import('@deck.gl/mapbox'),
        import('@developmentseed/deck.gl-geotiff'),
      ]);
      if (cancelled) return;

      const makeLayer = (value: number) =>
        new COGLayer({
          id: 'output',
          source: url,
          opacity: value,
          onSourceLoad: (source) => {
            if (!config.fitToData) return;
            const { west, south, east, north } = source.geographicBounds;
            map.fitBounds(
              [
                [west, south],
                [east, north],
              ],
              { padding: 24, duration: 0 },
            );
          },
        });

      // One layer object: COGLayer keeps its tiles as long as `source` stays the same.
      let layer = makeLayer(opacity);
      const overlay = new MapboxOverlay({
        // Not interleaved: @deck.gl/mapbox 9.4 reads map.transform in that mode,
        // which MapLibre 6 no longer exposes, so every frame threw. Overlaid,
        // deck draws on its own canvas above the basemap.
        interleaved: false,
        layers: [layer],
        onError: (error) => {
          setStatus('error');
          setMessage(error.message);
        },
      });
      map.addControl(overlay);
      setLayerOpacity.current = (value) => {
        layer = layer.clone({ opacity: value });
        overlay.setProps({ layers: [layer] });
      };
      setStatus('ready');
    }

    load().catch((error: Error) => {
      if (cancelled) return;
      setStatus('error');
      setMessage(error.message);
    });

    return () => {
      cancelled = true;
      cleanup();
    };
    // The map is built once per project page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  return (
    <figure className='project-map'>
      <div className='map-frame'>
        <div ref={container} className='map-canvas' aria-label={`${text.label}: ${config.title}`} />
        {status !== 'ready' && (
          <div className='map-status' role='status'>
            {status === 'loading' && text.loading}
            {status === 'missing' && message}
            {status === 'error' && `${text.error} ${message}`}
          </div>
        )}
        <div className='map-panel'>
          <strong>{config.title}</strong>
          <MapLegend legend={config.legend} />
          <label className='opacity'>
            {text.opacity}
            <input
              type='range'
              min={0}
              max={1}
              step={0.05}
              value={opacity}
              onChange={(event) => {
                const value = Number(event.target.value);
                setOpacity(value);
                setLayerOpacity.current(value);
              }}
            />
          </label>
        </div>
      </div>
      <figcaption className='muted'>{config.caption}</figcaption>
    </figure>
  );
}

function MapLegend({ legend }: { legend: Legend }) {
  if (legend.type === 'categorical') {
    return (
      <ul className='legend' aria-label={legend.title}>
        {legend.items.map((item) => (
          <li key={item.label}>
            <span className='swatch' style={{ background: item.color }} />
            {item.label}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className='legend' aria-label={legend.title}>
      <span className='legend-title'>{legend.title}</span>
      <span
        className='ramp'
        style={{ background: `linear-gradient(to right, ${legend.colors.join(', ')})` }}
      />
      <span className='ramp-labels'>
        <span>{legend.min}</span>
        <span>{legend.max}</span>
      </span>
    </div>
  );
}
