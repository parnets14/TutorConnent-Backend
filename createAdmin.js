/**
 * Run this once to create the admin account:
 * node createAdmin.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const adminSchema = new mongoose.Schema({
  name:               String,
  email:              { type: String, unique: true },
  password:           String,
  role:               { type: String, default: 'admin' },
  contactAccessFee:   { type: Number, default: 10000 },
  termsAndConditions: { type: String, default: 'This fee is non-refundable.' },
}, { timestamps: true });

const Admin = mongoose.model('Admin', adminSchema);

async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Remove existing admin
    await Admin.deleteMany({ email: { $in: ['admin@gmail.com', 'admin@wantedtutors.com', '123#gmail.com'] } });

    const hashed = await bcrypt.hash('Admin123', 10);

    await Admin.create({
      name:    'Super Admin',
      email:   'admin@gmail.com',
      password: hashed,
      contactAccessFee: 10000,
    });

    console.log('');
    console.log('✅ Admin created successfully!');
    console.log('   Email:    admin@gmail.com');
    console.log('   Password: Admin123');
    console.log('   URL:      https://tutorconnent-backend.onrender.com/admin/login');
    console.log('');

  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

main();
