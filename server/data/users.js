import bcrypt from 'bcryptjs';

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123', // Will be hashed in pre-save, but in seeder we can pass it directly or hash it here if we insertMany. Let's let the seeder script hash it or use pre-save hook? `insertMany` bypasses `pre('save')` hooks unless we map through and use `.save()`. Or we can just bcrypt it here.
    role: 'admin',
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'user',
  },
];

export default users;
