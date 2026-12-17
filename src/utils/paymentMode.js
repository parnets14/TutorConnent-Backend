// How tutors get access to a parent's contact details.
//
//  'booking' - Test payment: tapping Pay marks the payment successful at once and unlocks the
//              contact. No money is charged. Used while the gateway is not integrated.
//  'gateway' - Razorpay checkout. Only used when the admin has selected it AND real
//              Razorpay keys are configured, otherwise we fall back to 'booking'.
const gatewayConfigured = () => /^rzp_(test|live)_/.test(process.env.RAZORPAY_KEY_ID || '')
  && !!process.env.RAZORPAY_KEY_SECRET
  && !/^your/i.test(process.env.RAZORPAY_KEY_SECRET);

const effectivePaymentMode = (admin) =>
  admin?.paymentMode === 'gateway' && gatewayConfigured() ? 'gateway' : 'booking';

module.exports = { gatewayConfigured, effectivePaymentMode };
