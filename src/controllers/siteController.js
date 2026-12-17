const SiteContent = require('../models/SiteContent');
const Admin = require('../models/Admin');
const Tutor = require('../models/Tutor');
const Enquiry = require('../models/Enquiry');
const ContactAccess = require('../models/ContactAccess');

const HERO_DEFAULTS = {
  heading: 'Find the Perfect Home Tutor for Your Child',
  subtext: "Connect with experienced and verified tutors in your area. Post your requirement and get the best tutors for your child's success.",
  imageUrl: '',
};

// Always returns a document, creating it with defaults on first use.
const getOrCreate = async () => (await SiteContent.findOne()) || (await SiteContent.create({}));

const buildPayload = async () => {
  const [site, admin, approvedRequirements, activeTutors, unlockedContacts] = await Promise.all([
    getOrCreate(),
    Admin.findOne().select('heroHeading heroSubtext heroImageUrl'),
    Enquiry.countDocuments({ status: 'approved' }),
    Tutor.countDocuments({ isActive: true }),
    ContactAccess.countDocuments(),
  ]);
  return {
    site: site.toObject(),
    hero: {
      heading:  admin?.heroHeading  || HERO_DEFAULTS.heading,
      subtext:  admin?.heroSubtext  || HERO_DEFAULTS.subtext,
      imageUrl: admin?.heroImageUrl || HERO_DEFAULTS.imageUrl,
    },
    live: { approvedRequirements, activeTutors, unlockedContacts },
  };
};

// @desc    Public site content for the website and the app
// @route   GET /api/site
// @access  Public
const getSite = async (req, res) => {
  res.status(200).json({ success: true, ...(await buildPayload()) });
};

// @route   GET /api/admin/site
// @access  Private (admin)
const adminGetSite = getSite;

const str = (v, max) => String(v ?? '').trim().slice(0, max);

// @desc    Update site content
// @route   PUT /api/admin/site
// @access  Private (admin)
const updateSite = async (req, res) => {
  const { stats, testimonials, contact, social, about } = req.body;
  const site = await getOrCreate();

  if (Array.isArray(stats)) {
    site.stats = stats
      .filter(s => s && (s.value || s.label))
      .slice(0, 8)
      .map(s => ({ value: str(s.value, 20), label: str(s.label, 40) }));
  }
  if (Array.isArray(testimonials)) {
    site.testimonials = testimonials
      .filter(t => t && t.quote)
      .slice(0, 12)
      .map(t => ({
        quote: str(t.quote, 500),
        child: str(t.child, 40),
        rating: Math.min(5, Math.max(1, parseInt(t.rating) || 5)),
      }));
  }
  if (contact && typeof contact === 'object') {
    if (contact.address !== undefined) site.contact.address = str(contact.address, 120);
    if (contact.phone   !== undefined) site.contact.phone   = str(contact.phone, 30);
    if (contact.email   !== undefined) site.contact.email   = str(contact.email, 100);
  }
  if (social && typeof social === 'object') {
    ['facebook', 'instagram', 'linkedin', 'youtube'].forEach(k => {
      if (social[k] !== undefined) {
        const url = str(social[k], 200);
        // only allow http(s) links or empty
        site.social[k] = url === '' || /^https?:\/\//i.test(url) ? url : site.social[k];
      }
    });
  }
  if (about && typeof about === 'object') {
    if (about.title !== undefined) site.about.title = str(about.title, 120);
    if (about.text  !== undefined) site.about.text  = str(about.text, 800);
  }

  await site.save();
  res.status(200).json({ success: true, message: 'Site content updated', ...(await buildPayload()) });
};

module.exports = { getSite, adminGetSite, updateSite };
