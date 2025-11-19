const bcrypt = require('bcrypt');
const { query } = require('../config/database');

async function seedUsers() {
  try {
    console.log('🌱 Starting database seeding...\n');

    // Clear existing users
    await query('DELETE FROM users');
    console.log('🧹 Cleared existing users');
    
    const users = [
      {
        email: 'admin@example.com',
        password: 'password123',
        name: 'Admin User'
      },
      {
        email: 'john@example.com',
        password: 'password123',
        name: 'John Doe'
      },
      {
        email: 'jane@example.com',
        password: 'password123',
        name: 'Jane Smith'
      }
    ];

    for (const user of users) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      await query(
        'INSERT INTO users (email, password, name) VALUES (?, ?, ?)',
        [user.email, hashedPassword, user.name]
      );
      console.log(`✓ Created user: ${user.email}`);
    }

    console.log('\n✅ Users seeded successfully!');
    console.log('\nYou can login with:');
    console.log('  Email: admin@example.com');
    console.log('  Password: password123');
    console.log('\n  Email: john@example.com');
    console.log('  Password: password123');
    console.log('\n  Email: jane@example.com');
    console.log('  Password: password123\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding users:', error);
    process.exit(1);
  }
}

seedUsers();
