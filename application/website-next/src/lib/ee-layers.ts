import 'server-only';
import { ee, type VisParams } from '@/lib/earthengine';

/**
 * The Earth Engine map of each project that has one, as in the project's own
 * app. Each function runs after Earth Engine is initialised.
 */
type Layer = () => { image: any; vis: VisParams };

// indonesia-biomass, src/data/lc.json: KLHK class values and mean AGB per class.
const KLHK_VALUES = [
  2001, 2002, 2004, 2005, 2006, 2007, 2010, 2012, 2014, 3000, 5001, 20041, 20051, 20071, 20091,
  20092, 20093, 20094, 20121, 20122, 20141, 50011,
];
const KLHK_AGB_MEAN = [
  291.24, 204.1, 236.17, 248.8, 161.23, 128.49, 102.35, 4.61, 5.11, 8.64, 0, 118.02, 204.61, 41.15,
  29.95, 137.25, 12.27, 0, 0, 29.95, 0, 0,
];

// landcover-analysis, src/data/lc.json: GLC_FCS30D class values and colours.
const GLC_CLASSES: [number, string][] = [
  [10, 'ffff64'], [11, 'ffff64'], [12, 'ffff00'], [20, 'aaf0f0'], [51, '4c7300'], [52, '006400'],
  [61, 'a8c800'], [62, '00a000'], [71, '005000'], [72, '003c00'], [81, '286400'], [82, '285000'],
  [91, 'a0b432'], [92, '788200'], [120, '966400'], [121, '964b00'], [122, '966400'], [130, 'ffb432'],
  [140, 'ffdcd2'], [150, 'ffebaf'], [152, 'ffd278'], [153, 'ffebaf'], [181, '00a884'], [182, '73ffdf'],
  [183, '9ebb3b'], [184, '828282'], [185, 'f57ab6'], [186, '66cdab'], [187, '444f89'], [190, 'c31400'],
  [200, 'fff5d7'], [201, 'dcdcdc'], [202, 'fff5d7'], [210, '0046c8'], [220, 'ffffff'],
];

export const earthEngineLayers: Record<string, Layer> = {
  'indonesia-biomass': () => {
    const collection = process.env.LC_COLLECTION;
    if (!collection) throw new Error('LC_COLLECTION is not set');
    const landCover = ee.Image(`${collection}/LC_Raster_2021`).select(0);
    return {
      image: landCover.remap(KLHK_VALUES, KLHK_AGB_MEAN).rename('AGB'),
      vis: { min: 0, max: 300, palette: ['lightyellow', 'lightgreen', 'green', 'darkgreen'] },
    };
  },

  'landcover-analysis': () => {
    // Annual maps from 2000: band b1 is 2000, so 2022 is b23.
    const landCover = ee
      .ImageCollection('projects/sat-io/open-datasets/GLC-FCS30D/annual')
      .select('b23')
      .mosaic();
    const index = landCover.remap(
      GLC_CLASSES.map(([value]) => value),
      GLC_CLASSES.map((_, i) => i),
    );
    return {
      image: index,
      vis: { min: 0, max: GLC_CLASSES.length - 1, palette: GLC_CLASSES.map(([, color]) => color) },
    };
  },

  'world-population': () => ({
    image: ee.Image('JRC/GHSL/P2023A/GHS_POP/2020').selfMask(),
    vis: { min: 0, max: 100, palette: ['black', 'darkgreen', 'green', 'lightgreen', 'white'] },
  }),
};
