// Test script to verify database connection and models
import dbConnect from '@/lib/mongoose';
import User from '@/lib/user.model';
import { Connection } from '@/lib/connection.model';

async function testDatabaseConnection() {
  try {
    console.log('Testing database connection...');
    await dbConnect();
    console.log('✅ Database connected successfully');

    // Test User model
    console.log('Testing User model...');
    const userCount = await User.countDocuments();
    console.log(`✅ User model working. Total users: ${userCount}`);

    // Test Connection model
    console.log('Testing Connection model...');
    const connectionCount = await Connection.countDocuments();
    console.log(`✅ Connection model working. Total connections: ${connectionCount}`);

    console.log('🎉 All tests passed!');
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

export default testDatabaseConnection;
