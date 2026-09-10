import { TeamsCalendarEvent } from '@/types';

export interface UserProfile {
  id: string;
  displayName: string;
  mail?: string;
  userPrincipalName: string;
}

export async function getUserProfile(accessToken: string): Promise<UserProfile> {
  const response = await fetch('https://graph.microsoft.com/v1.0/me', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch user profile: ${response.statusText}`);
  }

  return response.json();
}

export async function getCalendarEventsForYear(
  accessToken: string,
  year: number
): Promise<TeamsCalendarEvent[]> {
  const startDateTime = `${year}-01-01T00:00:00Z`;
  const endDateTime = `${year}-12-31T23:59:59Z`;

  const allEvents: TeamsCalendarEvent[] = [];
  let nextUrl: string | null = `https://graph.microsoft.com/v1.0/me/calendarView?startDateTime=${encodeURIComponent(
    startDateTime
  )}&endDateTime=${encodeURIComponent(
    endDateTime
  )}&$select=id,subject,start,end,isOnlineMeeting,onlineMeetingProvider,onlineMeeting,isOrganizer,organizer,attendees&$top=100`;

  let pageCount = 0;
  const maxPages = 15; // safety cap for serverless execution limit (~1500 meetings)

  while (nextUrl && pageCount < maxPages) {
    const res: Response = await fetch(nextUrl, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Prefer: 'outlook.timezone="UTC"',
      },
    });

    if (!res.ok) {
      const err = await res.text();
      console.error('Graph API error:', err);
      break;
    }

    const payload: { value?: TeamsCalendarEvent[]; '@odata.nextLink'?: string } = await res.json();
    if (payload.value && Array.isArray(payload.value)) {
      // Filter only online meetings or meetings with teams link
      const filtered = payload.value.filter((ev: TeamsCalendarEvent) => {
        return (
          ev.isOnlineMeeting ||
          (ev.onlineMeetingProvider && ev.onlineMeetingProvider.toLowerCase().includes('teams')) ||
          (ev.onlineMeeting?.joinUrl && ev.onlineMeeting.joinUrl.includes('teams.microsoft.com'))
        );
      });
      allEvents.push(...filtered);
    }

    nextUrl = payload['@odata.nextLink'] || null;
    pageCount++;
  }

  return allEvents;
}
