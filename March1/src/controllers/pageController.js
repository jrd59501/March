// Controller file:
// - reads data from the model
// - decides which page to render
// - handles form submission rules
const {
  addFavoriteActivity,
  containsBlockedLanguage,
  getLayoutData,
  getLatestFavoriteActivity,
  getMarchCalendarData,
  getRecentFavoriteActivities,
  holidayDetails,
  marchHighlights,
  safetyTips
} = require('../models/pageModel');

// Renders the home page with optional form feedback.
function renderHome(req, res) {
  // Build the data object the home template needs.
  res.render('pages/home', {
    ...getLayoutData('/'),
    title: 'Welcome',
    heading: 'Why March Is A Great Month',
    subtitle: 'March is when winter starts to fade, with melting snow, longer days, and grass showing up again.',
    highlights: marchHighlights,
    holidayDetails,
    favorites: getRecentFavoriteActivities(),
    formError: '',
    formValue: ''
  });
}

// Handles form submissions from the home page.
function submitFavoriteMarchActivity(req, res) {
  // Pull submitted text from the form body and trim spaces.
  const formValue = (req.body.favoriteMarchThing || '').trim();

  if (!formValue) {
    // If empty, re-render home with a clear error.
    return res.status(400).render('pages/home', {
      ...getLayoutData('/'),
      title: 'Welcome',
      heading: 'Why March Is A Great Month',
      subtitle: 'March is when winter starts to fade, with melting snow, longer days, and grass showing up again.',
      highlights: marchHighlights,
      holidayDetails,
      favorites: getRecentFavoriteActivities(),
      formError: 'Please share at least one favorite thing to do in March.',
      formValue
    });
  }

  if (containsBlockedLanguage(formValue)) {
    // If blocked words/phrases are found, reject and show an error.
    return res.status(400).render('pages/home', {
      ...getLayoutData('/'),
      title: 'Welcome',
      heading: 'Why March Is A Great Month',
      subtitle: 'March is when winter starts to fade, with melting snow, longer days, and grass showing up again.',
      highlights: marchHighlights,
      holidayDetails,
      favorites: getRecentFavoriteActivities(),
      formError: 'Please keep your submission clean and friendly.',
      formValue
    });
  }

  addFavoriteActivity(formValue);

  // Redirect-after-post prevents duplicate submits when user refreshes.
  return res.redirect('/favorite-submitted');
}

// Dedicated page shown after successful form submission.
function renderFavoriteSubmitted(req, res) {
  res.render('pages/favorite-submitted', {
    ...getLayoutData('/'),
    title: 'Submission Saved',
    heading: 'Thanks for sharing your March favorite',
    latestFavorite: getLatestFavoriteActivity()
  });
}

function renderMarch(req, res) {
  // Get holiday table data for March page.
  const calendar = getMarchCalendarData();

  res.render('pages/march', {
    ...getLayoutData('/march'),
    title: 'March Calendar',
    heading: `${calendar.monthName} ${calendar.year} Holiday Calendar`,
    introText: 'March is a great time to get outside, celebrate with friends, and enjoy the start of spring events.',
    calendar
  });
}

function renderSafety(req, res) {
  // Render safety page with its list of tips.
  res.render('pages/safety', {
    ...getLayoutData('/safety'),
    title: 'Safety',
    heading: 'March Safety Reminders',
    tips: safetyTips
  });
}

module.exports = {
  renderFavoriteSubmitted,
  renderHome,
  renderMarch,
  renderSafety,
  submitFavoriteMarchActivity
};
