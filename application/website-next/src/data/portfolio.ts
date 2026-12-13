export type DataSource = {
  name: string;
  provider: string;
  url?: string;
};

export type Legend =
  | { type: 'categorical'; title: string; items: { color: string; label: string }[] }
  | { type: 'continuous'; title: string; colors: string[]; min: string; max: string };

type MapBase = {
  title: string;
  caption: string;
  legend: Legend;
  /** Initial view, [longitude, latitude]. */
  center: [number, number];
  zoom: number;
  basemap?: 'dark' | 'satellite';
  opacity?: number;
  /** Zoom to the COG's bounds once it is open. */
  fitToData?: boolean;
  attribution?: string;
};

export type ProjectMap =
  | (MapBase & {
      kind: 'cog';
      /** Path of the styled RGBA COG under DATA_BASE_URL, made by scripts/data/<slug>.sh. */
      path: string;
    })
  | (MapBase & {
      /** Tiles from /api/projects/<slug>/tiles, built in src/lib/ee-layers.ts. */
      kind: 'ee';
    });

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  repo: string;
  demo?: string;
  about: string[];
  method: string[];
  tools: string[];
  data: DataSource[];
  map?: ProjectMap;
};

export type Paper = {
  title: string;
  venue: string;
  year: number;
  doi: string;
};

export type Video = {
  title: string;
  id: string;
  year: number;
};

export const profile = {
  name: 'Ramadhan',
  role: 'Remote Sensing Data Scientist',
  company: { name: 'Space4Good', url: 'https://space4good.com' },
  location: 'Groningen, Netherlands',
  summary:
    'I turn satellite imagery into maps and insights, with a focus on forest and agroforestry biomass, land cover, seagrass, and flood hazard.',
  about: [
    'I am a remote sensing data scientist at Space4Good, working on biomass estimation from satellite data. I studied Cartography and Remote Sensing at Universitas Gadjah Mada in Indonesia and now live in the Netherlands.',
    'I work with Python, Google Earth Engine, GDAL, deep learning, and modern web mapping tools. I share what I learn through open-source code, geospatial web applications, and tutorials on my YouTube channel.',
  ],
  skills: [
    'Remote sensing',
    'GeoAI',
    'Google Earth Engine',
    'Python',
    'Deep learning',
    'GDAL',
    'TypeScript',
    'React',
    'Next.js',
    'Docker',
    'CI/CD',
    'Biomass and carbon',
  ],
};

const KLHK_CLASSES = [
  { color: '#006400', label: 'Primary dryland forest' },
  { color: '#228B22', label: 'Secondary dryland forest' },
  { color: '#4B0082', label: 'Primary mangrove forest' },
  { color: '#808000', label: 'Primary swamp forest' },
  { color: '#32CD32', label: 'Plantation forest' },
  { color: '#90EE90', label: 'Dry shrub' },
  { color: '#FF4500', label: 'Estate crop' },
  { color: '#F08080', label: 'Settlement' },
  { color: '#D2B48C', label: 'Bare ground' },
  { color: '#ADFF2F', label: 'Savanna and grasses' },
  { color: '#87CEFA', label: 'Open water' },
  { color: '#6A5ACD', label: 'Secondary mangrove forest' },
  { color: '#6B8E23', label: 'Secondary swamp forest' },
  { color: '#66CDAA', label: 'Wet shrub' },
  { color: '#FFD700', label: 'Pure dry agriculture' },
  { color: '#FFA500', label: 'Mixed dry agriculture' },
  { color: '#008080', label: 'Paddy field' },
  { color: '#E6E6FA', label: 'Fish pond or aquaculture' },
  { color: '#B22222', label: 'Port or harbour' },
  { color: '#C71585', label: 'Transmigration area' },
  { color: '#A0522D', label: 'Mining' },
  { color: '#7FFFD4', label: 'Swamp' },
];

const KLHK_SOURCE: DataSource = {
  name: 'Land cover of Indonesia (KLHK)',
  provider: 'Ministry of Environment and Forestry of Indonesia',
  url: 'https://sigap.menlhk.go.id/',
};

export const projects: Project[] = [
  {
    slug: 'meta-crown-delineation',
    title: 'Tree Crown Delineation from Meta Canopy Height',
    description:
      "A notebook that delineates individual tree crowns and treetops in any area from Meta's global 1 m canopy height map with a marker-controlled watershed.",
    tags: ['Python', 'Canopy height', 'Tree crowns'],
    repo: 'https://github.com/ramiqcom/meta-crown-delineation',
    about: [
      "A Jupyter notebook that finds individual trees in any area of interest: it delineates each tree crown and marks its treetop from Meta's global canopy height map, with a marker-controlled watershed.",
      'It runs on a laptop without credentials. The canopy height tiles are read over public HTTPS, and the notebook maps the crowns and trees and plots the distributions of tree height and crown area.',
    ],
    method: [
      'Load the area of interest and find the Meta canopy height tiles that cover it.',
      'Mosaic the tiles over the area and reproject them to a 1 m UTM grid.',
      'Smooth the canopy height with a Gaussian filter and find treetops as local maxima above 3 m.',
      'Grow a crown from each treetop with a watershed on the inverted canopy height, limited to pixels above 3 m.',
      'Drop crowns smaller than 4 m², polygonise the crowns and mark each tree at its crown centroid.',
      'Map the results and plot histograms of tree height and crown area.',
    ],
    tools: ['Python', 'NumPy', 'SciPy', 'scikit-image', 'rasterio', 'GeoPandas', 'Shapely', 'mercantile', 'Matplotlib', 'contextily', 'Jupyter', 'uv'],
    data: [
      {
        name: 'Global canopy height map, v2 (v1 optional)',
        provider: 'Meta; v1 with the World Resources Institute, on AWS Open Data',
        url: 'https://registry.opendata.aws/dataforgood-fb-forests/',
      },
      { name: 'World Imagery basemap', provider: 'Esri' },
    ],
    map: {
      kind: 'cog',
      path: 'meta-crown-delineation/tree_crowns_visual.tif',
      title: 'Tree crowns by tree height',
      caption:
        'Crowns delineated by the notebook in its sample area, about 24 ha of the Vondelpark in Amsterdam, each coloured by its tree height from Meta canopy height v2. The crowns are derived from modelled canopy height and are not checked against field data.',
      legend: {
        type: 'continuous',
        title: 'Tree height',
        colors: ['#ffffe5', '#f7fcb9', '#d9f0a3', '#addd8e', '#78c679', '#41ab5d', '#238443', '#006837', '#004529'],
        min: '3 m',
        max: '30 m',
      },
      center: [4.87, 52.3585],
      zoom: 16,
      basemap: 'satellite',
      fitToData: true,
      attribution: 'Canopy height: Meta',
    },
  },
  {
    slug: 'forest-fire-mapping-tutorial',
    title: 'Forest Fire Mapping with NASA FIRMS',
    description:
      'A tutorial that turns NASA FIRMS fire alerts into 1 km fire maps by province and district, combined with forest cover.',
    tags: ['Python', 'NASA FIRMS', 'Forest fire'],
    repo: 'https://github.com/ramiqcom/forest-fire-mapping-tutorial',
    about: [
      'A step-by-step tutorial that turns NASA FIRMS satellite fire alerts into forest fire maps for any set of provinces. It runs in Docker on your own computer, and its only credential is a free FIRMS MAP_KEY.',
      'The example covers Kalimantan Tengah (Central Kalimantan) from August to October 2026: fire alerts counted on a grid of about 1 km, compared with forest types and summarised per district.',
    ],
    method: [
      'Read the provinces of the area of interest from GADM.',
      'Download FIRMS near real-time alerts from VIIRS (S-NPP, NOAA-20, NOAA-21) and MODIS per province in 5-day windows, and clip them to each province.',
      'Count the alerts per cell of 0.009° (about 1 km), with the sea and water masked using ESA WorldCover.',
      'Optionally add Forest Typology 2020 land cover, Sentinel-1 radar composites and surface water history.',
      'In the notebook, map the alerts, forest types and fire counts, and summarise alerts per district and per land cover class.',
    ],
    tools: ['Python', 'GDAL', 'GeoPandas', 'pandas', 'rasterio', 'Matplotlib', 'Docker Compose', 'Jupyter'],
    data: [
      { name: 'FIRMS active fire alerts', provider: 'NASA', url: 'https://firms.modaps.eosdis.nasa.gov/' },
      { name: 'GADM 4.1 administrative boundaries', provider: 'GADM', url: 'https://gadm.org/' },
      { name: 'WorldCover 2021', provider: 'European Space Agency', url: 'https://esa-worldcover.org/' },
      {
        name: 'Forest Typology 2020',
        provider: 'Source Cooperative',
        url: 'https://source.coop/epoch/forest-typology-2020',
      },
    ],
    map: {
      kind: 'cog',
      path: 'forest-fire-mapping-tutorial/fire_alert_count_visual.tif',
      title: 'Fire alerts per 1 km cell',
      caption:
        'NASA FIRMS fire alerts counted per cell of about 1 km in Kalimantan Tengah, 1 August to 31 October 2026. An alert is a satellite detection of a heat anomaly, not a confirmed fire or burned area.',
      legend: {
        type: 'continuous',
        title: 'Alerts per cell',
        colors: ['#fed976', '#feb24c', '#fd8d3c', '#fc4e2a', '#e31a1c', '#bd0026', '#800026'],
        min: '1',
        max: '100 or more',
      },
      center: [113.5, -1.7],
      zoom: 6.3,
      fitToData: true,
      attribution: 'Fire alerts: NASA FIRMS',
    },
  },
  {
    slug: 'indonesia-biomass',
    title: 'Indonesia Land Cover and Biomass',
    description:
      "An application to visualize and analyze Indonesia's land cover and aboveground biomass maps.",
    tags: ['Next.js', 'Earth Engine', 'Biomass'],
    repo: 'https://github.com/ramiqcom/indonesia-biomass',
    demo: 'https://indonesia-biomass.vercel.app/',
    about: [
      "A web application to explore Indonesia's official land cover maps for 2000, 2011, 2016, 2019 and 2021, and the aboveground biomass they imply.",
      'Click a location to read its class and biomass, or upload a shapefile, KML or GeoJSON to chart the land cover area of your area over time.',
    ],
    method: [
      'Load the KLHK land cover map of the chosen year from an Earth Engine asset collection.',
      'Give each land cover class its mean aboveground biomass from a lookup table.',
      'Serve both maps as Earth Engine tiles to a MapLibre web map.',
      'For an uploaded area, sum the area of each class per year in Earth Engine and chart it.',
    ],
    tools: ['Next.js', 'React', 'TypeScript', 'Earth Engine API', 'MapLibre GL JS', 'Turf.js', 'shpjs', 'Google Charts'],
    data: [
      KLHK_SOURCE,
      { name: 'Mean aboveground biomass per land cover class', provider: 'Lookup table in the application' },
    ],
    map: {
      kind: 'ee',
      title: 'Aboveground biomass 2021',
      caption:
        "Aboveground biomass in 2021, mapped by giving each KLHK land cover class its mean biomass from the app's lookup table. It shows class averages, not biomass estimated per pixel.",
      legend: {
        type: 'continuous',
        title: 'AGB (C ton/ha)',
        colors: ['lightyellow', 'lightgreen', 'green', 'darkgreen'],
        min: '0',
        max: '300',
      },
      center: [118, -2],
      zoom: 4.2,
      attribution: 'Land cover: KLHK',
    },
  },
  {
    slug: 'landcover-analysis',
    title: 'World Land Cover Analysis',
    description: "An application to visualize and analyze the world's land cover map.",
    tags: ['Next.js', 'Earth Engine', 'Land cover'],
    repo: 'https://github.com/ramiqcom/landcover-analysis',
    demo: 'https://landcover-analysis.vercel.app/',
    about: [
      'A web application to view the global GLC_FCS30D land cover map at 30 m from 1985 to 2022 and to measure land cover change in your own area.',
      'Upload an area of interest and the app charts the area of each land cover class over time, computed on the fly in Earth Engine.',
    ],
    method: [
      'Read GLC_FCS30D from the Earth Engine community catalogue: five-yearly maps before 2000 and annual maps from 2000.',
      'Select the band of the chosen year, mosaic the tiles and style the classes with the dataset palette.',
      'Serve the map as Earth Engine tiles to MapLibre.',
      'For an uploaded area, sum the area of each class per year and chart the change.',
    ],
    tools: ['Next.js', 'React', 'TypeScript', 'Earth Engine API', 'MapLibre GL JS', 'Chart.js', 'Turf.js', 'shpjs'],
    data: [
      {
        name: 'GLC_FCS30D global land cover, 1985 to 2022',
        provider: 'Liu, Zhang and Zhao (2023), in the Earth Engine community catalogue',
        url: 'https://doi.org/10.5281/zenodo.8239305',
      },
    ],
    map: {
      kind: 'ee',
      title: 'Land cover 2022',
      caption:
        'GLC_FCS30D land cover in 2022. The map shows all 35 classes in the dataset colours; the legend groups related classes.',
      legend: {
        type: 'categorical',
        title: 'Land cover',
        items: [
          { color: '#ffff64', label: 'Cropland' },
          { color: '#006400', label: 'Forest' },
          { color: '#966400', label: 'Shrubland' },
          { color: '#ffb432', label: 'Grassland' },
          { color: '#ffebaf', label: 'Sparse vegetation' },
          { color: '#00a884', label: 'Wetland' },
          { color: '#f57ab6', label: 'Mangrove' },
          { color: '#c31400', label: 'Impervious surface' },
          { color: '#fff5d7', label: 'Bare area' },
          { color: '#0046c8', label: 'Water' },
          { color: '#ffffff', label: 'Permanent ice and snow' },
        ],
      },
      center: [15, 15],
      zoom: 1.6,
      attribution: 'Land cover: GLC_FCS30D',
    },
  },
  {
    slug: 'world-population',
    title: 'World Population Explorer',
    description: "An application to visualize and analyze the world's population map.",
    tags: ['Next.js', 'Earth Engine', 'Population'],
    repo: 'https://github.com/ramiqcom/world-population',
    demo: 'https://world-population-coral.vercel.app/',
    about: [
      "A web application to map the European Commission's GHS-POP population grid from 1975 to 2030 and the trend in population over that period.",
      'Upload an area of interest to chart its population over time.',
    ],
    method: [
      'Load the GHS-POP R2023A population grid of the chosen year from Earth Engine.',
      'Compute the trend layer as the yearly change between 1975 and 2030, relative to 1975, in percent.',
      'Serve the layers as Earth Engine tiles to MapLibre.',
      'For an uploaded area, sum the population of every epoch and chart it.',
    ],
    tools: ['Next.js', 'React', 'TypeScript', 'Earth Engine API', 'MapLibre GL JS', 'Chart.js', 'Turf.js'],
    data: [
      {
        name: 'GHS-POP R2023A population grid',
        provider: 'European Commission, Joint Research Centre',
        url: 'https://doi.org/10.2905/2FF68A52-5B5B-4A22-8F40-C41DA8332CFE',
      },
    ],
    map: {
      kind: 'ee',
      title: 'Population 2020',
      caption:
        'GHS-POP R2023A population in 2020, in people per 100 m cell (one hectare). The dataset epochs after 2020 are projections.',
      legend: {
        type: 'continuous',
        title: 'People per hectare',
        colors: ['black', 'darkgreen', 'green', 'lightgreen', 'white'],
        min: '0',
        max: '100 or more',
      },
      center: [15, 15],
      zoom: 1.6,
      opacity: 1,
      attribution: 'Population: European Commission JRC',
    },
  },
  {
    slug: 'hansen-global-forest-change',
    title: 'Hansen Global Forest Change',
    description:
      'A web map of Hansen Global Forest Change data served from Cloud Optimized GeoTIFFs with a GDAL tile server.',
    tags: ['TypeScript', 'GDAL', 'COG'],
    repo: 'https://github.com/ramiqcom/hansen-global-forest-change',
    about: [
      'A web map and tile server for the Hansen Global Forest Change data. The source tiles were converted to Cloud Optimized GeoTIFFs, so each map tile is cut on the fly with GDAL from only the bytes it needs.',
      'Upload an area to chart its forest cover from 2000 onwards and download the layer.',
    ],
    method: [
      'Convert the Hansen tree cover 2000 and loss year tiles to Cloud Optimized GeoTIFFs in a public bucket, with a GeoJSON index of the tiles.',
      'For each requested map tile, find the source tiles it overlaps and read only that window over HTTP with GDAL.',
      'Mask tree cover by the loss up to the chosen year, colour the result with gdaldem and return it as a WebP tile.',
      'For an uploaded area, count the forest pixels (tree cover of at least 80 %) per year and chart the forest area.',
    ],
    tools: ['TypeScript', 'Node.js', 'Fastify', 'GDAL', 'Next.js', 'React', 'MapLibre GL JS', 'Chart.js', 'Docker', 'Cloud Run'],
    data: [
      {
        name: 'Global Forest Change',
        provider: 'Hansen, Potapov, Moore, Hancher et al., University of Maryland',
        url: 'https://storage.googleapis.com/earthenginepartners-hansen/GFC-2023-v1.11/download.html',
      },
    ],
    map: {
      kind: 'cog',
      path: 'hansen-global-forest-change/hansen_lossyear_borneo_visual.tif',
      title: 'Year of forest loss',
      caption:
        'Year of tree cover loss in southern and central Borneo (110° to 116° E, 3.5° S to 1° N), read from the COGs of the project at about 55 m.',
      legend: {
        type: 'continuous',
        title: 'Year of loss',
        colors: ['#ffffe0', '#ffd700', '#ffa500', '#ff4500', '#ff0000', '#b22222'],
        min: '2001',
        max: 'Latest',
      },
      center: [113, -1.25],
      zoom: 6,
      fitToData: true,
      attribution: 'Forest change: Hansen et al., UMD',
    },
  },
  {
    slug: 'deep-learning-lc-unet',
    title: 'Land Cover Classification with U-Net',
    description: 'A deep learning notebook that classifies land cover from satellite imagery.',
    tags: ['Python', 'Deep learning', 'U-Net'],
    repo: 'https://github.com/ramiqcom/deep-learning-lc-unet',
    about: [
      'Two notebooks that train a U-Net, a convolutional neural network for image segmentation, to classify land cover from a 2023 Landsat image of Kerinci, Jambi, in Sumatra.',
      'The labels come from the land cover map of the Indonesian Ministry of Environment and Forestry (KLHK), so the model learns to reproduce its classes from the imagery.',
    ],
    method: [
      'Remap the 22 KLHK land cover codes to values 1 to 22.',
      'Make a false colour composite of Landsat bands 5, 6 and 7 (near infrared and two shortwave infrared bands).',
      'Sample 20 random patches of 128 × 128 pixels per class from the image and the labels.',
      'Split the patches 80/20 and augment the training patches with flips and rotations.',
      'Train a 4-level U-Net with Adam and categorical cross-entropy, stopping early when the validation loss stops improving.',
      'Evaluate with a confusion matrix, then predict the whole scene and save it as a GeoTIFF.',
    ],
    tools: ['Python', 'TensorFlow', 'Keras', 'rasterio', 'GeoPandas', 'scikit-learn', 'scikit-image', 'Matplotlib', 'Jupyter'],
    data: [
      { name: 'Landsat composite of Kerinci, 2023', provider: 'USGS and NASA Landsat, composite by the author' },
      KLHK_SOURCE,
    ],
    map: {
      kind: 'cog',
      path: 'deep-learning-lc-unet/lc_unet_kerinci_visual.tif',
      title: 'Predicted land cover',
      caption:
        'Land cover predicted by the U-Net for the Kerinci scene. It is a model output trained on KLHK land cover; the notebook reports accuracy on held-out patches only.',
      legend: { type: 'categorical', title: 'Land cover (KLHK classes)', items: KLHK_CLASSES },
      center: [101.43, -2.13],
      zoom: 9,
      fitToData: true,
    },
  },
  {
    slug: 'forest-classification-gedi',
    title: 'Forest Classification with GEDI',
    description:
      'A notebook that maps primary and secondary forest from GEDI lidar samples, Landsat and radar with Random Forest.',
    tags: ['Python', 'GEDI', 'Random Forest'],
    repo: 'https://github.com/ramiqcom/forest-classification-gedi',
    about: [
      'A notebook that maps primary forest, secondary forest and non-forest in Kerinci, Sumatra, by combining GEDI lidar samples with Landsat and ALOS PALSAR imagery.',
      'Random Forest models first predict canopy height and tree cover for every pixel from the GEDI samples, then a classifier separates primary from secondary forest.',
    ],
    method: [
      'Load GEDI sample points with canopy height and tree cover, and the Landsat and PALSAR images of Kerinci.',
      'Compute spectral indices (NDMI, NBR, NBR2, NDWI, MNDWI) and radar ratios, and mask water, built-up and non-vegetated areas.',
      'Train Random Forest regressors on the four strongest predictors to map canopy height and tree cover.',
      'Average the predictions over SLIC image segments.',
      'Keep as forest the areas with canopy height above 15 m and tree cover above 70 %.',
      'Label primary and secondary forest from KLHK land cover samples, train a Random Forest classifier on canopy height and tree cover, and polygonise the result.',
    ],
    tools: ['Python', 'scikit-learn', 'scikit-image', 'rasterio', 'GeoPandas', 'NumPy', 'pandas', 'Matplotlib', 'Jupyter'],
    data: [
      { name: 'GEDI canopy height and tree cover samples', provider: 'NASA GEDI, sampled by the author' },
      { name: 'Landsat composite of Kerinci, 2023', provider: 'USGS and NASA Landsat, composite by the author' },
      { name: 'ALOS PALSAR radar of Kerinci, 2023', provider: 'JAXA, composite by the author' },
      KLHK_SOURCE,
    ],
    map: {
      kind: 'cog',
      path: 'forest-classification-gedi/forest_class_kerinci_visual.tif',
      title: 'Forest classes',
      caption:
        'Forest classes from the notebook in Kerinci, rasterized from its committed output at about 30 m. A model output without an independent accuracy assessment.',
      legend: {
        type: 'categorical',
        title: 'Forest class',
        items: [
          { color: '#ffffe0', label: 'Non-forest' },
          { color: '#008000', label: 'Secondary forest' },
          { color: '#006400', label: 'Primary forest' },
        ],
      },
      center: [101.43, -2.13],
      zoom: 9,
      fitToData: true,
    },
  },
  {
    slug: 'oil-palm-papua',
    title: 'Oil Palm Mapping in Papua',
    description:
      'Mapping land cover and oil palm in South Papua from Landsat composites with Random Forest and U-Net models.',
    tags: ['Python', 'Landsat', 'Deep learning'],
    repo: 'https://github.com/ramiqcom/oil-palm-papua',
    about: [
      'A Python pipeline that maps land cover and oil palm plantations in South Papua from annual Landsat composites, every five years from 2000 to 2025.',
      'A random forest model classifies land cover, a U-Net detects oil palm, and a notebook charts where natural forest turned into oil palm.',
    ],
    method: [
      'Stack GLAD Landsat annual composites with NASADEM elevation and spectral indices.',
      'Train an XGBoost random forest on KLHK land cover remapped to 10 classes, and predict land cover every five years from 2000 to 2025.',
      'Train a U-Net on 128 × 128 chips of the 2020 near and shortwave infrared bands to detect oil palm.',
      'Smooth and polygonise the maps and save them as Cloud Optimized GeoTIFFs.',
      'Chart when oil palm first appears and the natural forest it replaced.',
    ],
    tools: ['Python', 'XGBoost', 'TensorFlow', 'Keras', 'scikit-learn', 'rasterio', 'GeoPandas', 'GDAL', 'Docker'],
    data: [
      { name: 'GLAD Landsat Analysis Ready Data', provider: 'University of Maryland GLAD', url: 'https://glad.umd.edu/ard/home' },
      KLHK_SOURCE,
      { name: 'NASADEM elevation', provider: 'NASA' },
    ],
  },
  {
    slug: 'remote-sensing-python',
    title: 'Remote Sensing with Python',
    description: 'A collection of scripts and notebooks for remote sensing analysis with Python.',
    tags: ['Python', 'Notebooks', 'Tutorials'],
    repo: 'https://github.com/ramiqcom/remote-sensing-python',
    about: [
      'A collection of notebooks and jobs for remote sensing with Python: cloud-free Landsat composites, land cover and forest classification, flood mapping, oil palm mapping, GEDI samples and satellite embeddings.',
      'The map shows the oil palm notebook, which maps oil palm with Sentinel-1 radar in Central Kalimantan and how it changed from 2020 to 2024.',
    ],
    method: [
      'Search Sentinel-1 RTC scenes on Microsoft Planetary Computer for May to August of 2020, 2022 and 2024.',
      'Reproject them to a 30 m grid and take the per-pixel median of each year.',
      'Compute the radar vegetation index (RVI) from the VV and VH bands.',
      'Segment the composite with SLIC and average each segment.',
      'Classify oil palm where the RVI is above 0.675 and VH below 0.075, then compare 2020 with 2024.',
    ],
    tools: ['Python', 'rasterio', 'xarray', 'GeoPandas', 'pystac-client', 'Planetary Computer', 'scikit-image', 'scikit-learn', 'TensorFlow', 'Jupyter'],
    data: [
      {
        name: 'Sentinel-1 RTC',
        provider: 'Copernicus Sentinel-1, processed by Microsoft Planetary Computer',
        url: 'https://planetarycomputer.microsoft.com/dataset/sentinel-1-rtc',
      },
    ],
    map: {
      kind: 'cog',
      path: 'remote-sensing-python/oil_palm_change_2020_2024_visual.tif',
      title: 'Oil palm change 2020 to 2024',
      caption:
        'Oil palm change from 2020 to 2024 in part of Central Kalimantan, from a two-threshold rule on Sentinel-1 radar. Not validated against field or high-resolution data.',
      legend: {
        type: 'categorical',
        title: 'Change',
        items: [
          { color: '#38bdf8', label: 'Oil palm loss' },
          { color: '#f97316', label: 'Oil palm growth' },
        ],
      },
      center: [112.27, -2.26],
      zoom: 10,
      basemap: 'satellite',
      fitToData: true,
    },
  },
];

export const papers: Paper[] = [
  {
    title:
      'Comparing Public and Commercial Satellites to Estimate Agroforestry Aboveground Biomass in Santa Paolina, Follonica',
    venue: 'Distributed Computing and Artificial Intelligence (Springer)',
    year: 2026,
    doi: '10.1007/978-3-032-05745-7_22',
  },
  {
    title:
      'Comparing Advantages and Disadvantages of Ground-Based Destructive Methods with Remote Sensing for Tree Biomass Estimation',
    venue: 'Distributed Computing and Artificial Intelligence (Springer)',
    year: 2026,
    doi: '10.1007/978-3-032-05745-7_24',
  },
  {
    title:
      'Tree Biomass Estimation in Agroforestry for Carbon Farming: A Comparative Analysis of Timing, Costs, and Methods',
    venue: 'Forests',
    year: 2025,
    doi: '10.3390/f16081287',
  },
  {
    title:
      'Mapping the dynamics of seagrass aboveground carbon stock in a developing coastal area: case study of Kuta Mandalika, Lombok Island, Indonesia',
    venue: 'Environmental Monitoring and Assessment',
    year: 2025,
    doi: '10.1007/s10661-025-14534-0',
  },
  {
    title:
      'Monitoring Mangrove Biomass and Carbon Stocks in the Brazilian Amazon: Insights from GEDI and Sentinel-2 for Conservation',
    venue: 'IGARSS 2025, IEEE International Geoscience and Remote Sensing Symposium',
    year: 2025,
    doi: '10.1109/igarss55030.2025.11243213',
  },
  {
    title:
      'The Use of High-Resolution Satellite Imagery and Artificial Intelligence for Above-Ground Biomass Modelling in the Mediterranean Region: A Review',
    venue: 'Distributed Computing and Artificial Intelligence (Springer)',
    year: 2025,
    doi: '10.1007/978-3-031-76459-2_36',
  },
  {
    title:
      'The development land utilization and cover of the Jambi district are examined and forecasted using Google Earth Engine and CNN1D',
    venue: 'Remote Sensing Applications: Society and Environment',
    year: 2024,
    doi: '10.1016/j.rsase.2024.101175',
  },
  {
    title: 'Relationship between circularity ratio and flood hazard of Java Island’s watershed',
    venue: 'Eighth Geoinformation Science Symposium 2023 (SPIE)',
    year: 2024,
    doi: '10.1117/12.3009342',
  },
  {
    title:
      'Sentinel-1-derived Multi-Temporal Flood Hazard of North and South Java: The Case of Bodri and Serayu Watershed',
    venue: '2023 8th Asia-Pacific Conference on Synthetic Aperture Radar (APSAR)',
    year: 2024,
    doi: '10.1109/apsar58496.2023.10388940',
  },
];

export const videos: Video[] = [
  { title: 'Mapping Oil Palm using Sentinel-1 RTC in Python', id: 'pTVAOVotWX8', year: 2025 },
  {
    title: 'Hansen Global Forest Change Web Map Tile Server with NodeJS, GDAL, and Cloud Optimized GeoTIFF',
    id: 'osOjnBXouto',
    year: 2025,
  },
  {
    title: 'Deep Learning Satellite Imagery Land Cover Classification with U-Net',
    id: 'AoDcVaJE-1s',
    year: 2024,
  },
  {
    title: 'Land Cover Classification Using Python, Remote Sensing Data, and Machine Learning',
    id: 'V6z9PQxFVDY',
    year: 2024,
  },
  {
    title: 'Generating 10-meter Land Surface Temperature with Sentinel-2, SRTM, and Landsat in Earth Engine',
    id: '3LOMNzBHmjs',
    year: 2024,
  },
  { title: 'Indonesia Land Cover and AGB Analysis Application', id: 'P5B5aQYLkD8', year: 2024 },
  {
    title: "Mapping Indonesia's Tropical Glacier Loss in Puncak Jaya using Google Earth Engine",
    id: 'mQY9xFboRYQ',
    year: 2024,
  },
  { title: 'Mapping Flood Hazard using Sentinel-1 in Google Earth Engine', id: 'IQPss3b3rgU', year: 2024 },
  {
    title: 'Modelling Mangrove Biomass 2019 - 2023 with GEDI Data using Google Earth Engine',
    id: 'xwaAoiWoHDw',
    year: 2024,
  },
  {
    title: 'World Population Explorer and Analysis Application with Next, Maplibre, and Earth Engine',
    id: 'GDNweqDgSL0',
    year: 2024,
  },
  {
    title: 'Adding Earth Engine Layer to Your Web Map with Maplibre, Next, and Earth Engine for NodeJS',
    id: '-353-xG0wLY',
    year: 2024,
  },
  {
    title: 'Land Cover Change Analysis Application using Maplibre, Next and Earth Engine',
    id: 'JGHEiUuTT1Q',
    year: 2024,
  },
  {
    title: 'Generate Monthly Cloudless Composite Imagery in Google Earth Engine',
    id: 'KriQyiwK9Gk',
    year: 2023,
  },
  { title: 'Simple Web App to Visualize Shapefile in Browser', id: '-x1aWzcxWzA', year: 2023 },
  {
    title: 'Create Urban Density Index using Spectral Indices and Convolution in Google Earth Engine',
    id: 'N5lb6rQkLDc',
    year: 2023,
  },
];

export const links = {
  youtube: 'https://www.youtube.com/@ramiqcom',
  github: 'https://github.com/ramiqcom',
};

export const contacts = [
  { label: 'Email', href: 'mailto:ramiqcom@gmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ramiqcom' },
  { label: 'GitHub', href: 'https://github.com/ramiqcom' },
  { label: 'YouTube', href: 'https://www.youtube.com/@ramiqcom' },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=TAZp-ggAAAAJ&hl=en' },
  { label: 'ORCID', href: 'https://orcid.org/0009-0006-9501-9071' },
  { label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Ramadhan_Ramadhan7' },
];

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Videos', href: '#videos' },
  { label: 'Contact', href: '#contact' },
];
