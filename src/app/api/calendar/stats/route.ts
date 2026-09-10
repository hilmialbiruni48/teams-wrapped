import { NextRequest, NextResponse } from 'next/server';
import { calculateWrappedStats } from '@/lib/statsEngine';
import { generateMockCalendarEvents } from '@/lib/mockData';
import { getCalendarEventsForYear, getUserProfile } from '@/lib/graph';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const source = searchParams.get('source');
  const requestedYear = parseInt(searchParams.get('year') || '2025', 10);
  const token = request.cookies.get('teams_token')?.value;

  // If demo mode or no token available, return mock statistics
  if (source === 'demo' || !token) {
    const mockEvents = generateMockCalendarEvents(requestedYear);
    const stats = calculateWrappedStats(
      mockEvents,
      'Sarah Jenkins (Demo)',
      'sarah.jenkins@acmecorp.com',
      requestedYear
    );

    return NextResponse.json({
      success: true,
      mode: 'demo',
      stats,
    });
  }

  try {
    // 1. Fetch Profile
    const profile = await getUserProfile(token);
    const userName = profile.displayName || 'Teams Champion';
    const userEmail = profile.mail || profile.userPrincipalName || 'user@company.com';

    // 2. Fetch Year's Calendar Events
    const events = await getCalendarEventsForYear(token, requestedYear);

    // If no meetings found (e.g. fresh account), fallback to mock or empty state notice
    if (events.length === 0) {
      const mockEvents = generateMockCalendarEvents(requestedYear);
      const stats = calculateWrappedStats(mockEvents, userName, userEmail, requestedYear);
      return NextResponse.json({
        success: true,
        mode: 'fallback_empty',
        message: 'No Teams meetings found for this year. Showing sample data.',
        stats,
      });
    }

    // 3. Compute Stats In-Memory (Zero Database Retention)
    const stats = calculateWrappedStats(events, userName, userEmail, requestedYear);

    return NextResponse.json({
      success: true,
      mode: 'live',
      stats,
    });
  } catch (err: unknown) {
    console.error('Error fetching calendar stats:', err);
    const message = err instanceof Error ? err.message : 'Failed to fetch Teams calendar data';
    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}
