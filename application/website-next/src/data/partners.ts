/**
 * Organisations and projects shown as logos under the consulting card.
 * Logos come from each organisation's own website, except the Nusantara logo
 * (Wikimedia Commons, public domain). The VCP and SAIL logos are white on their
 * sites; the copies here have the white parts set to near black for light tiles.
 */
export type Partner = {
  name: string;
  url: string;
  /** Path under public/. Without it the tile shows the name as text. */
  logo?: string;
};

export const partners: Partner[] = [
  { name: 'Space4Good', url: 'https://www.space4good.com', logo: '/logos/space4good.png' },
  { name: 'INNO4CFIs', url: 'https://inno4cfis.eu', logo: '/logos/inno4cfis.png' },
  { name: 'BioMonitor4CAP', url: 'https://biomonitor4cap.eu', logo: '/logos/biomonitor4cap.svg' },
  { name: 'Arsari Group', url: 'https://www.arsari.co.id', logo: '/logos/arsari.png' },
  { name: 'Otorita Ibu Kota Nusantara (OIKN)', url: 'https://www.ikn.go.id', logo: '/logos/oikn.svg' },
  { name: 'Louis Bolk Institute', url: 'https://www.louisbolk.nl/en', logo: '/logos/louis-bolk.svg' },
  { name: 'Mama Nature', url: 'https://www.mamanature.org', logo: '/logos/mama-nature.avif' },
  { name: 'FIERCE', url: 'https://project-fierce.eu/', logo: '/logos/fierce.png' },
  { name: 'Volkswagen ClimatePartner (VCP)', url: 'https://volkswagen-climatepartner.com/', logo: '/logos/vcp.svg' },
  { name: 'geoRegula', url: 'https://business.esa.int/projects/georegula' },
  { name: 'SAIL Investments', url: 'https://sail-investments.com/', logo: '/logos/sail.svg' },
  { name: 'The HALO Trust', url: 'https://www.halotrust.org', logo: '/logos/halo.svg' },
];
