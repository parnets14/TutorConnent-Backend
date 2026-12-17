const router = require('express').Router();
const { getDashboard, getTutors, updateTutorStatus, getSettings, updateSettings, getHeroContent, updateHeroContent } = require('../controllers/adminController');
const { adminGetSite, updateSite } = require('../controllers/siteController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/dashboard',          protect, adminOnly, getDashboard);
router.get('/tutors',             protect, adminOnly, getTutors);
router.put('/tutors/:id/status',  protect, adminOnly, updateTutorStatus);
router.get('/settings',           protect, adminOnly, getSettings);
router.put('/settings',           protect, adminOnly, updateSettings);

// Hero CMS — GET is public, PUT is admin only
router.get('/hero',               getHeroContent);
router.put('/hero',               protect, adminOnly, updateHeroContent);

// Site content CMS (stats, testimonials, contact, about)
router.get('/site', protect, adminOnly, adminGetSite);
router.put('/site', protect, adminOnly, updateSite);

module.exports = router;
