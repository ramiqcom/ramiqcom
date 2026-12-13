import type { PortfolioText } from '../types';

const KLHK_SOURCE_NL = {
  name: 'Landbedekking van Indonesië (KLHK)',
  provider: 'Ministerie van Milieu en Bosbouw van Indonesië',
};

const nl: PortfolioText = {
  profile: {
    role: 'Remote Sensing Data Scientist',
    location: 'Groningen, Nederland',
    summary:
      'Ik zet satellietbeelden om in kaarten en inzichten, met de nadruk op biomassa van bos en agroforestry, landbedekking, zeegras en overstromingsgevaar.',
    about: [
      'Ik ben remote sensing data scientist bij Space4Good en werk aan het schatten van biomassa uit satellietdata. Ik heb Cartografie en Remote Sensing gestudeerd aan de Universitas Gadjah Mada in Indonesië en woon nu in Nederland.',
      'Ik werk met Python, Google Earth Engine, GDAL, deep learning en moderne tools voor webkaarten. Wat ik leer, deel ik via open-source code, geospatiale webapplicaties en tutorials op mijn YouTube-kanaal.',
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
      'Biomassa en koolstof',
    ],
  },
  klhkClasses: [
    'Primair bos op droog land',
    'Secundair bos op droog land',
    'Primair mangrovebos',
    'Primair moerasbos',
    'Plantagebos',
    'Droog struikgewas',
    'Plantagegewassen',
    'Bebouwing',
    'Kale grond',
    'Savanne en grasland',
    'Open water',
    'Secundair mangrovebos',
    'Secundair moerasbos',
    'Nat struikgewas',
    'Zuivere droge landbouw',
    'Gemengde droge landbouw',
    'Rijstveld',
    'Visvijver of aquacultuur',
    'Haven',
    'Transmigratiegebied',
    'Mijnbouw',
    'Moeras',
  ],
  projects: {
    'meta-crown-delineation': {
      title: 'Afbakening van boomkronen uit Meta canopy height',
      description:
        'Een notebook dat in elk gebied individuele boomkronen en boomtoppen afbakent uit de wereldwijde kaart van kroonhoogte op 1 m van Meta, met een marker-controlled watershed.',
      tags: ['Python', 'Kroonhoogte', 'Boomkronen'],
      about: [
        'Een Jupyter-notebook dat individuele bomen vindt in elk interessegebied: het bakent elke boomkroon af en markeert de boomtop uit de wereldwijde kaart van kroonhoogte van Meta, met een marker-controlled watershed.',
        'Het draait op een laptop zonder inloggegevens. De tegels met kroonhoogte worden via openbaar HTTPS gelezen, en het notebook brengt de kronen en bomen in kaart en plot de verdelingen van boomhoogte en kroonoppervlak.',
      ],
      method: [
        'Laad het interessegebied en zoek de tegels van Meta canopy height die het dekken.',
        'Voeg de tegels samen tot een mozaïek over het gebied en herprojecteer ze naar een UTM-raster van 1 m.',
        'Maak de kroonhoogte vloeiender met een Gaussisch filter en zoek boomtoppen als lokale maxima boven 3 m.',
        'Laat vanuit elke boomtop een kroon groeien met een watershed op de omgekeerde kroonhoogte, beperkt tot pixels boven 3 m.',
        'Verwijder kronen kleiner dan 4 m², zet de kronen om naar polygonen en markeer elke boom op het zwaartepunt van zijn kroon.',
        'Breng de resultaten in kaart en plot histogrammen van boomhoogte en kroonoppervlak.',
      ],
      data: [
        {
          name: 'Global canopy height map, v2 (v1 optioneel)',
          provider: 'Meta; v1 met het World Resources Institute, op AWS Open Data',
        },
        { name: 'World Imagery basemap', provider: 'Esri' },
      ],
      map: {
        title: 'Boomkronen naar boomhoogte',
        caption:
          'Kronen die het notebook heeft afgebakend in zijn voorbeeldgebied, ongeveer 24 ha van het Vondelpark in Amsterdam, elk gekleurd naar boomhoogte uit Meta canopy height v2. De kronen zijn afgeleid uit gemodelleerde kroonhoogte en niet gecontroleerd met velddata.',
        legendTitle: 'Boomhoogte',
      },
    },
    'forest-fire-mapping-tutorial': {
      title: 'Bosbranden in kaart brengen met NASA FIRMS',
      description:
        'Een tutorial die brandmeldingen van NASA FIRMS omzet in brandkaarten van 1 km per provincie en district, gecombineerd met bosbedekking.',
      tags: ['Python', 'NASA FIRMS', 'Bosbrand'],
      about: [
        'Een stapsgewijze tutorial die brandmeldingen van NASA FIRMS-satellieten omzet in bosbrandkaarten voor elke selectie van provincies. Hij draait in Docker op je eigen computer, en de enige benodigde inloggegevens zijn een gratis FIRMS MAP_KEY.',
        'Het voorbeeld beslaat Kalimantan Tengah (Centraal-Kalimantan) van augustus tot oktober 2026: brandmeldingen geteld op een raster van ongeveer 1 km, vergeleken met bostypen en samengevat per district.',
      ],
      method: [
        'Lees de provincies van het interessegebied uit GADM.',
        'Download near-real-time meldingen van FIRMS uit VIIRS (S-NPP, NOAA-20, NOAA-21) en MODIS per provincie in vensters van 5 dagen, en knip ze bij tot elke provincie.',
        'Tel de meldingen per cel van 0,009° (ongeveer 1 km), met zee en water gemaskeerd met ESA WorldCover.',
        'Voeg optioneel landbedekking uit Forest Typology 2020, radarcomposieten van Sentinel-1 en de geschiedenis van oppervlaktewater toe.',
        'Breng in het notebook de meldingen, bostypen en aantallen branden in kaart, en vat de meldingen samen per district en per landbedekkingsklasse.',
      ],
      data: [
        { name: 'FIRMS active fire alerts', provider: 'NASA' },
        { name: 'GADM 4.1 administrative boundaries', provider: 'GADM' },
        { name: 'WorldCover 2021', provider: 'Europees Ruimteagentschap' },
        { name: 'Forest Typology 2020', provider: 'Source Cooperative' },
      ],
      map: {
        title: 'Brandmeldingen per cel van 1 km',
        caption:
          'Brandmeldingen van NASA FIRMS geteld per cel van ongeveer 1 km in Kalimantan Tengah, 1 augustus tot en met 31 oktober 2026. Een melding is een satellietdetectie van een warmteafwijking, geen bevestigde brand of verbrand gebied.',
        legendTitle: 'Meldingen per cel',
        legendMax: '100 of meer',
      },
    },
    'indonesia-biomass': {
      title: 'Landbedekking en biomassa van Indonesië',
      description:
        'Een applicatie om kaarten van landbedekking en bovengrondse biomassa van Indonesië te visualiseren en te analyseren.',
      tags: ['Next.js', 'Earth Engine', 'Biomassa'],
      about: [
        'Een webapplicatie om de officiële landbedekkingskaarten van Indonesië voor 2000, 2011, 2016, 2019 en 2021 te verkennen, samen met de bovengrondse biomassa die eruit volgt.',
        'Klik op een locatie om de klasse en biomassa te lezen, of upload een shapefile, KML of GeoJSON om het oppervlak per landbedekkingsklasse van je gebied door de tijd in een grafiek te zien.',
      ],
      method: [
        'Laad de KLHK-landbedekkingskaart van het gekozen jaar uit een Earth Engine-assetcollectie.',
        'Geef elke landbedekkingsklasse haar gemiddelde bovengrondse biomassa uit een opzoektabel.',
        'Lever beide kaarten als Earth Engine-tegels aan een MapLibre-webkaart.',
        'Tel voor een geüpload gebied in Earth Engine het oppervlak van elke klasse per jaar op en zet het in een grafiek.',
      ],
      data: [
        KLHK_SOURCE_NL,
        { name: 'Gemiddelde bovengrondse biomassa per landbedekkingsklasse', provider: 'Opzoektabel in de applicatie' },
      ],
      map: {
        title: 'Bovengrondse biomassa 2021',
        caption:
          'Bovengrondse biomassa in 2021, in kaart gebracht door elke KLHK-landbedekkingsklasse haar gemiddelde biomassa uit de opzoektabel van de app te geven. De kaart toont klassegemiddelden, geen biomassa die per pixel is geschat.',
        legendTitle: 'AGB (C ton/ha)',
      },
    },
    'landcover-analysis': {
      title: 'Analyse van wereldwijde landbedekking',
      description: 'Een applicatie om de wereldwijde landbedekkingskaart te visualiseren en te analyseren.',
      tags: ['Next.js', 'Earth Engine', 'Landbedekking'],
      about: [
        'Een webapplicatie om de wereldwijde landbedekkingskaart GLC_FCS30D op 30 m van 1985 tot 2022 te bekijken en veranderingen in landbedekking in je eigen gebied te meten.',
        'Upload een interessegebied en de app zet het oppervlak van elke landbedekkingsklasse door de tijd in een grafiek, direct berekend in Earth Engine.',
      ],
      method: [
        'Lees GLC_FCS30D uit de Earth Engine community catalogue: vijfjaarlijkse kaarten vóór 2000 en jaarlijkse kaarten vanaf 2000.',
        'Selecteer de band van het gekozen jaar, voeg de tegels samen tot een mozaïek en geef de klassen de kleuren van de dataset.',
        'Lever de kaart als Earth Engine-tegels aan MapLibre.',
        'Tel voor een geüpload gebied het oppervlak van elke klasse per jaar op en zet de verandering in een grafiek.',
      ],
      data: [
        {
          name: 'GLC_FCS30D global land cover, 1985 to 2022',
          provider: 'Liu, Zhang en Zhao (2023), in de Earth Engine community catalogue',
        },
      ],
      map: {
        title: 'Landbedekking 2022',
        caption:
          'Landbedekking volgens GLC_FCS30D in 2022. De kaart toont alle 35 klassen in de kleuren van de dataset; de legenda groepeert verwante klassen.',
        legendTitle: 'Landbedekking',
        legendLabels: [
          'Akkerland',
          'Bos',
          'Struikgewas',
          'Grasland',
          'Schaarse vegetatie',
          'Wetland',
          'Mangrove',
          'Verhard oppervlak',
          'Kaal gebied',
          'Water',
          'Permanent ijs en sneeuw',
        ],
      },
    },
    'world-population': {
      title: 'World Population Explorer',
      description: 'Een applicatie om de wereldwijde bevolkingskaart te visualiseren en te analyseren.',
      tags: ['Next.js', 'Earth Engine', 'Bevolking'],
      about: [
        'Een webapplicatie om het GHS-POP-bevolkingsraster van de Europese Commissie van 1975 tot 2030 in kaart te brengen, samen met de bevolkingstrend over die periode.',
        'Upload een interessegebied om de bevolking ervan door de tijd in een grafiek te zien.',
      ],
      method: [
        'Laad het GHS-POP R2023A-bevolkingsraster van het gekozen jaar uit Earth Engine.',
        'Bereken de trendlaag als de jaarlijkse verandering tussen 1975 en 2030, ten opzichte van 1975, in procenten.',
        'Lever de lagen als Earth Engine-tegels aan MapLibre.',
        'Tel voor een geüpload gebied de bevolking van elk tijdvak op en zet die in een grafiek.',
      ],
      data: [
        {
          name: 'GHS-POP R2023A population grid',
          provider: 'Europese Commissie, Gemeenschappelijk Centrum voor Onderzoek',
        },
      ],
      map: {
        title: 'Bevolking 2020',
        caption:
          'Bevolking volgens GHS-POP R2023A in 2020, in personen per cel van 100 m (één hectare). De tijdvakken van de dataset na 2020 zijn projecties.',
        legendTitle: 'Personen per hectare',
        legendMax: '100 of meer',
      },
    },
    'hansen-global-forest-change': {
      title: 'Hansen Global Forest Change',
      description:
        'Een webkaart van Hansen Global Forest Change-data, geleverd uit Cloud Optimized GeoTIFFs met een GDAL-tegelserver.',
      tags: ['TypeScript', 'GDAL', 'COG'],
      about: [
        'Een webkaart en tegelserver voor de Hansen Global Forest Change-data. De brontegels zijn omgezet naar Cloud Optimized GeoTIFFs, zodat elke kaarttegel direct met GDAL wordt gesneden uit alleen de bytes die nodig zijn.',
        'Upload een gebied om de bosbedekking ervan vanaf 2000 in een grafiek te zien en download de laag.',
      ],
      method: [
        'Zet de Hansen-tegels van boombedekking 2000 en jaar van verlies om naar Cloud Optimized GeoTIFFs in een openbare bucket, met een GeoJSON-index van de tegels.',
        'Zoek voor elke opgevraagde kaarttegel de brontegels die ermee overlappen en lees alleen dat venster via HTTP met GDAL.',
        'Maskeer de boombedekking met het verlies tot en met het gekozen jaar, kleur het resultaat met gdaldem en lever het als WebP-tegel.',
        'Tel voor een geüpload gebied per jaar de bospixels (boombedekking van ten minste 80 %) en zet het bosoppervlak in een grafiek.',
      ],
      data: [
        {
          name: 'Global Forest Change',
          provider: 'Hansen, Potapov, Moore, Hancher et al., University of Maryland',
        },
      ],
      map: {
        title: 'Jaar van bosverlies',
        caption:
          'Jaar van verlies van boombedekking in zuidelijk en centraal Borneo (110° tot 116° OL, 3,5° ZB tot 1° NB), gelezen uit de COG\'s van het project op ongeveer 55 m.',
        legendTitle: 'Jaar van verlies',
        legendMax: 'Meest recent',
      },
    },
    'deep-learning-lc-unet': {
      title: 'Landbedekkingsclassificatie met U-Net',
      description: 'Een deep learning-notebook dat landbedekking classificeert uit satellietbeelden.',
      tags: ['Python', 'Deep learning', 'U-Net'],
      about: [
        'Twee notebooks die een U-Net trainen, een convolutioneel neuraal netwerk voor beeldsegmentatie, om landbedekking te classificeren uit een Landsat-beeld uit 2023 van Kerinci, Jambi, op Sumatra.',
        'De labels komen uit de landbedekkingskaart van het Indonesische Ministerie van Milieu en Bosbouw (KLHK), zodat het model leert de klassen daarvan uit de beelden te reproduceren.',
      ],
      method: [
        'Hercodeer de 22 KLHK-landbedekkingscodes naar de waarden 1 tot en met 22.',
        'Maak een valse-kleurencomposiet van Landsat-banden 5, 6 en 7 (nabij-infrarood en twee kortegolf-infraroodbanden).',
        'Neem per klasse 20 willekeurige patches van 128 × 128 pixels uit het beeld en de labels.',
        'Splits de patches 80/20 en vergroot de trainingspatches met spiegelingen en rotaties.',
        'Train een U-Net met 4 niveaus met Adam en categorical cross-entropy, en stop vroegtijdig zodra het validatieverlies niet meer verbetert.',
        'Evalueer met een confusion matrix, voorspel daarna de hele scène en sla die op als GeoTIFF.',
      ],
      data: [
        { name: 'Landsat-composiet van Kerinci, 2023', provider: 'USGS en NASA Landsat, composiet door de auteur' },
        KLHK_SOURCE_NL,
      ],
      map: {
        title: 'Voorspelde landbedekking',
        caption:
          'Landbedekking voorspeld door het U-Net voor de Kerinci-scène. Het is modeloutput, getraind op KLHK-landbedekking; het notebook rapporteert de nauwkeurigheid alleen op achtergehouden patches.',
        legendTitle: 'Landbedekking (KLHK-klassen)',
      },
    },
    'forest-classification-gedi': {
      title: 'Bosclassificatie met GEDI',
      description:
        'Een notebook dat primair en secundair bos in kaart brengt uit GEDI-lidarsamples, Landsat en radar met Random Forest.',
      tags: ['Python', 'GEDI', 'Random Forest'],
      about: [
        'Een notebook dat primair bos, secundair bos en niet-bos in kaart brengt in Kerinci, Sumatra, door GEDI-lidarsamples te combineren met Landsat- en ALOS PALSAR-beelden.',
        'Random Forest-modellen voorspellen eerst voor elke pixel de kroonhoogte en boombedekking uit de GEDI-samples, waarna een classifier primair van secundair bos onderscheidt.',
      ],
      method: [
        'Laad GEDI-samplepunten met kroonhoogte en boombedekking, en de Landsat- en PALSAR-beelden van Kerinci.',
        'Bereken spectrale indices (NDMI, NBR, NBR2, NDWI, MNDWI) en radarratio\'s, en maskeer water, bebouwd gebied en gebieden zonder vegetatie.',
        'Train Random Forest-regressors op de vier sterkste voorspellers om kroonhoogte en boombedekking in kaart te brengen.',
        'Middel de voorspellingen over SLIC-beeldsegmenten.',
        'Behoud als bos de gebieden met een kroonhoogte boven 15 m en een boombedekking boven 70 %.',
        'Label primair en secundair bos uit KLHK-landbedekkingssamples, train een Random Forest-classifier op kroonhoogte en boombedekking, en zet het resultaat om naar polygonen.',
      ],
      data: [
        { name: 'GEDI-samples van kroonhoogte en boombedekking', provider: 'NASA GEDI, bemonsterd door de auteur' },
        { name: 'Landsat-composiet van Kerinci, 2023', provider: 'USGS en NASA Landsat, composiet door de auteur' },
        { name: 'ALOS PALSAR-radar van Kerinci, 2023', provider: 'JAXA, composiet door de auteur' },
        KLHK_SOURCE_NL,
      ],
      map: {
        title: 'Bosklassen',
        caption:
          'Bosklassen uit het notebook in Kerinci, gerasterd uit de vastgelegde output op ongeveer 30 m. Modeloutput zonder onafhankelijke nauwkeurigheidsbeoordeling.',
        legendTitle: 'Bosklasse',
        legendLabels: ['Niet-bos', 'Secundair bos', 'Primair bos'],
      },
    },
    'oil-palm-papua': {
      title: 'Oliepalm in kaart brengen in Papoea',
      description:
        'Landbedekking en oliepalm in kaart brengen in Zuid-Papoea uit Landsat-composieten met Random Forest- en U-Net-modellen.',
      tags: ['Python', 'Landsat', 'Deep learning'],
      about: [
        'Een Python-pipeline die landbedekking en oliepalmplantages in Zuid-Papoea in kaart brengt uit jaarlijkse Landsat-composieten, elke vijf jaar van 2000 tot 2025.',
        'Een random forest-model classificeert landbedekking, een U-Net detecteert oliepalm, en een notebook laat in grafieken zien waar natuurlijk bos is omgezet in oliepalm.',
      ],
      method: [
        'Stapel jaarlijkse GLAD Landsat-composieten met NASADEM-hoogtedata en spectrale indices.',
        'Train een XGBoost random forest op KLHK-landbedekking, hercodeerd naar 10 klassen, en voorspel de landbedekking elke vijf jaar van 2000 tot 2025.',
        'Train een U-Net op chips van 128 × 128 van de nabij- en kortegolf-infraroodbanden van 2020 om oliepalm te detecteren.',
        'Maak de kaarten vloeiender, zet ze om naar polygonen en sla ze op als Cloud Optimized GeoTIFFs.',
        'Laat in grafieken zien wanneer oliepalm voor het eerst verschijnt en welk natuurlijk bos het verving.',
      ],
      data: [
        { name: 'GLAD Landsat Analysis Ready Data', provider: 'University of Maryland GLAD' },
        KLHK_SOURCE_NL,
        { name: 'NASADEM-hoogtedata', provider: 'NASA' },
      ],
    },
    'remote-sensing-python': {
      title: 'Remote sensing met Python',
      description: 'Een verzameling scripts en notebooks voor remote sensing-analyse met Python.',
      tags: ['Python', 'Notebooks', 'Tutorials'],
      about: [
        'Een verzameling notebooks en jobs voor remote sensing met Python: wolkenvrije Landsat-composieten, classificatie van landbedekking en bos, overstromingskartering, kartering van oliepalm, GEDI-samples en satellietembeddings.',
        'De kaart toont het oliepalmnotebook, dat oliepalm in Centraal-Kalimantan in kaart brengt met Sentinel-1-radar en laat zien hoe die van 2020 tot 2024 veranderde.',
      ],
      method: [
        'Zoek Sentinel-1 RTC-scènes op Microsoft Planetary Computer voor mei tot en met augustus van 2020, 2022 en 2024.',
        'Herprojecteer ze naar een raster van 30 m en neem per jaar de mediaan per pixel.',
        'Bereken de radarvegetatie-index (RVI) uit de VV- en VH-banden.',
        'Segmenteer het composiet met SLIC en middel elk segment.',
        'Classificeer als oliepalm waar de RVI boven 0,675 ligt en VH onder 0,075, en vergelijk daarna 2020 met 2024.',
      ],
      data: [
        {
          name: 'Sentinel-1 RTC',
          provider: 'Copernicus Sentinel-1, verwerkt door Microsoft Planetary Computer',
        },
      ],
      map: {
        title: 'Verandering in oliepalm 2020 tot 2024',
        caption:
          'Verandering in oliepalm van 2020 tot 2024 in een deel van Centraal-Kalimantan, op basis van een regel met twee drempelwaarden op Sentinel-1-radar. Niet gevalideerd met veld- of hogeresolutiedata.',
        legendTitle: 'Verandering',
        legendLabels: ['Verlies van oliepalm', 'Toename van oliepalm'],
      },
    },
  },
};

export default nl;
