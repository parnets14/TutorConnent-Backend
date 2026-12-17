const router = require('express').Router();
const { bookContact, initiatePayment, verifyPayment, verifyPaymentDev, webhook, getMyPayments, adminGetPayments, adminGetAccessLog } = require('../controllers/paymentController');
const { protect, tutorOnly, adminOnly } = require('../middleware/auth');

// TUTOR
router.post('/book', protect, tutorOnly, bookContact);
router.post('/initiate', protect, tutorOnly, initiatePayment);
router.post('/verify', protect, tutorOnly, verifyPayment);
router.post('/verify-dev', protect, tutorOnly, verifyPaymentDev);
router.get('/my-history', protect, tutorOnly, getMyPayments);

// WEBHOOK — no auth (Razorpay calls this)
router.post('/webhook', webhook);

// ADMIN
router.get('/admin/transactions', protect, adminOnly, adminGetPayments);
router.get('/admin/access-log', protect, adminOnly, adminGetAccessLog);

module.exports = router;
