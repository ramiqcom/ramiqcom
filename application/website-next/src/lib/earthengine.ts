import 'server-only';
import ee from '@google/earthengine';
import { GoogleAuth } from 'google-auth-library';

/**
 * Earth Engine for the server, with promise versions of the callback API of
 * @google/earthengine: authenticate, initialize, getMap, evaluate,
 * getThumbUrl and getDownloadUrl. Every call has a timeout, so a stalled
 * request fails with the name of its step instead of hanging.
 *
 * Credentials, in order:
 * 1. EE_SERVICE_ACCOUNT_KEY: the JSON key of a service account, as a string.
 * 2. Application Default Credentials: the Cloud Run service identity, or
 *    `gcloud auth application-default login` on your machine.
 *
 * The account must be registered for Earth Engine, and EE_PROJECT must name a
 * Cloud project with the Earth Engine API enabled.
 */

const SCOPES = [
  'https://www.googleapis.com/auth/earthengine',
  'https://www.googleapis.com/auth/cloud-platform',
];

/** Default limit for one Earth Engine call. */
const TIMEOUT_MS = 20_000;

type TokenResult = {
  access_token?: string;
  token_type?: string;
  expires_in?: number;
  error?: string;
};

export type VisParams = {
  bands?: string | string[];
  min?: number | number[];
  max?: number | number[];
  palette?: string | string[];
  gamma?: number;
};

export type MapId = {
  mapid: string;
  token: string;
  urlFormat: string;
  image: unknown;
};

/** Rejects if `promise` takes longer than `ms`, naming the step. */
export function withTimeout<T>(promise: Promise<T>, step: string, ms = TIMEOUT_MS): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`Earth Engine ${step} timed out after ${ms / 1000} s`)), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

/**
 * Wraps an Earth Engine call that reports through `callback(result, error)`,
 * the convention of getMapId, evaluate, getThumbURL and getDownloadURL.
 */
function fromCallback<T>(
  step: string,
  call: (callback: (result: T | undefined, error?: string) => void) => void,
  ms = TIMEOUT_MS,
): Promise<T> {
  const promise = new Promise<T>((resolve, reject) => {
    call((result, error) => {
      if (error) reject(new Error(`Earth Engine ${step}: ${error}`));
      else if (result === undefined) reject(new Error(`Earth Engine ${step} returned nothing`));
      else resolve(result);
    });
  });
  return withTimeout(promise, step, ms);
}

/**
 * Authenticates with Google credentials: a service account key from
 * EE_SERVICE_ACCOUNT_KEY, or Application Default Credentials. The client
 * refreshes the token when it expires.
 */
export function authenticate(ms = TIMEOUT_MS): Promise<void> {
  const key = process.env.EE_SERVICE_ACCOUNT_KEY;
  const auth = new GoogleAuth({ scopes: SCOPES, credentials: key ? JSON.parse(key) : undefined });

  ee.data.setAuthTokenRefresher((_args: unknown, callback: (result: TokenResult) => void) => {
    auth
      .getAccessToken()
      .then((token) => {
        if (!token) throw new Error('No access token returned');
        // Google access tokens last one hour.
        callback({ access_token: token, token_type: 'Bearer', expires_in: 3600 });
      })
      .catch((error: Error) => callback({ error: error.message }));
  });

  // ee.data.refreshAuthToken does nothing, and calls neither callback, until an
  // OAuth client ID is set. So fetch the first token here and pass it with
  // setAuthToken. Its client ID is only a label on the server, but it must be
  // non-empty: it is what lets the library call the refresher above before
  // the token expires.
  const promise = auth.getAccessToken().then(
    (token) =>
      new Promise<void>((resolve, reject) => {
        if (!token) return reject(new Error('Earth Engine authentication: no access token returned'));
        ee.data.setAuthToken('ramiqcom-server', 'Bearer', token, 3600, [], () => resolve(), false);
      }),
  );
  return withTimeout(promise, 'authentication', ms);
}

/** Initialises the client for a Cloud project. Call after authenticate(). */
export function initialize(project: string, ms = TIMEOUT_MS): Promise<void> {
  const promise = new Promise<void>((resolve, reject) => {
    ee.initialize(
      null,
      null,
      () => resolve(),
      (error: string) => reject(new Error(`Earth Engine initialisation: ${error}`)),
      null,
      project,
    );
  });
  return withTimeout(promise, 'initialisation', ms);
}

/** Map ID and XYZ tile URL of an ee.Image, styled with `vis`. */
export function getMap(image: any, vis: VisParams = {}, ms = TIMEOUT_MS): Promise<MapId> {
  return fromCallback<MapId>('map request', (callback) => image.getMapId(vis, callback), ms);
}

/** The value of any ee object (Number, Dictionary, FeatureCollection, ...) on the client. */
export function evaluate<T = unknown>(object: any, ms = TIMEOUT_MS): Promise<T> {
  return fromCallback<T>('evaluate', (callback) => object.evaluate(callback), ms);
}

/** URL of a PNG or JPEG thumbnail of an ee.Image. */
export function getThumbUrl(image: any, params: Record<string, unknown>, ms = TIMEOUT_MS): Promise<string> {
  return fromCallback<string>('thumbnail request', (callback) => image.getThumbURL(params, callback), ms);
}

/** Download URL of an ee.Image as a GeoTIFF. (ee.FeatureCollection's getDownloadURL takes other arguments.) */
export function getDownloadUrl(image: any, params: Record<string, unknown>, ms = TIMEOUT_MS): Promise<string> {
  return fromCallback<string>('download request', (callback) => image.getDownloadURL(params, callback), ms);
}

let ready: Promise<void> | undefined;

/** Authenticates and initialises once per server; later calls reuse it. */
export function initEarthEngine(): Promise<void> {
  if (!ready) {
    const project = process.env.EE_PROJECT;
    if (!project) return Promise.reject(new Error('EE_PROJECT is not set'));
    ready = authenticate()
      .then(() => initialize(project))
      .catch((error) => {
        // Let the next request try again.
        ready = undefined;
        throw error;
      });
  }
  return ready;
}

/** XYZ tile URL of an ee.Image for MapLibre. */
export async function getTileUrl(image: any, vis: VisParams): Promise<string> {
  await initEarthEngine();
  return (await getMap(image, vis)).urlFormat;
}

export { ee };
