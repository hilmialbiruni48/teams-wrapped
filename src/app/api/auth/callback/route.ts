import { NextRequest, NextResponse } from 'next/server';
import { exchangeCodeForToken } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const error = searchParams.get('error');
  const errorDescription = searchParams.get('error_description');

  if (error) {
    console.error('Azure auth callback error:', error, errorDescription);
    const redirectUrl = new URL(`/?error=${encodeURIComponent(errorDescription || error)}`, request.url);
    return NextResponse.redirect(redirectUrl);
  }

  if (!code) {
    const redirectUrl = new URL('/?error=missing_code', request.url);
    return NextResponse.redirect(redirectUrl);
  }

  // Retrieve saved state and code verifier
  const savedState = request.cookies.get('oauth_state')?.value;
  const codeVerifier = request.cookies.get('code_verifier')?.value;

  if (!savedState || savedState !== state || !codeVerifier) {
    console.error('State mismatch or missing code verifier');
    const redirectUrl = new URL('/?error=invalid_state', request.url);
    return NextResponse.redirect(redirectUrl);
  }

  try {
    const tokenData = await exchangeCodeForToken(code, codeVerifier);

    const year = request.cookies.get('oauth_year')?.value || '2026';
    const redirectUrl = new URL(`/wrapped?source=live&year=${year}`, request.url);
    const response = NextResponse.redirect(redirectUrl);

    // Secure token cookie (HttpOnly, Secure, Lax)
    response.cookies.set('teams_token', tokenData.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: tokenData.expires_in || 3600,
    });

    // Clean up one-time auth cookies
    response.cookies.delete('oauth_state');
    response.cookies.delete('code_verifier');
    response.cookies.delete('oauth_year');

    return response;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown auth error';
    console.error('Token exchange failed:', message);
    const redirectUrl = new URL(`/?error=${encodeURIComponent(message)}`, request.url);
    return NextResponse.redirect(redirectUrl);
  }
}
