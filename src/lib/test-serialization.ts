// Test serialization functionality
import { serializeForClient, cleanMongoDocument } from '@/lib/serialization';

// Mock MongoDB ObjectId-like object
const mockObjectId = {
  _id: { buffer: new ArrayBuffer(12) },
  toString: () => '507f1f77bcf86cd799439011'
};

// Mock user data with nested objects and ObjectIds
const mockUserData = {
  _id: mockObjectId,
  name: 'John Doe',
  email: 'john@example.com',
  createdAt: new Date(),
  profile: {
    education: [
      {
        _id: mockObjectId,
        institution: 'MIT',
        degree: 'Computer Science',
        year: '2020'
      }
    ],
    experience: [
      {
        _id: mockObjectId,
        company: 'Tech Corp',
        position: 'Developer'
      }
    ]
  }
};

console.log('Original data:', mockUserData);
console.log('Cleaned data:', cleanMongoDocument(mockUserData));
console.log('Serialized data:', serializeForClient(mockUserData));
