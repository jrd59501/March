// Router file: maps URL paths to controller functions.
const express = require('express');
const {
  renderFavoriteSubmitted,
  renderHome,
  renderMarch,
  renderSafety,
  submitFavoriteMarchActivity
} = require('../controllers/pageController');

const router = express.Router();

// Page routes (GET): render full pages.
router.get('/', renderHome);
router.get('/march', renderMarch);
router.get('/safety', renderSafety);
router.get('/favorite-submitted', renderFavoriteSubmitted);

// Form route (POST): handles home form submission.
router.post('/favorite-march-activity', submitFavoriteMarchActivity);

module.exports = router;
