import crypto from 'crypto';

export interface MicrosoftTokenResponse {
  token_type: string;
  scope: string;
  expires_in: number;
  ext_expires_in?: number;
  access_token: string;
  refresh_token?: string;
  id_token?: string;
  error?: string;
  error_description?: string;
}

export function getAuthConfig() {
  const clientId = process.env.AZURE_CLIENT_ID || '';
  const clientSecret = process.env.AZURE_CLIENT_SECRET || '';
  const tenantId = process.env.AZURE_TENANT_ID || 'common';

  // Sanitize base URL: prevent trailing slashes that cause Vercel 308 double-slash //api/auth/callback
  let rawUrl = process.env.NEXT_PUBLIC_APP_URL || '';
  if (!rawUrl && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    rawUrl = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  } else if (!rawUrl && process.env.VERCEL_URL) {
    rawUrl = `https://${process.env.VERCEL_URL}`;
  } else if (!rawUrl) {
    rawUrl = 'http://localhost:3000';
  }

  // Ensure protocol and remove any trailing slash
  let appUrl = rawUrl.trim().replace(/\/+$/, '');
  if (!appUrl.startsWith('http://') && !appUrl.startsWith('https://')) {
    appUrl = `https://${appUrl}`;
  }

  const redirectUri = `${appUrl}/api/auth/callback`;

  return {
    clientId,
    clientSecret,
    tenantId,
    redirectUri,
    isConfigured: Boolean(clientId),
  };
}

export function generateRandomString(bytes: number = 32): string {
  // Returns base64url string (43 chars for 32 bytes) compliant with RFC 7636 PKCE
  return crypto.randomBytes(bytes).toString('base64url');
}

export function generateCodeChallenge(verifier: string): string {
  return crypto
    .createHash('sha256')
    .update(verifier)
    .digest('base64url');
}

export function buildAuthorizationUrl(state: string, codeChallenge: string): string {
  const config = getAuthConfig();
  const tenant = config.tenantId || 'common';
  const baseUrl = `https://login.microsoftonline.com/${tenant}/oauth2/v2.0/authorize`;

  const params = new URLSearchParams({
    client_id: config.clientId,
    response_type: 'code',
    redirect_uri: config.redirectUri,
    response_mode: 'query',
    scope: 'openid profile offline_access User.Read Calendars.Read',
    state,
    code_challenge: codeChallenge,
    code_challenge_method: 'S256',
    prompt: 'select_account',
  });

  return `${baseUrl}?${params.toString()}`;
}

export async function exchangeCodeForToken(
  code: string,
  codeVerifier: string
): Promise<MicrosoftTokenResponse> {
  const config = getAuthConfig();
  const tenant = config.tenantId || 'common';
  const tokenEndpoint = `https://login.microsoftonline.com/${tenant}/oauth2/v2.0/token`;

  const bodyParams = new URLSearchParams({
    client_id: config.clientId,
    grant_type: 'authorization_code',
    code,
    redirect_uri: config.redirectUri,
    code_verifier: codeVerifier,
    scope: 'openid profile offline_access User.Read Calendars.Read',
  });

  // If clientSecret is configured on server, include it
  if (config.clientSecret) {
    bodyParams.append('client_secret', config.clientSecret);
  }

  const response = await fetch(tokenEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: bodyParams.toString(),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error_description || data.error || 'Failed to exchange token with Microsoft');
  }

  return data as MicrosoftTokenResponse;
}
