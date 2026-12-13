import 'server-only';
import ee from '@google/earthengine';
import { GoogleAuth } from 'google-auth-library';

/**
 * Earth Engine for the server: authenticates with Google credentials and turns
 * an ee.Image into an XYZ tile URL that MapLibre can draw.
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

type TokenResult = {
  access_token?: string;
  token_type?: string;
  expires_in?: number;
  error?: string;
};

let ready: Promise<void> | undefined;

function createAuth() {
  const key = process.env.EE_SERVICE_ACCOUNT_KEY;
  return new GoogleAuth({
    scopes: SCOPES,
    credentials: key ? JSON.parse(key) : undefined,
  });
}

function initialize(): Promise<void> {
  const project = process.env.EE_PROJECT;
  if (!project) {
    return Promise.reject(new Error('EE_PROJECT is not set'));
  }

  const auth = createAuth();

  ee.data.setAuthTokenRefresher(
    (_args: unknown, callback: (result: TokenResult) => void) => {
      auth
        .getAccessToken()
        .then((token) => {
          if (!token) throw new Error('No access token returned');
          // Google access tokens last one hour.
          callback({ access_token: token, token_type: 'Bearer', expires_in: 3600 });
        })
        .catch((error: Error) => callback({ error: error.message }));
    },
  );

  return new Promise<void>((resolve, reject) => {
    ee.data.refreshAuthToken(
      () => ee.initialize(null, null, () => resolve(), (error: string) => reject(new Error(error)), null, project),
      (error: string) => reject(new Error(error)),
    );
  });
}

export function initEarthEngine(): Promise<void> {
  if (!ready) {
    ready = initialize().catch((error) => {
      // Let the next request try again.
      ready = undefined;
      throw error;
    });
  }
  return ready;
}

export type VisParams = {
  bands?: string | string[];
  min?: number | number[];
  max?: number | number[];
  palette?: string | string[];
  gamma?: number;
};

export async function getTileUrl(image: any, vis: VisParams): Promise<string> {
  await initEarthEngine();
  return new Promise((resolve, reject) => {
    image.getMapId(vis, (map: { urlFormat?: string } | undefined, error?: string) => {
      if (error || !map?.urlFormat) {
        reject(new Error(error || 'Earth Engine returned no tile URL'));
      } else {
        resolve(map.urlFormat);
      }
    });
  });
}

export { ee };
