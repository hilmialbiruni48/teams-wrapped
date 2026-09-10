import { NextRequest, NextResponse } from 'next/server';
import { buildAuthorizationUrl, generateCodeChallenge, generateRandomString, getAuthConfig } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const config = getAuthConfig();

  if (!config.clientId) {
    // If not configured, redirect to home with setup error flag
    const url = new URL('/?error=missing_azure_config', request.url);
    return NextResponse.redirect(url);
  }

  const state = generateRandomString(16);
  const codeVerifier = generateRandomString(32);
  const codeChallenge = generateCodeChallenge(codeVerifier);

  const authUrl = buildAuthorizationUrl(state, codeChallenge);

  const response = NextResponse.redirect(authUrl);

  // Store state and codeVerifier in HttpOnly cookies for verification in callback
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 60 * 10, // 10 minutes
  };

  const { searchParams } = new URL(request.url);
  const year = searchParams.get('year') || '2025';

  response.cookies.set('oauth_state', state, cookieOptions);
  response.cookies.set('code_verifier', codeVerifier, cookieOptions);
  response.cookies.set('oauth_year', year, cookieOptions);

  return response;
}
