const mongoose = require('mongoose');

// Single document holding all marketing content shown on the website and in the app.
// Edited by the admin from the "Site Content" page.
const siteContentSchema = new mongoose.Schema(
  {
    stats: {
      type: [{ value: String, label: String, _id: false }],
      default: () => [
        { value: '5,000+',  label: 'Families Served' },
        { value: '2,000+',  label: 'Active Tutors' },
        { value: '10,000+', label: 'Successful Matches' },
        { value: '50+',     label: 'Cities Covered' },
      ],
    },
    testimonials: {
      type: [{ quote: String, child: String, rating: { type: Number, min: 1, max: 5, default: 5 }, _id: false }],
      default: () => [
        { quote: 'My child has improved significantly in Maths after we found the perfect tutor through TutorConnect. The process was smooth and the tutor contacted us within a day!', child: 'Arjun', rating: 5 },
        { quote: 'We needed a female tutor for Science and found the right match quickly. The requirement form was easy to fill and the tutor called us the same evening. Highly recommended!', child: 'Vihan', rating: 5 },
        { quote: 'My daughter has become more confident in her studies. The tutor we connected with through TutorConnect is patient, experienced and very professional.', child: 'Anushika', rating: 5 },
      ],
    },
    contact: {
      address: { type: String, default: 'Bangalore, Karnataka' },
      phone:   { type: String, default: '+91 98765 43210' },
      email:   { type: String, default: 'support@tutorconnect.in' },
    },
    social: {
      facebook:  { type: String, default: '' },
      instagram: { type: String, default: '' },
      linkedin:  { type: String, default: '' },
      youtube:   { type: String, default: '' },
    },
    about: {
      title: { type: String, default: 'Our Mission is to Make Quality Education Accessible' },
      text:  { type: String, default: 'We connect parents with qualified and experienced home tutors. Our platform ensures a safe, transparent and easy way to find the right tutor for every student, helping them achieve their academic goals.' },
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model('SiteContent', siteContentSchema);
