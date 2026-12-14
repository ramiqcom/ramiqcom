import type { Locale } from '@/i18n/types';

type Text = Record<Locale, string>;

export type Place = {
  /** What this place was to me, in each language. */
  stage: Text;
  name: string;
  area: Text;
  /** [longitude, latitude], from OpenStreetMap (Nominatim and Overpass). */
  coordinates: [number, number];
  zoom: number;
};

export const backgroundIntro: Text = {
  en: 'I grew up in Jambi and Palembang on Sumatra, studied geography in Yogyakarta, and now live in Groningen and work in The Hague.',
  nl: 'Ik ben opgegroeid in Jambi en Palembang op Sumatra, studeerde geografie in Yogyakarta en woon nu in Groningen en werk in Den Haag.',
  id: 'Saya tumbuh di Jambi dan Palembang, Sumatra, belajar geografi di Yogyakarta, dan kini tinggal di Groningen serta bekerja di Den Haag.',
};

export const places: Place[] = [
  {
    stage: { en: 'Childhood and hometown', nl: 'Jeugd en thuisstad', id: 'Masa kecil dan kampung halaman' },
    name: 'Jelutung',
    area: { en: 'Jambi City, Jambi, Indonesia', nl: 'Jambi-stad, Jambi, Indonesië', id: 'Kota Jambi, Jambi, Indonesia' },
    coordinates: [103.6165627, -1.6160711],
    zoom: 13,
  },
  {
    stage: { en: 'Primary school', nl: 'Basisschool', id: 'Sekolah dasar' },
    name: 'SD Negeri 135 Palembang',
    // When I went there it was SD Negeri 156; location from Google Maps.
    area: {
      en: 'Formerly SD Negeri 156 · Sukarami, Palembang, Indonesia',
      nl: 'Voorheen SD Negeri 156 · Sukarami, Palembang, Indonesië',
      id: 'Dahulu SD Negeri 156 · Sukarami, Palembang, Indonesia',
    },
    coordinates: [104.691888, -2.912303],
    zoom: 15,
  },
  {
    stage: { en: 'Junior high school', nl: 'Onderbouw middelbare school', id: 'Sekolah menengah pertama' },
    name: 'SMP Negeri 11 Palembang',
    area: { en: 'Sukarami, Palembang, Indonesia', nl: 'Sukarami, Palembang, Indonesië', id: 'Sukarami, Palembang, Indonesia' },
    coordinates: [104.692969, -2.904044],
    zoom: 15,
  },
  {
    stage: { en: 'Senior high school', nl: 'Bovenbouw middelbare school', id: 'Sekolah menengah atas' },
    name: 'SMA Negeri 13 Palembang',
    area: { en: 'Sukarami, Palembang, Indonesia', nl: 'Sukarami, Palembang, Indonesië', id: 'Sukarami, Palembang, Indonesia' },
    coordinates: [104.7015816, -2.9124637],
    zoom: 15,
  },
  {
    stage: { en: 'University', nl: 'Universiteit', id: 'Kuliah' },
    name: 'Faculty of Geography, Universitas Gadjah Mada',
    area: { en: 'Yogyakarta, Indonesia', nl: 'Yogyakarta, Indonesië', id: 'Yogyakarta, Indonesia' },
    coordinates: [110.3774482, -7.7662784],
    zoom: 15,
  },
  {
    stage: { en: 'Exchange programme', nl: 'Uitwisselingsprogramma', id: 'Program pertukaran' },
    name: 'ITC Faculty of Geo-Information Science and Earth Observation, University of Twente',
    // Address from the CV: ITC's building at Hengelosestraat 99 at the time of the exchange.
    area: {
      en: 'HTHT minor in GIS and Earth Observation, Sep 2021 to Feb 2022 · Enschede, the Netherlands',
      nl: 'HTHT-minor GIS and Earth Observation, sep 2021 tot feb 2022 · Enschede, Nederland',
      id: 'Minor HTHT GIS and Earth Observation, Sep 2021 hingga Feb 2022 · Enschede, Belanda',
    },
    coordinates: [6.8860154, 52.2238315],
    zoom: 15,
  },
  {
    stage: { en: 'Where I live', nl: 'Waar ik woon', id: 'Tempat tinggal' },
    name: 'Groningen',
    area: { en: 'Groningen, the Netherlands', nl: 'Groningen, Nederland', id: 'Groningen, Belanda' },
    coordinates: [6.5680077, 53.2190652],
    zoom: 12,
  },
  {
    stage: { en: 'Where I work', nl: 'Waar ik werk', id: 'Tempat kerja' },
    name: 'Space4Good, The Humanity Hub',
    area: { en: 'Fluwelen Burgwal 58, The Hague, the Netherlands', nl: 'Fluwelen Burgwal 58, Den Haag, Nederland', id: 'Fluwelen Burgwal 58, Den Haag, Belanda' },
    coordinates: [4.3187446, 52.0791103],
    zoom: 15,
  },
];
