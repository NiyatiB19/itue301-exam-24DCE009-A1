require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Doctor = require('./models/Doctor');
const User = require('./models/User');

const doctorsData = [
  {
    name: 'Dr. Asha Mehta',
    specialization: 'General Physician',
    consultationFee: 500,
    isAvailable: true,
  },
  {
    name: 'Dr. Rohan Desai',
    specialization: 'Cardiologist',
    consultationFee: 1200,
    isAvailable: true,
  },
  {
    name: 'Dr. Kavita Shah',
    specialization: 'Dermatologist',
    consultationFee: 700,
    isAvailable: false,
  },
  {
    name: 'Dr. Vikram Patel',
    specialization: 'Orthopedic',
    consultationFee: 900,
    isAvailable: true,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    for (const doc of doctorsData) {
      await Doctor.findOneAndUpdate(
        { name: doc.name, specialization: doc.specialization },
        doc,
        { upsert: true, new: true }
      );
    }
    console.log('Seeded 4 doctors (including 1 unavailable doctor).');

    const doctorEmail = 'doctor@medislot.com';
    const existingDoctorUser = await User.findOne({ email: doctorEmail });
    if (!existingDoctorUser) {
      const hashedPassword = await bcrypt.hash('doctor123', 10);
      await User.create({
        name: 'Dr. Asha Mehta',
        email: doctorEmail,
        password: hashedPassword,
        phone: '9876543210',
        role: 'doctor',
      });
      console.log('Seeded doctor account: doctor@medislot.com / doctor123');
    }

    const patientEmail = 'patient@medislot.com';
    const existingPatientUser = await User.findOne({ email: patientEmail });
    if (!existingPatientUser) {
      const hashedPassword = await bcrypt.hash('patient123', 10);
      await User.create({
        name: 'Rahul Sharma',
        email: patientEmail,
        password: hashedPassword,
        phone: '9123456780',
        role: 'patient',
      });
      console.log('Seeded patient account: patient@medislot.com / patient123');
    }

    await mongoose.disconnect();
    console.log('Seeding complete.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
