'use client';

import 'maplibre-gl/dist/maplibre-gl.css';
import { useEffect, useRef } from 'react';

const STYLES = {
  dark: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
  light: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
};

type Props = {
  coordinates: [number, number];
  zoom: number;
  label: string;
};

/** A small map with one marker. It loads only when scrolled near, so the page keeps few WebGL contexts open. */
export default function PlaceMap({ coordinates, zoom, label }: Props) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let cancelled = false;
    let cleanup = () => {};

    async function load() {
      const maplibregl = await import('maplibre-gl');
      maplibregl.setWorkerUrl(new URL('/maplibre-gl-worker.mjs', window.location.origin).href);
      if (cancelled || !element) return;
      const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const map = new maplibregl.Map({
        container: element,
        style: dark ? STYLES.dark : STYLES.light,
        center: coordinates,
        zoom,
        cooperativeGestures: true,
        attributionControl: { compact: true },
      });
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
      // Brand canopy green, as in globals.css.
      new maplibregl.Marker({ color: dark ? '#5dbb85' : '#1f5b3a' }).setLngLat(coordinates).addTo(map);
      cleanup = () => map.remove();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          load().catch(() => {});
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(element);

    return () => {
      cancelled = true;
      observer.disconnect();
      cleanup();
    };
  }, [coordinates, zoom]);

  return <div ref={container} className='place-map' role='img' aria-label={label} />;
}
