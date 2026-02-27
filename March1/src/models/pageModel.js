// Model file:
// Keeps app data and helper functions in one place.
// Controllers import from here so page logic stays clean.

// Shared navigation used across pages.
const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/march', label: 'March' },
  { href: '/safety', label: 'Safety' }
];

// Home page summary content.
const marchHighlights = [
  { title: 'Start of Spring Energy', detail: 'March feels like the turning point when winter starts to loosen its grip.' },
  { title: 'Snow Melts, Grass Returns', detail: 'Longer days and warmer air make it easier to get outside again.' },
  { title: 'Fresh Month, Fresh Routine', detail: 'Use March to reset habits and enjoy the season shifting around you.' }
];

// Detailed holiday cards shown on the home page.
const holidayDetails = [
  {
    day: 'March 14',
    title: 'Pi Day',
    detail: 'A fun math holiday where people celebrate 3.14, solve puzzles, and eat pie.'
  },
  {
    day: 'March 15',
    title: 'Ides of March',
    detail: 'Historically tied to Julius Caesar. Keep your distance from suspiciously friendly coworkers.'
  },
  {
    day: 'March 17',
    title: 'St. Patrick\'s Day',
    detail: 'A day for parades, green outfits, and celebrating Irish culture with friends and family.'
  },
  {
    day: 'March 20',
    title: 'Spring Equinox',
    detail: 'The official start of spring in many calendars, with more daylight and signs of winter fading.'
  }
];

// Safety tips shown on the safety page.
const safetyTips = [
  'If you drink during celebrations, pace yourself, hydrate, and use a ride home plan.',
  'Set your clocks for daylight saving time ahead of Monday obligations to avoid being late.',
  'Use buddy check-ins for nights out and keep your phone charged.',
  'Keep March gatherings respectful and de-escalate conflict early instead of arguing.',
  'Make sure your friends are not trying to stab you on the Ides of March.'
];

// In-memory list for form submissions.
// This resets when the server restarts, which is fine for this class project.
const favoriteActivities = [];
const blockedWords = [
  'fuck',
  'shit',
  'bitch',
  'asshole',
  'bastard',
  'damn'
];

const blockedViolencePhrases = [
  'kill',
  'murder',
  'stab',
  'shoot',
  'beat up',
  'hurt people',
  'attack'
];

function containsBlockedLanguage(text) {
  // Normalize user input once so checks are case-insensitive.
  const normalized = (text || '').toLowerCase();
  const hasBlockedWord = blockedWords.some((word) => {
    const pattern = new RegExp(`\\b${word}\\b`, 'i');
    return pattern.test(normalized);
  });

  if (hasBlockedWord) {
    return true;
  }

  return blockedViolencePhrases.some((phrase) => normalized.includes(phrase));
}

function addFavoriteActivity(activityText) {
  // Add newest submission to top of list.
  favoriteActivities.unshift({
    text: activityText,
    submittedAt: new Date().toLocaleDateString()
  });

  // Keep only the 5 most recent submissions so the list stays readable.
  if (favoriteActivities.length > 5) {
    favoriteActivities.length = 5;
  }
}

function getRecentFavoriteActivities() {
  return favoriteActivities;
}

function getLatestFavoriteActivity() {
  return favoriteActivities[0] || null;
}

function secondSundayOfMarch(year) {
  // Compute daylight-saving start date for a given year.
  const firstMarch = new Date(year, 2, 1);
  const firstSundayOffset = (7 - firstMarch.getDay()) % 7;
  return 1 + firstSundayOffset + 7;
}

function getMarchCalendarData(year = new Date().getFullYear()) {
  // Build table rows for March holidays and observances.
  const dstDay = secondSundayOfMarch(year);
  const holidayRows = [
    {
      day: 1,
      name: 'St. David\'s Day',
      description: 'Welsh cultural holiday honoring Saint David.'
    },
    {
      day: 1,
      name: 'Zero Discrimination Day',
      description: 'Global observance promoting equality and inclusion.'
    },
    {
      day: 3,
      name: 'World Wildlife Day',
      description: 'Highlights wildlife conservation and biodiversity.'
    },
    {
      day: 4,
      name: 'Mardi Gras (Varies by Year)',
      description: 'Carnival celebration date that can fall in early March depending on the year.'
    },
    {
      day: 8,
      name: 'International Women\'s Day',
      description: 'A day to celebrate women\'s achievements and support equality.'
    },
    {
      day: 10,
      name: 'Mario Day',
      description: 'Popular fan celebration of the Mario game franchise ("MAR10").'
    },
    {
      day: 12,
      name: 'Girl Scout Day',
      description: 'Commemorates the founding of Girl Scouts in the United States.'
    },
    {
      day: 14,
      name: 'Pi Day',
      description: 'A fun day for math, pie, and celebrating 3.14.'
    },
    {
      day: 15,
      name: 'Ides of March',
      description: 'A historic Roman date linked to Julius Caesar and famous warnings.'
    },
    {
      day: 15,
      name: 'World Consumer Rights Day',
      description: 'Raises awareness about consumer rights and protections.'
    },
    {
      day: 17,
      name: 'St. Patrick\'s Day',
      description: 'A cultural holiday with parades, green outfits, and Irish traditions.'
    },
    {
      day: 17,
      name: 'Evacuation Day (Boston)',
      description: 'Regional Massachusetts holiday marking the British evacuation of Boston.'
    },
    {
      day: 20,
      name: 'International Day of Happiness',
      description: 'UN observance encouraging wellbeing and positive mental health.'
    },
    {
      day: 20,
      name: 'Spring Equinox',
      description: 'Marks the seasonal transition into spring in many calendars.'
    },
    {
      day: 21,
      name: 'World Poetry Day',
      description: 'Celebrates poetry, language, and cultural expression.'
    },
    {
      day: 21,
      name: 'International Day of Forests',
      description: 'Promotes global awareness of forests and sustainability.'
    },
    {
      day: 22,
      name: 'World Water Day',
      description: 'Focuses on freshwater issues and access to clean water.'
    },
    {
      day: 25,
      name: 'Greek Independence Day',
      description: 'National holiday commemorating the start of the Greek War of Independence.'
    },
    {
      day: 26,
      name: 'Purple Day',
      description: 'Global epilepsy awareness day.'
    },
    {
      day: 30,
      name: 'National Doctors\' Day (US)',
      description: 'Recognizes physicians and their service in healthcare.'
    },
    {
      day: 31,
      name: 'Easter (Varies by Year)',
      description: 'Christian holiday date that sometimes falls in late March, depending on the year.'
    },
    {
      day: dstDay,
      name: 'Daylight Saving Time Starts',
      description: 'Clocks move forward by one hour; useful reminder to adjust schedules.'
    }
  ].sort((a, b) => a.day - b.day);

  return {
    monthName: 'March',
    year,
    holidayRows
  };
}

function getLayoutData(activePath) {
  // Shared view data used by all pages (nav + active link + footer year).
  return {
    navLinks,
    activePath,
    year: new Date().getFullYear()
  };
}

module.exports = {
  addFavoriteActivity,
  containsBlockedLanguage,
  getLayoutData,
  getLatestFavoriteActivity,
  getMarchCalendarData,
  getRecentFavoriteActivities,
  holidayDetails,
  marchHighlights,
  safetyTips
};
