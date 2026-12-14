import type { Locale } from './types';

/** Interface text of the site, per language. */
const ui = {
  en: {
    languageName: 'English',
    metaTitle: 'Ramadhan | Earth Observation and GeoAI',
    metaDescription:
      'Portfolio of Ramadhan (ramiqcom): Earth observation and GeoAI for forests and floods. Projects, research papers and tutorials.',
    home: 'home',
    language: 'Language',
    mapOf: (place: string) => `Map of ${place}`,
    nav: { about: 'About', background: 'Background', personal: 'Personal', projects: 'Projects', research: 'Research', videos: 'Videos', contact: 'Contact' },
    greeting: (name: string) => `Hi, I'm ${name}.`,
    viewProjects: 'View projects',
    readResearch: 'Read my research',
    downloadCv: 'CV',
    cvUrl: 'https://github.com/ramiqcom/ramiqcom/blob/main/cv/Ramadhan_CV.pdf',
    portrait: (name: string) => `Portrait of ${name}`,
    detailsAndMap: 'Details and map',
    liveDemo: 'Live demo',
    sourceCode: 'Source code',
    moreOn: 'More on',
    fullListOn: 'Full list on',
    and: 'and',
    videosIntro: 'Tutorials on remote sensing, Earth Engine, Python, and geospatial web apps.',
    videosNote: '',
    watchMoreOn: 'Watch more on',
    getInTouch: 'Get in touch',
    hire: {
      title: 'Available for consulting and services',
      text: 'I take on consulting and service work in these areas. Tell me about your project.',
      topics: ['GIS', 'Remote sensing', 'Mapping', 'Forestry', 'Biomass', 'Natural hazards', 'Databases', 'Web development'],
      workedWith: 'Worked with',
      cta: 'Email me about a project',
      subject: 'Consulting enquiry',
    },
    papersNote: '',
    personal: { title: 'Personal', hobbies: 'Hobbies', politics: 'Political view', books: 'Books', whatItIs: 'What it is', goals: 'Goals', closest: 'Closest parties', by: 'By', covers: 'Covers:' },
    hobbies: ['Basketball. Favourite teams: Chicago Bulls and Boston Celtics. Favourite players: Derrick Rose, Paul George and Jayson Tatum.', 'PC games: Stellaris and Cities: Skylines II'],
    project: 'Project',
    allProjects: 'All projects',
    sourceOnGitHub: 'Source code on GitHub',
    outputMap: 'Output map',
    method: 'Method',
    tools: 'Tools',
    dataSources: 'Data sources',
    backToProjects: 'Back to all projects',
    map: {
      label: 'Map',
      loading: 'Loading map…',
      error: 'The map could not be loaded:',
      notConfigured: 'The data location is not configured (DATA_BASE_URL).',
      notPublished: 'The output map has not been published yet.',
      tileFailed: 'Tile request failed',
      opacity: 'Opacity',
    },
  },
  nl: {
    languageName: 'Nederlands',
    metaTitle: 'Ramadhan | Aardobservatie en GeoAI',
    metaDescription:
      'Portfolio van Ramadhan (ramiqcom): aardobservatie en GeoAI voor bossen en overstromingen. Projecten, wetenschappelijke artikelen en tutorials.',
    home: 'home',
    language: 'Taal',
    mapOf: (place: string) => `Kaart van ${place}`,
    nav: { about: 'Over mij', background: 'Achtergrond', personal: 'Persoonlijk', projects: 'Projecten', research: 'Onderzoek', videos: "Video's", contact: 'Contact' },
    greeting: (name: string) => `Hallo, ik ben ${name}.`,
    viewProjects: 'Bekijk projecten',
    readResearch: 'Lees mijn onderzoek',
    downloadCv: 'CV',
    cvUrl: 'https://github.com/ramiqcom/ramiqcom/blob/main/cv/Ramadhan_CV_NL.pdf',
    portrait: (name: string) => `Portret van ${name}`,
    detailsAndMap: 'Details en kaart',
    liveDemo: 'Live demo',
    sourceCode: 'Broncode',
    moreOn: 'Meer op',
    fullListOn: 'Volledige lijst op',
    and: 'en',
    videosIntro: 'Tutorials over remote sensing, Earth Engine, Python en geospatiale webapps.',
    videosNote: "De video's zijn in het Engels.",
    watchMoreOn: 'Meer bekijken op',
    getInTouch: 'Contact',
    hire: {
      title: 'Beschikbaar voor advies en diensten',
      text: 'Ik neem advieswerk en opdrachten aan op deze gebieden. Vertel me over uw project.',
      topics: ['GIS', 'Remote sensing', 'Kartering', 'Bosbouw', 'Biomassa', "Natuurrisico's", 'Databases', 'Webontwikkeling'],
      workedWith: 'Samengewerkt met',
      cta: 'Mail me over een project',
      subject: 'Adviesaanvraag',
    },
    papersNote: 'Artikelen staan onder hun oorspronkelijke, Engelse titel.',
    personal: { title: 'Persoonlijk', hobbies: 'Hobby’s', politics: 'Politieke visie', books: 'Boeken', whatItIs: 'Wat het is', goals: 'Doelen', closest: 'Dichtstbijzijnde partijen', by: 'Door', covers: 'Omslagen:' },
    hobbies: ['Basketbal. Favoriete teams: Chicago Bulls en Boston Celtics. Favoriete spelers: Derrick Rose, Paul George en Jayson Tatum.', 'Pc-games: Stellaris en Cities: Skylines II'],
    project: 'Project',
    allProjects: 'Alle projecten',
    sourceOnGitHub: 'Broncode op GitHub',
    outputMap: 'Resultaatkaart',
    method: 'Methode',
    tools: 'Tools',
    dataSources: 'Databronnen',
    backToProjects: 'Terug naar alle projecten',
    map: {
      label: 'Kaart',
      loading: 'Kaart laden…',
      error: 'De kaart kon niet worden geladen:',
      notConfigured: 'De datalocatie is niet ingesteld (DATA_BASE_URL).',
      notPublished: 'De resultaatkaart is nog niet gepubliceerd.',
      tileFailed: 'Tegelverzoek mislukt',
      opacity: 'Dekking',
    },
  },
  id: {
    languageName: 'Bahasa Indonesia',
    metaTitle: 'Ramadhan | Observasi Bumi dan GeoAI',
    metaDescription:
      'Portofolio Ramadhan (ramiqcom): observasi bumi dan GeoAI untuk hutan dan banjir. Proyek, makalah penelitian, dan tutorial.',
    home: 'beranda',
    language: 'Bahasa',
    mapOf: (place: string) => `Peta ${place}`,
    nav: { about: 'Tentang', background: 'Latar belakang', personal: 'Pribadi', projects: 'Proyek', research: 'Penelitian', videos: 'Video', contact: 'Kontak' },
    greeting: (name: string) => `Halo, saya ${name}.`,
    viewProjects: 'Lihat proyek',
    readResearch: 'Baca penelitian saya',
    downloadCv: 'CV',
    cvUrl: 'https://github.com/ramiqcom/ramiqcom/blob/main/cv/Ramadhan_CV_ID.pdf',
    portrait: (name: string) => `Foto ${name}`,
    detailsAndMap: 'Detail dan peta',
    liveDemo: 'Demo langsung',
    sourceCode: 'Kode sumber',
    moreOn: 'Selengkapnya di',
    fullListOn: 'Daftar lengkap di',
    and: 'dan',
    videosIntro: 'Tutorial tentang penginderaan jauh, Earth Engine, Python, dan aplikasi web geospasial.',
    videosNote: 'Video menggunakan bahasa Inggris.',
    watchMoreOn: 'Tonton lebih banyak di',
    getInTouch: 'Hubungi saya',
    hire: {
      title: 'Tersedia untuk konsultasi dan jasa',
      text: 'Saya menerima pekerjaan konsultasi dan jasa di bidang berikut. Ceritakan proyek Anda.',
      topics: ['GIS', 'Penginderaan jauh', 'Pemetaan', 'Kehutanan', 'Biomassa', 'Bencana alam', 'Basis data', 'Pengembangan web'],
      workedWith: 'Pernah bekerja sama dengan',
      cta: 'Kirim email tentang proyek',
      subject: 'Permintaan konsultasi',
    },
    papersNote: 'Makalah ditulis dengan judul aslinya dalam bahasa Inggris.',
    personal: { title: 'Pribadi', hobbies: 'Hobi', politics: 'Pandangan politik', books: 'Buku', whatItIs: 'Apa itu', goals: 'Tujuan', closest: 'Partai terdekat', by: 'Oleh', covers: 'Sampul:' },
    hobbies: ['Bola basket. Tim favorit: Chicago Bulls dan Boston Celtics. Pemain favorit: Derrick Rose, Paul George, dan Jayson Tatum.', 'Gim PC: Stellaris dan Cities: Skylines II'],
    project: 'Proyek',
    allProjects: 'Semua proyek',
    sourceOnGitHub: 'Kode sumber di GitHub',
    outputMap: 'Peta hasil',
    method: 'Metode',
    tools: 'Perangkat',
    dataSources: 'Sumber data',
    backToProjects: 'Kembali ke semua proyek',
    map: {
      label: 'Peta',
      loading: 'Memuat peta…',
      error: 'Peta tidak dapat dimuat:',
      notConfigured: 'Lokasi data belum diatur (DATA_BASE_URL).',
      notPublished: 'Peta hasil belum dipublikasikan.',
      tileFailed: 'Permintaan tile gagal',
      opacity: 'Opasitas',
    },
  },
} satisfies Record<Locale, unknown>;

export type UiText = (typeof ui)['en'];
export type MapText = UiText['map'];

export function getUi(locale: Locale): UiText {
  return ui[locale];
}

/** Path of a page in a language: English has no prefix. */
export function localePath(locale: Locale, path = '/'): string {
  if (locale === 'en') return path;
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

/**
 * Canonical and hreflang links of a page, for metadata. Only with SITE_URL set
 * (the site's public origin), because Next.js needs it to make them absolute.
 */
export function alternates(locale: Locale, path = '/') {
  if (!process.env.SITE_URL) return undefined;
  return {
    canonical: localePath(locale, path),
    languages: {
      en: localePath('en', path),
      nl: localePath('nl', path),
      id: localePath('id', path),
      'x-default': localePath('en', path),
    },
  };
}
