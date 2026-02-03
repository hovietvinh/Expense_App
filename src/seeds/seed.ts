import mongoose from 'mongoose';
import { User } from '../models/User';
import { config } from '../config';
import { UserRole } from '../types';

async function seed() {
  await mongoose.connect(config.mongodbUri);

  const existingAdmin = await User.findOne({ username: 'admin' });
  const existingUser = await User.findOne({ username: 'user' });

  if (!existingAdmin) {
    await User.create({
      username: 'admin',
      password: 'admin123',
      role: UserRole.ADMIN,
    });
    console.log('Created admin user: admin / admin123');
  } else {
    console.log('Admin user already exists');
  }

  if (!existingUser) {
    await User.create({
      username: 'user',
      password: 'user123',
      role: UserRole.USER,
    });
    console.log('Created regular user: user / user123');
  } else {
    console.log('Regular user already exists');
  }

  await mongoose.disconnect();
  console.log('Seed completed');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
