export interface CalendarAttendee {
  emailAddress: {
    name: string;
    address: string;
  };
  type: 'required' | 'optional' | 'resource';
}

export interface TeamsCalendarEvent {
  id: string;
  subject: string;
  start: {
    dateTime: string;
    timeZone: string;
  };
  end: {
    dateTime: string;
    timeZone: string;
  };
  isOnlineMeeting: boolean;
  onlineMeetingProvider?: string;
  onlineMeeting?: {
    joinUrl: string;
  };
  isOrganizer: boolean;
  organizer?: {
    emailAddress: {
      name: string;
      address: string;
    };
  };
  attendees?: CalendarAttendee[];
  durationMinutes?: number;
}

export interface MeetingPersona {
  title: string;
  tagline: string;
  description: string;
  color: string;
  badgeEmoji: string;
  bgGradient: string;
}

export interface TopCollaborator {
  name: string;
  email: string;
  meetingCount: number;
  totalMinutes: number;
  avatarColor: string;
}

export interface DayOfWeekStat {
  dayName: string;
  dayShort: string;
  totalHours: number;
  meetingCount: number;
  percentage: number;
}

export interface WrappedStats {
  year: number;
  userName: string;
  userEmail: string;
  userAvatar?: string;
  
  // High-level aggregates
  totalMeetings: number;
  totalMinutes: number;
  totalHours: number;
  totalDaysInMeetings: number; // e.g. 24.5 days of non-stop meetings
  percentOfWorkYear: number; // assuming 2000 work hours/year
  
  // Persona
  persona: MeetingPersona;
  
  // Collaboration
  topCollaborators: TopCollaborator[];
  totalUniqueCollaborators: number;
  
  // Timing & Patterns
  daysOfWeek: DayOfWeekStat[];
  busiestDay: {
    dayName: string;
    meetingCount: number;
    hours: number;
  };
  busiestMonth: {
    monthName: string;
    meetingCount: number;
    hours: number;
  };
  peakHour: string; // e.g., "10:00 AM - 11:00 AM"
  
  // Marathon & Extremes
  longestMeeting: {
    subject: string;
    durationMinutes: number;
    durationFormatted: string;
    date: string;
  };
  shortestMeetingMinutes: number;
  averageMeetingDurationMinutes: number;
  
  // Role ratio
  organizedCount: number;
  invitedCount: number;
  organizedPercentage: number;
  
  // Quirky Fun Facts
  coffeeCupsNeeded: number;
  cameraOnPotentialHours: number;
  fridayAfternoonMeetings: number;
}

export interface AzureConfig {
  clientId: string;
  tenantId: string;
  clientSecret?: string;
  redirectUri: string;
}
