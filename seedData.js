/**
 * Seeds demo data for the website, admin panel and app.
 * Run: node seedData.js
 *
 * Safe to re-run: it only removes records it created itself (tutors with a
 * @seed.tutorconnect.in email and enquiries with a @seed.example.com email).
 * Your real data and the admin account are left alone.
 *
 * Demo tutor logins (password for all: Tutor@123)
 *   9000000001  Ananya Rao      9000000002  Rohit Verma    ... up to 9000000010
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./src/models/Admin');
const Tutor = require('./src/models/Tutor');
const Enquiry = require('./src/models/Enquiry');
const Payment = require('./src/models/Payment');
const ContactAccess = require('./src/models/ContactAccess');
const SiteContent = require('./src/models/SiteContent');

const TUTOR_PASSWORD = 'Tutor@123';
const daysAgo = (n, h = 0) => new Date(Date.now() - n * 86400000 - h * 3600000);

const tutors = [
  { name: 'Ananya Rao',      gender: 'Female', qualifications: 'M.Sc Mathematics, B.Ed', subjects: ['Mathematics', 'Physics'],            experience: '6 years', teachingMode: 'Both',       area: 'Whitefield',   pincode: '560066' },
  { name: 'Rohit Verma',     gender: 'Male',   qualifications: 'B.Tech, IIT Madras',     subjects: ['Mathematics', 'Physics', 'Chemistry'], experience: '4 years', teachingMode: 'Home Visit', area: 'Koramangala',  pincode: '560034' },
  { name: 'Sneha Iyer',      gender: 'Female', qualifications: 'M.A English, B.Ed',      subjects: ['English', 'Social Science'],          experience: '8 years', teachingMode: 'Both',       area: 'Indiranagar',  pincode: '560038' },
  { name: 'Karthik Nair',    gender: 'Male',   qualifications: 'M.Sc Chemistry',         subjects: ['Chemistry', 'Biology', 'Science'],    experience: '5 years', teachingMode: 'Online',     area: 'HSR Layout',   pincode: '560102' },
  { name: 'Meera Pillai',    gender: 'Female', qualifications: 'B.Ed, B.Sc',             subjects: ['Science', 'Mathematics'],             experience: '3 years', teachingMode: 'Home Visit', area: 'Jayanagar',    pincode: '560041' },
  { name: 'Aditya Joshi',    gender: 'Male',   qualifications: 'MCA',                    subjects: ['Computer Science', 'Mathematics'],    experience: '7 years', teachingMode: 'Both',       area: 'Marathahalli', pincode: '560037' },
  { name: 'Farah Khan',      gender: 'Female', qualifications: 'M.Com, CA Inter',        subjects: ['Accountancy', 'Economics'],           experience: '5 years', teachingMode: 'Online',     area: 'Bellandur',    pincode: '560103' },
  { name: 'Suresh Reddy',    gender: 'Male',   qualifications: 'M.Sc Physics, B.Ed',     subjects: ['Physics', 'Mathematics'],             experience: '10 years', teachingMode: 'Home Visit', area: 'BTM Layout',  pincode: '560076' },
  { name: 'Divya Menon',     gender: 'Female', qualifications: 'M.A Hindi, B.Ed',        subjects: ['Hindi', 'English', 'Social Science'], experience: '9 years', teachingMode: 'Both',       area: 'Malleshwaram', pincode: '560003' },
  { name: 'Arjun Das',       gender: 'Male',   qualifications: 'B.Sc Biology',           subjects: ['Biology', 'Science'],                 experience: '2 years', teachingMode: 'Online',     area: 'Yelahanka',    pincode: '560064' },
];

// status: approved listings are visible to tutors; others fill the admin queues.
const enquiries = [
  { parentName: 'Priya Sharma',   studentName: 'Arjun Sharma',   class: '8th',  board: 'CBSE',        subjects: ['Mathematics', 'Science'],              preferredTutor: 'Female', area: 'Whitefield',   pincode: '560066', budgetPerMonth: 5000, preferredTimings: 'Evening 5-7 PM',  comments: 'Needs a patient tutor. Weekends preferred.', status: 'approved', d: 0 },
  { parentName: 'Rajesh Kumar',   studentName: 'Ishita Kumar',   class: '10th', board: 'State Board', subjects: ['Science', 'Mathematics'],              preferredTutor: 'Anyone', area: 'Koramangala',  pincode: '560034', budgetPerMonth: 6000, preferredTimings: 'Morning 7-9 AM',  comments: 'Board exam preparation.',                    status: 'approved', d: 1 },
  { parentName: 'Sunita Patel',   studentName: 'Riya Patel',     class: '5th',  board: 'CBSE',        subjects: ['English', 'Mathematics', 'Science'],   preferredTutor: 'Female', area: 'Indiranagar',  pincode: '560038', budgetPerMonth: 4000, preferredTimings: 'Evening 4-6 PM',  comments: 'All subjects, primary level.',               status: 'approved', d: 1 },
  { parentName: 'Vikram Singh',   studentName: 'Aarav Singh',    class: '12th', board: 'CBSE',        subjects: ['Physics', 'Chemistry'],                preferredTutor: 'Male',   area: 'HSR Layout',   pincode: '560102', budgetPerMonth: 8000, preferredTimings: 'Evening 6-8 PM',  comments: 'JEE and boards.',                            status: 'approved', d: 2 },
  { parentName: 'Lakshmi Narayan',studentName: 'Kavya Narayan',  class: '7th',  board: 'ICSE',        subjects: ['English', 'Hindi'],                    preferredTutor: 'Female', area: 'Jayanagar',    pincode: '560041', budgetPerMonth: 3500, preferredTimings: 'Weekends',        comments: 'Improve writing and grammar.',               status: 'approved', d: 3 },
  { parentName: 'Mohammed Irfan', studentName: 'Zaid Irfan',     class: '9th',  board: 'ICSE',        subjects: ['Mathematics', 'Physics'],              preferredTutor: 'Anyone', area: 'Marathahalli', pincode: '560037', budgetPerMonth: 5500, preferredTimings: 'Evening 5-7 PM',  comments: '',                                           status: 'approved', d: 3 },
  { parentName: 'Anita Desai',    studentName: 'Meghna Desai',   class: '11th', board: 'CBSE',        subjects: ['Accountancy', 'Economics'],            preferredTutor: 'Anyone', area: 'Bellandur',    pincode: '560103', budgetPerMonth: 7000, preferredTimings: 'Evening 6-8 PM',  comments: 'Commerce stream.',                           status: 'approved', d: 4 },
  { parentName: 'Ramesh Gowda',   studentName: 'Nikhil Gowda',   class: '6th',  board: 'State Board', subjects: ['Science', 'Social Science'],           preferredTutor: 'Male',   area: 'BTM Layout',   pincode: '560076', budgetPerMonth: 3000, preferredTimings: 'Evening 5-6 PM',  comments: '',                                           status: 'approved', d: 5 },
  { parentName: 'Pooja Mehta',    studentName: 'Tanvi Mehta',    class: '10th', board: 'IGCSE',       subjects: ['Mathematics', 'Biology', 'Chemistry'], preferredTutor: 'Female', area: 'Malleshwaram', pincode: '560003', budgetPerMonth: 9000, preferredTimings: 'Flexible',        comments: 'Cambridge syllabus experience needed.',      status: 'approved', d: 6 },
  { parentName: 'Sanjay Bhat',    studentName: 'Rohan Bhat',     class: '4th',  board: 'CBSE',        subjects: ['Mathematics', 'English'],              preferredTutor: 'Anyone', area: 'Yelahanka',    pincode: '560064', budgetPerMonth: 2500, preferredTimings: 'Evening 5-6 PM',  comments: '',                                           status: 'approved', d: 7 },
  { parentName: 'Neha Kapoor',    studentName: 'Dev Kapoor',     class: '11th', board: 'IB',          subjects: ['Computer Science', 'Mathematics'],     preferredTutor: 'Anyone', area: 'Whitefield',   pincode: '560066', budgetPerMonth: 10000, preferredTimings: 'Weekends',       comments: 'IB Diploma, HL subjects.',                   status: 'approved', d: 8 },
  { parentName: 'Girish Hegde',   studentName: 'Sahana Hegde',   class: '3rd',  board: 'ICSE',        subjects: ['English', 'Mathematics'],              preferredTutor: 'Female', area: 'Koramangala',  pincode: '560034', budgetPerMonth: 2800, preferredTimings: 'Evening 4-5 PM',  comments: '',                                           status: 'approved', d: 9 },
  // Waiting for review
  { parentName: 'Deepa Krishnan', studentName: 'Aditi Krishnan', class: '9th',  board: 'CBSE',        subjects: ['Science', 'Mathematics'],              preferredTutor: 'Female', area: 'Indiranagar',  pincode: '560038', budgetPerMonth: 5500, preferredTimings: 'Evening 5-7 PM',  comments: '',                                           status: 'pending',  d: 0 },
  { parentName: 'Harish Rao',     studentName: 'Pranav Rao',     class: '12th', board: 'State Board', subjects: ['Mathematics', 'Physics'],              preferredTutor: 'Male',   area: 'Jayanagar',    pincode: '560041', budgetPerMonth: 7500, preferredTimings: 'Morning 6-8 AM',  comments: 'PUC exams in 3 months.',                     status: 'pending',  d: 0 },
  { parentName: 'Shalini Menon',  studentName: 'Ishaan Menon',   class: '2nd',  board: 'CBSE',        subjects: ['English', 'Mathematics'],              preferredTutor: 'Female', area: 'HSR Layout',   pincode: '560102', budgetPerMonth: 2500, preferredTimings: 'Evening 4-5 PM',  comments: '',                                           status: 'pending',  d: 1 },
  // Not approved / finished
  { parentName: 'Test Parent',    studentName: 'Test Student',   class: '5th',  board: 'Other',       subjects: ['Mathematics'],                         preferredTutor: 'Anyone', area: 'Bangalore',    pincode: '560001', budgetPerMonth: 500,  preferredTimings: '',                comments: 'Looks like a test submission.',              status: 'rejected', d: 4, adminNote: 'Incomplete and unrealistic budget.' },
  { parentName: 'Kiran Shetty',   studentName: 'Varun Shetty',   class: '8th',  board: 'ICSE',        subjects: ['Mathematics'],                         preferredTutor: 'Anyone', area: 'Marathahalli', pincode: '560037', budgetPerMonth: 4500, preferredTimings: 'Evening',         comments: 'Tutor found.',                               status: 'closed',   d: 14, adminNote: 'Parent confirmed a tutor was hired.' },
  { parentName: 'Rekha Naik',     studentName: 'Sanya Naik',     class: '10th', board: 'CBSE',        subjects: ['Science'],                             preferredTutor: 'Female', area: 'BTM Layout',   pincode: '560076', budgetPerMonth: 5000, preferredTimings: 'Evening',         comments: 'Tutor found.',                               status: 'closed',   d: 20, adminNote: 'Closed by parent.' },
];

// Which tutor (index) unlocked which approved listing (index) and when
const unlocks = [
  { t: 0, e: 0, d: 0 }, { t: 0, e: 2, d: 1, demo: true }, { t: 0, e: 4, d: 3, demo: true, approved: true },
  { t: 1, e: 3, d: 1 }, { t: 1, e: 5, d: 2, demo: true }, { t: 1, e: 0, d: 0 },
  { t: 2, e: 2, d: 2 }, { t: 2, e: 4, d: 4, demo: true, approved: true },
  { t: 3, e: 8, d: 5 }, { t: 5, e: 10, d: 6 }, { t: 6, e: 6, d: 3 },
];

async function main() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  const admin = await Admin.findOne();
  if (!admin) throw new Error('No admin found. Run "node createAdmin.js" first.');
  const fee = admin.contactAccessFee || 10000;

  // ── Remove previous seed data only ──
  const oldTutors = await Tutor.find({ email: /@seed\.tutorconnect\.in$/ }).select('_id');
  const oldEnq = await Enquiry.find({ parentEmail: /@seed\.example\.com$/ }).select('_id');
  const tIds = oldTutors.map(t => t._id);
  const eIds = oldEnq.map(e => e._id);
  await Promise.all([
    ContactAccess.deleteMany({ $or: [{ tutor: { $in: tIds } }, { enquiry: { $in: eIds } }] }),
    Payment.deleteMany({ $or: [{ tutor: { $in: tIds } }, { enquiry: { $in: eIds } }] }),
  ]);
  await Tutor.deleteMany({ _id: { $in: tIds } });
  await Enquiry.deleteMany({ _id: { $in: eIds } });

  // ── Tutors (create one by one so passwords get hashed) ──
  const tutorDocs = [];
  for (let i = 0; i < tutors.length; i++) {
    tutorDocs.push(await Tutor.create({
      ...tutors[i],
      phone: `900000${String(i + 1).padStart(4, '0')}`,
      email: `tutor${i + 1}@seed.tutorconnect.in`,
      password: TUTOR_PASSWORD,
      isVerified: true,
      isActive: i !== 9, // one deactivated tutor so the admin toggle has something to show
      createdAt: daysAgo(30 - i * 2),
    }));
  }

  // ── Enquiries ──
  const enqDocs = [];
  for (let i = 0; i < enquiries.length; i++) {
    const { d, ...e } = enquiries[i];
    const reviewed = e.status !== 'pending';
    enqDocs.push(await Enquiry.create({
      ...e,
      parentPhone: `98450${String(10000 + i * 137).slice(-5)}`,
      parentEmail: `parent${i + 1}@seed.example.com`,
      accessFee: fee,
      reviewedBy: reviewed ? admin._id : undefined,
      reviewedAt: reviewed ? daysAgo(d) : undefined,
      createdAt: daysAgo(d, 2),
      updatedAt: daysAgo(d),
    }));
  }
  const approved = enqDocs.filter(e => e.status === 'approved');

  // ── Payments + contact access ──
  let paid = 0;
  for (const u of unlocks) {
    const tutor = tutorDocs[u.t];
    const enquiry = approved[u.e];
    if (!tutor || !enquiry) continue;
    const payment = await Payment.create({
      tutor: tutor._id,
      enquiry: enquiry._id,
      amount: fee,
      status: 'successful',
      isVerified: true,
      razorpayOrderId: `order_seed_${paid + 1}`,
      razorpayPaymentId: `pay_seed_${paid + 1}`,
      createdAt: daysAgo(u.d),
    });
    await ContactAccess.create({
      tutor: tutor._id, enquiry: enquiry._id, payment: payment._id, accessGrantedAt: daysAgo(u.d),
      demoDone: !!u.demo || !!u.approved, demoDoneAt: u.demo || u.approved ? daysAgo(Math.max(u.d - 1, 0)) : undefined,
      parentApproved: !!u.approved, parentApprovedAt: u.approved ? daysAgo(Math.max(u.d - 1, 0)) : undefined,
    });
    paid++;
  }
  // Parent approved a tutor, so those requirements are filled and closed
  for (const u of unlocks.filter(x => x.approved)) {
    const enq = approved[u.e];
    if (enq) await Enquiry.updateOne({ _id: enq._id }, { status: 'closed', adminNote: 'Auto-closed: parent approved a tutor' });
  }
  // A couple of failed/abandoned attempts for the payments screen
  await Payment.create({ tutor: tutorDocs[4]._id, enquiry: approved[1]._id, amount: fee, status: 'failed', failureReason: 'Payment declined by bank', razorpayOrderId: 'order_seed_f1', createdAt: daysAgo(2) });
  await Payment.create({ tutor: tutorDocs[7]._id, enquiry: approved[3]._id, amount: fee, status: 'initiated', razorpayOrderId: 'order_seed_f2', createdAt: daysAgo(1) });

  // ── Site content (stats, testimonials, contact, about) ──
  let site = await SiteContent.findOne();
  if (!site) site = new SiteContent();
  site.testimonials = [
    { quote: 'My child has improved significantly in Maths after we found the perfect tutor through TutorConnect. The process was smooth and the tutor contacted us within a day!', child: 'Arjun', rating: 5 },
    { quote: 'We needed a female tutor for Science and found the right match quickly. The requirement form was easy to fill and the tutor called us the same evening. Highly recommended!', child: 'Vihan', rating: 5 },
    { quote: 'My daughter has become more confident in her studies. The tutor we connected with through TutorConnect is patient, experienced and very professional.', child: 'Anushika', rating: 5 },
  ];
  await site.save();

  console.log('');
  console.log('Seed complete');
  console.log(`  Tutors:             ${tutorDocs.length}  (login: 9000000001 ... 9000000010, password ${TUTOR_PASSWORD})`);
  console.log(`  Enquiries:          ${enqDocs.length}  (${approved.length} approved, 3 pending, 1 rejected, 2 closed)`);
  console.log(`  Unlocked contacts:  ${paid}`);
  console.log(`  Site content:       ready`);
}

main()
  .catch(err => { console.error('Error:', err.message); process.exitCode = 1; })
  .finally(async () => { await mongoose.disconnect(); });
