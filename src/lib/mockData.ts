import { TeamsCalendarEvent } from '@/types';

export function generateMockCalendarEvents(year: number = 2026): TeamsCalendarEvent[] {
  const events: TeamsCalendarEvent[] = [];
  
  const subjects = [
    'Daily Engineering Standup',
    'Product Roadmap Sync',
    'Sprint Retro & Planning',
    'Weekly 1:1 with Engineering Lead',
    'Quarterly All-Hands & Strategy',
    'Cross-functional Alignment: Design & Dev',
    'Quick Sync: Architecture Review',
    'Client Demo & Feedback Session',
    'Incident Post-Mortem & Action Items',
    'Lunch & Learn: AI Workflows',
    'Budget & Headcount Planning',
    'Feature Go/No-Go Review',
    'Town Hall with Leadership',
  ];

  const collaborators = [
    { name: 'Sarah Jenkins', address: 'sarah.jenkins@acmecorp.com' },
    { name: 'Alex Rivera', address: 'alex.rivera@acmecorp.com' },
    { name: 'David Chen', address: 'david.chen@acmecorp.com' },
    { name: 'Maya Patel', address: 'maya.patel@acmecorp.com' },
    { name: 'Budi Santoso', address: 'budi.santoso@acmecorp.com' },
    { name: 'Elena Rostova', address: 'elena.rostova@acmecorp.com' },
    { name: 'Liam O\'Connor', address: 'liam.oconnor@acmecorp.com' },
  ];

  // Generate ~220 meetings spread across the year
  const meetingCount = 230;
  let eventIdCounter = 1;

  for (let i = 0; i < meetingCount; i++) {
    // Distribute randomly across the year, skewing slightly to Tue/Wed/Thu
    const month = Math.floor(Math.random() * 12);
    const dayOfMonth = Math.floor(Math.random() * 28) + 1;
    
    // Pick a day of week that is weekday mostly
    const date = new Date(year, month, dayOfMonth);
    const dayOfWeek = date.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      // Shift to Monday or Wednesday
      date.setDate(date.getDate() + (dayOfWeek === 0 ? 1 : 2));
    }

    // Pick hour (9 AM to 17 PM)
    const hour = Math.floor(Math.random() * 7) + 9;
    const minute = Math.random() > 0.5 ? 0 : 30;
    date.setHours(hour, minute, 0, 0);

    // Pick duration (15m, 30m, 45m, 60m, 90m, or 120m)
    let durationMinutes = 30;
    const r = Math.random();
    if (r < 0.25) durationMinutes = 15;
    else if (r < 0.65) durationMinutes = 30;
    else if (r < 0.85) durationMinutes = 60;
    else if (r < 0.95) durationMinutes = 45;
    else durationMinutes = 90;

    // A couple of marathon meetings
    if (i === 42) durationMinutes = 180; // Marathon all-hands 3 hours
    if (i === 115) durationMinutes = 150; // Hackathon sync 2.5 hours

    const endDate = new Date(date.getTime() + durationMinutes * 60 * 1000);
    const subject = subjects[Math.floor(Math.random() * subjects.length)];
    const isOrganizer = Math.random() > 0.6; // 40% organizer

    // Pick 2-4 attendees
    const numAttendees = Math.floor(Math.random() * 3) + 2;
    const shuffled = [...collaborators].sort(() => 0.5 - Math.random());
    const attendees = shuffled.slice(0, numAttendees).map((c) => ({
      emailAddress: c,
      type: 'required' as const,
    }));

    events.push({
      id: `mock-event-${eventIdCounter++}`,
      subject,
      start: {
        dateTime: date.toISOString(),
        timeZone: 'UTC',
      },
      end: {
        dateTime: endDate.toISOString(),
        timeZone: 'UTC',
      },
      isOnlineMeeting: true,
      onlineMeetingProvider: 'teamsForBusiness',
      onlineMeeting: {
        joinUrl: `https://teams.microsoft.com/l/meetup-join/mock-${i}`,
      },
      isOrganizer,
      organizer: isOrganizer
        ? { emailAddress: { name: 'Alex Developer', address: 'alex.dev@acmecorp.com' } }
        : { emailAddress: shuffled[0] },
      attendees,
      durationMinutes,
    });
  }

  return events.sort((a, b) => new Date(a.start.dateTime).getTime() - new Date(b.start.dateTime).getTime());
}
