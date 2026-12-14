'use client';

import 'maplibre-gl/dist/maplibre-gl.css';
import type { Map as MapLibreMap, Marker, StyleSpecification } from 'maplibre-gl';
import { useEffect, useRef, useState } from 'react';

const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services';

/** Esri World Imagery with Esri's place-name and boundary overlay. No API key needed. */
const SATELLITE: StyleSpecification = {
  version: 8,
  sources: {
    imagery: {
      type: 'raster',
      tiles: [`${ESRI}/World_Imagery/MapServer/tile/{z}/{y}/{x}`],
      tileSize: 256,
      maxzoom: 19,
      attribution: 'Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community',
    },
    labels: {
      type: 'raster',
      tiles: [`${ESRI}/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}`],
      tileSize: 256,
      maxzoom: 19,
    },
  },
  layers: [
    { id: 'imagery', type: 'raster', source: 'imagery' },
    { id: 'labels', type: 'raster', source: 'labels' },
  ],
};

export type TimelineStep = {
  stage: string;
  name: string;
  area: string;
  coordinates: [number, number];
  zoom: number;
  /** Accessible name of the map while this step is active. */
  mapLabel: string;
};

type Props = {
  steps: TimelineStep[];
};

/**
 * Scroll-driven timeline: one sticky map that flies to each place as its step reaches the middle of the screen.
 * One map instead of one per place keeps a single WebGL context open.
 */
export default function PlaceTimeline({ steps }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  // Create the map once, when the section comes near the viewport.
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let cancelled = false;

    async function load() {
      const maplibregl = await import('maplibre-gl');
      maplibregl.setWorkerUrl(new URL('/maplibre-gl-worker.mjs', window.location.origin).href);
      if (cancelled || !element) return;
      const first = steps[activeRef.current];
      const map = new maplibregl.Map({
        container: element,
        style: SATELLITE,
        center: first.coordinates,
        zoom: first.zoom,
        cooperativeGestures: true,
        attributionControl: { compact: true },
      });
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');

      const route = {
        type: 'Feature' as const,
        properties: {},
        geometry: { type: 'LineString' as const, coordinates: steps.map((step) => step.coordinates) },
      };
      map.on('load', () => {
        map.addSource('route', { type: 'geojson', data: route });
        map.addLayer({
          id: 'route',
          type: 'line',
          source: 'route',
          paint: {
            // Light brand green reads well on imagery in both colour schemes.
            'line-color': '#5dbb85',
            'line-width': 2,
            'line-opacity': 0.85,
            'line-dasharray': [2, 2],
          },
        });
      });

      markersRef.current = steps.map((step, index) => {
        const dot = document.createElement('div');
        dot.className = 'timeline-marker';
        dot.title = step.name;
        if (index === activeRef.current) dot.classList.add('active');
        return new maplibregl.Marker({ element: dot }).setLngLat(step.coordinates).addTo(map);
      });
      mapRef.current = map;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          load().catch(() => {});
        }
      },
      { rootMargin: '400px' },
    );
    observer.observe(element);

    return () => {
      cancelled = true;
      observer.disconnect();
      mapRef.current?.remove();
      mapRef.current = null;
      markersRef.current = [];
    };
  }, [steps]);

  // Keep the sticky map below the site header, whose height changes when the nav wraps on small screens.
  useEffect(() => {
    const header = document.querySelector<HTMLElement>('.site-header');
    if (!header) return;
    const update = () => document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  // The step crossing the middle band of the viewport is the active one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      // On small screens the sticky map fills the top of the viewport, so the trigger band sits below it.
      { rootMargin: window.matchMedia('(max-width: 720px)').matches ? '-65% 0px -30% 0px' : '-45% 0px -45% 0px' },
    );
    stepRefs.current.forEach((step) => step && observer.observe(step));
    return () => observer.disconnect();
  }, [steps]);

  // Fly to the active place.
  useEffect(() => {
    activeRef.current = active;
    markersRef.current.forEach((marker, index) => marker.getElement().classList.toggle('active', index === active));
    const map = mapRef.current;
    if (!map) return;
    const step = steps[active];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) map.jumpTo({ center: step.coordinates, zoom: step.zoom });
    else map.flyTo({ center: step.coordinates, zoom: step.zoom, speed: 1.4, curve: 1.6, essential: false });
  }, [active, steps]);

  return (
    <div className='timeline'>
      <div className='timeline-map-wrap'>
        <div ref={container} className='timeline-map' role='img' aria-label={steps[active].mapLabel} />
        <p className='timeline-caption' aria-live='polite'>
          {steps[active].name}
        </p>
      </div>
      <ol className='timeline-steps'>
        {steps.map((step, index) => (
          <li
            key={step.name}
            ref={(node) => {
              stepRefs.current[index] = node;
            }}
            data-index={index}
            className={index === active ? 'timeline-step active' : 'timeline-step'}
          >
            <p className='eyebrow'>{step.stage}</p>
            <h3>{step.name}</h3>
            <p className='muted'>{step.area}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
