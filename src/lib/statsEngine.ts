import { TeamsCalendarEvent, WrappedStats, MeetingPersona, TopCollaborator, DayOfWeekStat } from '@/types';

const AVATAR_COLORS = [
  'from-purple-500 to-indigo-600',
  'from-blue-500 to-cyan-500',
  'from-pink-500 to-rose-600',
  'from-amber-400 to-orange-500',
  'from-emerald-400 to-teal-600',
  'from-violet-500 to-fuchsia-600',
];

export function calculateWrappedStats(
  events: TeamsCalendarEvent[],
  userName: string = 'Teams Champion',
  userEmail: string = 'user@company.com',
  year: number = new Date().getFullYear()
): WrappedStats {
  let totalMinutes = 0;
  let organizedCount = 0;
  let invitedCount = 0;
  let longestMeetingDuration = 0;
  let longestMeetingSubject = 'General Sync';
  let longestMeetingDate = '';
  let shortestMeetingDuration = Infinity;
  let fridayAfternoonCount = 0;

  const collaboratorMap = new Map<string, { name: string; email: string; count: number; minutes: number }>();
  const dayOfWeekMinutes: number[] = [0, 0, 0, 0, 0, 0, 0]; // 0 = Sunday, 1 = Monday, ...
  const dayOfWeekCount: number[] = [0, 0, 0, 0, 0, 0, 0];
  const monthMinutes = new Map<number, { count: number; minutes: number }>();
  const hourCounts = new Array(24).fill(0);

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayShorts = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  events.forEach((event) => {
    const startDate = new Date(event.start.dateTime);
    const endDate = new Date(event.end.dateTime);
    
    // Duration in minutes
    let diffMinutes = Math.round((endDate.getTime() - startDate.getTime()) / (1000 * 60));
    if (diffMinutes <= 0 || isNaN(diffMinutes)) diffMinutes = 30; // fallback default
    if (diffMinutes > 720) diffMinutes = 480; // cap unreasonable multi-day events at 8 hours

    totalMinutes += diffMinutes;

    // Organizer vs Invitee
    if (event.isOrganizer) {
      organizedCount++;
    } else {
      invitedCount++;
    }

    // Extremes
    if (diffMinutes > longestMeetingDuration) {
      longestMeetingDuration = diffMinutes;
      longestMeetingSubject = event.subject || 'All-Hands Sync';
      longestMeetingDate = startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
    if (diffMinutes < shortestMeetingDuration && diffMinutes > 0) {
      shortestMeetingDuration = diffMinutes;
    }

    // Day of week (0-6)
    const day = startDate.getDay();
    dayOfWeekMinutes[day] += diffMinutes;
    dayOfWeekCount[day] += 1;

    // Friday afternoon check (Friday = 5, after 13:00)
    if (day === 5 && startDate.getHours() >= 13) {
      fridayAfternoonCount++;
    }

    // Month
    const month = startDate.getMonth();
    const currentMonth = monthMinutes.get(month) || { count: 0, minutes: 0 };
    monthMinutes.set(month, {
      count: currentMonth.count + 1,
      minutes: currentMonth.minutes + diffMinutes,
    });

    // Peak hour
    const startHour = startDate.getHours();
    if (startHour >= 0 && startHour < 24) {
      hourCounts[startHour]++;
    }

    // Collaborators
    if (event.attendees && event.attendees.length > 0) {
      event.attendees.forEach((att) => {
        const email = att.emailAddress?.address?.toLowerCase();
        const name = att.emailAddress?.name || email;
        if (!email || email === userEmail.toLowerCase()) return; // skip self

        const existing = collaboratorMap.get(email) || { name, email, count: 0, minutes: 0 };
        existing.count += 1;
        existing.minutes += diffMinutes;
        collaboratorMap.set(email, existing);
      });
    }
  });

  const totalMeetings = events.length;
  const totalHours = Math.round((totalMinutes / 60) * 10) / 10;
  const totalDaysInMeetings = Math.round((totalMinutes / (60 * 24)) * 10) / 10;
  // standard full-time work year ~2000 hours
  const percentOfWorkYear = Math.min(100, Math.round((totalHours / 2000) * 100));

  // Top collaborators sorted by minutes together
  const topCollaborators: TopCollaborator[] = Array.from(collaboratorMap.values())
    .sort((a, b) => b.minutes - a.minutes)
    .slice(0, 5)
    .map((c, idx) => ({
      name: c.name,
      email: c.email,
      meetingCount: c.count,
      totalMinutes: c.minutes,
      avatarColor: AVATAR_COLORS[idx % AVATAR_COLORS.length],
    }));

  // Days of week stats (Monday to Friday first, then Sat, Sun)
  const orderedDays = [1, 2, 3, 4, 5, 6, 0];
  const daysOfWeek: DayOfWeekStat[] = orderedDays.map((d) => {
    const hours = Math.round((dayOfWeekMinutes[d] / 60) * 10) / 10;
    return {
      dayName: dayNames[d],
      dayShort: dayShorts[d],
      totalHours: hours,
      meetingCount: dayOfWeekCount[d],
      percentage: totalHours > 0 ? Math.round((hours / totalHours) * 100) : 0,
    };
  });

  // Busiest day
  let maxDayIdx = 1;
  let maxDayMinutes = 0;
  dayOfWeekMinutes.forEach((m, idx) => {
    if (m > maxDayMinutes) {
      maxDayMinutes = m;
      maxDayIdx = idx;
    }
  });
  const busiestDay = {
    dayName: dayNames[maxDayIdx],
    meetingCount: dayOfWeekCount[maxDayIdx],
    hours: Math.round((maxDayMinutes / 60) * 10) / 10,
  };

  // Busiest month
  let maxMonthIdx = 0;
  let maxMonthMin = 0;
  monthMinutes.forEach((val, mIdx) => {
    if (val.minutes > maxMonthMin) {
      maxMonthMin = val.minutes;
      maxMonthIdx = mIdx;
    }
  });
  const busiestMonth = {
    monthName: monthNames[maxMonthIdx] || 'October',
    meetingCount: monthMinutes.get(maxMonthIdx)?.count || 0,
    hours: Math.round(((monthMinutes.get(maxMonthIdx)?.minutes || 0) / 60) * 10) / 10,
  };

  // Peak Hour
  let peakHourIdx = 10;
  let maxHourCount = 0;
  hourCounts.forEach((count, h) => {
    if (count > maxHourCount) {
      maxHourCount = count;
      peakHourIdx = h;
    }
  });
  const formatHour = (h: number) => {
    const period = h >= 12 ? 'PM' : 'AM';
    const displayH = h % 12 === 0 ? 12 : h % 12;
    return `${displayH}:00 ${period}`;
  };
  const peakHour = `${formatHour(peakHourIdx)} - ${formatHour(peakHourIdx + 1)}`;

  // Organized percentage
  const organizedPercentage = totalMeetings > 0 ? Math.round((organizedCount / totalMeetings) * 100) : 0;

  // Average duration
  const averageMeetingDurationMinutes = totalMeetings > 0 ? Math.round(totalMinutes / totalMeetings) : 30;

  // Persona calculation
  const persona = determinePersona({
    totalHours,
    totalMeetings,
    organizedPercentage,
    averageDuration: averageMeetingDurationMinutes,
    fridayAfternoonCount,
  });

  // Fun facts
  const coffeeCupsNeeded = Math.max(1, Math.round(totalHours / 1.8));
  const cameraOnPotentialHours = Math.round(totalHours * 0.45);

  return {
    year,
    userName,
    userEmail,
    totalMeetings,
    totalMinutes,
    totalHours,
    totalDaysInMeetings,
    percentOfWorkYear,
    persona,
    topCollaborators,
    totalUniqueCollaborators: collaboratorMap.size,
    daysOfWeek,
    busiestDay,
    busiestMonth,
    peakHour,
    longestMeeting: {
      subject: longestMeetingSubject,
      durationMinutes: longestMeetingDuration || 90,
      durationFormatted: `${Math.floor((longestMeetingDuration || 90) / 60)}h ${(longestMeetingDuration || 90) % 60}m`,
      date: longestMeetingDate || 'Nov 14',
    },
    shortestMeetingMinutes: shortestMeetingDuration === Infinity ? 15 : shortestMeetingDuration,
    averageMeetingDurationMinutes,
    organizedCount,
    invitedCount,
    organizedPercentage,
    coffeeCupsNeeded,
    cameraOnPotentialHours,
    fridayAfternoonMeetings: fridayAfternoonCount,
  };
}

function determinePersona(params: {
  totalHours: number;
  totalMeetings: number;
  organizedPercentage: number;
  averageDuration: number;
  fridayAfternoonCount: number;
}): MeetingPersona {
  const { totalHours, organizedPercentage, averageDuration, fridayAfternoonCount } = params;

  if (totalHours >= 450) {
    return {
      title: 'The Meeting Zombie',
      tagline: 'Mute button is your permanent state of existence.',
      description: 'You practically live in Teams calls. Half of your meals were eaten off-camera with a headset on.',
      color: '#FF4D6D',
      badgeEmoji: '🧟‍♂️',
      bgGradient: 'from-rose-900/60 via-purple-950/70 to-slate-950',
    };
  }

  if (organizedPercentage >= 55) {
    return {
      title: 'The Chief Meeting Officer',
      tagline: 'If there is an agenda, you definitely drafted it.',
      description: 'You don’t just attend meetings; you command the digital stage. "Let’s take this offline" is your signature catchphrase.',
      color: '#8B5CF6',
      badgeEmoji: '👑',
      bgGradient: 'from-indigo-900/60 via-violet-950/70 to-slate-950',
    };
  }

  if (fridayAfternoonCount <= 2) {
    return {
      title: 'The Friday Escaper',
      tagline: 'Status: Busy. Reality: Already in weekend mode.',
      description: 'You have mastered the art of zero Friday meetings. Defending your calendar boundaries like a seasoned gladiator.',
      color: '#10B981',
      badgeEmoji: '🏖️',
      bgGradient: 'from-emerald-950/60 via-teal-950/70 to-slate-950',
    };
  }

  if (averageDuration <= 25) {
    return {
      title: 'The Quick Sync Samurai',
      tagline: '15 minutes or we do this over chat.',
      description: 'You believe meetings should be brisk and straight to the point. No fluff, no endless roundtables, just pure velocity.',
      color: '#06B6D4',
      badgeEmoji: '⚡',
      bgGradient: 'from-cyan-950/60 via-blue-950/70 to-slate-950',
    };
  }

  if (totalHours < 120) {
    return {
      title: 'The Deep Work Monk',
      tagline: 'Quiet, uninterrupted, and dangerously productive.',
      description: 'You managed to dodge meetings like Neo in The Matrix. Your calendar is pristine, sacred, and reserved for real deep focus.',
      color: '#F59E0B',
      badgeEmoji: '🧘',
      bgGradient: 'from-amber-950/60 via-yellow-950/70 to-slate-950',
    };
  }

  return {
    title: 'The Sync Alchemist',
    tagline: 'Balanced, adaptable, and turning calls into gold.',
    description: 'You glide through team syncs, 1-on-1s, and cross-functional alignments with effortless calm and digital finesse.',
    color: '#6366F1',
    badgeEmoji: '🔮',
    bgGradient: 'from-blue-950/60 via-indigo-950/70 to-slate-950',
  };
}
