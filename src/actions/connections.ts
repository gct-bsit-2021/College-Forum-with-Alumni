'use server';

import { Connection } from '@/lib/connection.model';
import User from '@/lib/user.model';
import dbConnect from '@/lib/mongoose';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import { serializeForClient, cleanMongoDocument } from '@/lib/serialization';

// Helper function to safely convert dates to ISO strings
function safeToISOString(date: Date | string | { $date: string } | null | undefined): string {
  if (!date) return new Date().toISOString();
  if (date instanceof Date) return date.toISOString();
  if (typeof date === 'string') return new Date(date).toISOString();
  if (typeof date === 'object' && 'date' in date && date.$date) return new Date(date.$date).toISOString();
  return new Date().toISOString();
}

// TypeScript interfaces
interface UserProfile {
  bio?: string;
  location?: string;
  skills?: string[];
  linkedinUrl?: string;
  githubUrl?: string;
  portfolioUrl?: string;
  phoneNumber?: string;
  experience?: Array<{
    title: string;
    company: string;
    position: string;
    duration: string;
    description: string;
    startDate: string;
    endDate: string;
  }>;
  education?: Array<{
    institution: string;
    degree: string;
    year: string;
    graduationYear: string;
  }>;
}

export interface ConnectableUser {
  _id: string;
  name: string;
  email: string;
  role: string;
  profile: UserProfile;
  createdAt: string;
  connectionStatus: {
    status: string;
    isSender: boolean;
    connectionId: string;
  } | null;
}

export interface ConnectionStatus {
  status: 'pending' | 'accepted' | 'rejected';
  isSender: boolean;
  connectionId: string;
}

export interface JWTPayload {
  userId: string;
  iat?: number;
  exp?: number;
}

interface LeanUser {
  _id: string;
  name: string;
  email: string;
  role: string;
  profile?: {
    bio?: string;
    phone?: string;
    location?: string;
    linkedin?: string;
    github?: string;
    website?: string;
    skills?: string[];
    experience?: Array<{
      title: string;
      company: string;
      position: string;
      duration: string;
      description: string;
      startDate: string;
      endDate: string;
    }>;
    education?: Array<{
      institution: string;
      degree: string;
      year: string;
      graduationYear: string;
    }>;
  };
  createdAt?: Date;
}

interface LeanConnection {
  _id: string;
  sender: string;
  receiver: string;
  status: string;
  message?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Helper function to get current user from token
async function getCurrentUser() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    
    if (!token) {
      throw new Error('No authentication token');
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
    return decoded.userId;
  } catch (error) {
    console.log(error)
    throw new Error('Invalid authentication token');
  }
}

// Get all users for connect page (alumni and students)
export async function getAllConnectableUsers(searchQuery?: string, roleFilter?: string) {
  try {
    await dbConnect();
    const currentUserId = await getCurrentUser();

    // Build query
    const query: Record<string, unknown> = {
      _id: { $ne: currentUserId }, // Exclude current user
      role: { $in: ['student', 'alumni'] } // Only students and alumni
    };

    // Add search filter
    if (searchQuery && searchQuery.trim() !== '') {
      query.$or = [
        { name: { $regex: searchQuery, $options: 'i' } },
        { email: { $regex: searchQuery, $options: 'i' } },
        { 'profile.bio': { $regex: searchQuery, $options: 'i' } }
      ];
    }

    // Add role filter
    if (roleFilter && roleFilter !== 'all') {
      query.role = roleFilter;
    }

    const users = await User.find(query)
      .select('name email role profile createdAt')
      .lean<LeanUser[]>()
      .limit(50) // Limit for performance
      .transform((docs) => {
        // Transform to ensure clean serialization
        return docs.map(doc => cleanMongoDocument(doc));
      });

    // Get connection statuses for current user
    const connections = await Connection.find({
      $or: [
        { sender: currentUserId },
        { receiver: currentUserId }
      ]
    }).lean<LeanConnection[]>()
    .transform((docs) => {
      return docs.map(doc => cleanMongoDocument(doc));
    });

    // Create connection status map
    const connectionMap = new Map();
    connections.forEach(conn => {
      const otherUserId = String(conn.sender) === currentUserId ? String(conn.receiver) : String(conn.sender);
      connectionMap.set(otherUserId, {
        status: conn.status,
        isSender: String(conn.sender) === currentUserId,
        connectionId: String(conn._id)
      });
    });

    // Serialize data and add connection status
    const serializedUsers = users.map(user => ({
      _id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role as "student" | "alumni",
      profile: {
        bio: user.profile?.bio || '',
        location: user.profile?.location || '',
        skills: user.profile?.skills || [],
        linkedinUrl: user.profile?.linkedin || '',
        githubUrl: user.profile?.github || '',
        portfolioUrl: user.profile?.website || '',
        phoneNumber: user.profile?.phone || '',
        experience: user.profile?.experience?.map((exp) => ({
          title: exp.title || '',
          company: exp.company || '',
          position: exp.position || '',
          duration: exp.duration || '',
          description: exp.description || '',
          startDate: exp.startDate || '',
          endDate: exp.endDate || ''
        })) || [],
        education: user.profile?.education?.map((edu) => ({
          institution: edu.institution || '',
          degree: edu.degree || '',
          year: edu.year || '',
          graduationYear: edu.graduationYear || ''
        })) || []
      },
      createdAt: safeToISOString(user.createdAt),
      connectionStatus: connectionMap.get(String(user._id)) || null
    }));

    return { success: true, users: serializeForClient(serializedUsers) };
  } catch (error) {
    console.error('Error fetching connectable users:', error);
    return { success: false, error: 'Failed to fetch users' };
  }
}

// Send connection request
export async function sendConnectionRequest(receiverId: string, message?: string) {
  try {
    await dbConnect();
    const senderId = await getCurrentUser();

    // Check if users exist
    const [sender, receiver] = await Promise.all([
      User.findById(senderId),
      User.findById(receiverId)
    ]);

    if (!sender || !receiver) {
      return { success: false, error: 'User not found' };
    }

    // Check if connection already exists
    const existingConnection = await Connection.findOne({
      $or: [
        { sender: senderId, receiver: receiverId },
        { sender: receiverId, receiver: senderId }
      ]
    });

    if (existingConnection) {
      return { success: false, error: 'Connection request already exists' };
    }

    // Create new connection request
    const connection = new Connection({
      sender: senderId,
      receiver: receiverId,
      message: message || '',
      status: 'pending'
    });

    await connection.save();

    return { success: true, message: 'Connection request sent successfully' };
  } catch (error) {
    console.error('Error sending connection request:', error);
    return { success: false, error: 'Failed to send connection request' };
  }
}

// Cancel connection request
export async function cancelConnectionRequest(receiverId: string) {
  try {
    await dbConnect();
    const senderId = await getCurrentUser();

    const result = await Connection.findOneAndDelete({
      sender: senderId,
      receiver: receiverId,
      status: 'pending'
    });

    if (!result) {
      return { success: false, error: 'Connection request not found' };
    }

    return { success: true, message: 'Connection request cancelled' };
  } catch (error) {
    console.error('Error cancelling connection request:', error);
    return { success: false, error: 'Failed to cancel connection request' };
  }
}

// Get connection requests (received)
export async function getConnectionRequests() {
  try {
    await dbConnect();
    const userId = await getCurrentUser();

    console.log('Fetching connection requests for user:', userId);

    const requests = await Connection.find({
      receiver: userId,
      status: 'pending'
    })
    .populate('sender', 'name email profile')
    .lean()
    .transform((docs) => {
      return docs.map(doc => cleanMongoDocument(doc));
    });

    console.log('Found', requests.length, 'connection requests');

    // Filter out any requests with missing sender data
    const validRequests = requests.filter(request => {
      const isValid = request && 
        request.sender && 
        request.sender._id && 
        request.sender.name;
      
      if (!isValid) {
        console.warn('Invalid request found:', request);
      }
      return isValid;
    });

    console.log('Valid requests after filtering:', validRequests.length);

    const serializedRequests = validRequests.map((request) => {
      const typedRequest = request as unknown as {
        _id: string;
        sender: {
          _id: string;
          name: string;
          email: string;
          profile?: {
            bio?: string;
            location?: string;
            skills?: string[];
            linkedin?: string;
            github?: string;
            website?: string;
            phone?: string;
            experience?: Array<{
              title?: string;
              company?: string;
              position?: string;
              duration?: string;
              description?: string;
            }>;
            education?: Array<{
              institution?: string;
              degree?: string;
              year?: string;
              graduationYear?: string;
            }>;
          };
        };
        message?: string;
        createdAt: Date;
      };
      
      return {
        _id: String(typedRequest._id),
        sender: {
          _id: String(typedRequest.sender._id),
          name: typedRequest.sender.name,
          email: typedRequest.sender.email,
          profile: {
            bio: typedRequest.sender.profile?.bio || '',
            location: typedRequest.sender.profile?.location || '',
            skills: typedRequest.sender.profile?.skills || [],
            linkedinUrl: typedRequest.sender.profile?.linkedin || '',
            githubUrl: typedRequest.sender.profile?.github || '',
            portfolioUrl: typedRequest.sender.profile?.website || '',
            phoneNumber: typedRequest.sender.profile?.phone || '',
            experience: typedRequest.sender.profile?.experience?.map((exp) => ({
              title: exp.title || '',
              company: exp.company || '',
              position: exp.position || '',
              duration: exp.duration || '',
              description: exp.description || ''
            })) || [],
            education: typedRequest.sender.profile?.education?.map((edu) => ({
              institution: edu.institution || '',
              degree: edu.degree || '',
              year: edu.year || '',
              graduationYear: edu.graduationYear || ''
            })) || []
          }
        },
        message: typedRequest.message || '',
        createdAt: safeToISOString(typedRequest.createdAt)
      };
    });

    return { success: true, requests: serializeForClient(serializedRequests) };
  } catch (error) {
    console.error('Error fetching connection requests:', error);
    return { success: false, error: 'Failed to fetch connection requests' };
  }
}

// Accept connection request
export async function acceptConnectionRequest(requestId: string) {
  try {
    await dbConnect();
    const userId = await getCurrentUser();

    const connection = await Connection.findOneAndUpdate(
      {
        _id: requestId,
        receiver: userId,
        status: 'pending'
      },
      { status: 'accepted' },
      { new: true }
    );

    if (!connection) {
      return { success: false, error: 'Connection request not found' };
    }

    return { success: true, message: 'Connection request accepted' };
  } catch (error) {
    console.error('Error accepting connection request:', error);
    return { success: false, error: 'Failed to accept connection request' };
  }
}

// Reject connection request
export async function rejectConnectionRequest(requestId: string) {
  try {
    await dbConnect();
    const userId = await getCurrentUser();

    const connection = await Connection.findOneAndUpdate(
      {
        _id: requestId,
        receiver: userId,
        status: 'pending'
      },
      { status: 'rejected' },
      { new: true }
    );

    if (!connection) {
      return { success: false, error: 'Connection request not found' };
    }

    return { success: true, message: 'Connection request rejected' };
  } catch (error) {
    console.error('Error rejecting connection request:', error);
    return { success: false, error: 'Failed to reject connection request' };
  }
}

// Get user's connections
export async function getUserConnections() {
  try {
    await dbConnect();
    const userId = await getCurrentUser();

    const connections = await Connection.find({
      $or: [{ sender: userId }, { receiver: userId }],
      status: 'accepted'
    })
    .populate('sender', 'name email profile')
    .populate('receiver', 'name email profile')
    .lean()
    .transform((docs) => {
      return docs.map(doc => cleanMongoDocument(doc));
    });

    // Filter out any connections with missing user data
    const validConnections = connections.filter(connection => 
      connection && 
      connection.sender && 
      connection.receiver &&
      connection.sender._id && 
      connection.receiver._id
    );

    const serializedConnections = validConnections.map((connection) => {
      const typedConnection = connection as unknown as {
        _id: string;
        sender: {
          _id: string;
          name: string;
          email: string;
          profile?: {
            bio?: string;
            location?: string;
            skills?: string[];
            linkedin?: string;
            github?: string;
            website?: string;
            phone?: string;
            experience?: Array<{
              title?: string;
              company?: string;
              position?: string;
              duration?: string;
              description?: string;
            }>;
            education?: Array<{
              institution?: string;
              degree?: string;
              year?: string;
              graduationYear?: string;
            }>;
          };
        };
        receiver: {
          _id: string;
          name: string;
          email: string;
          profile?: {
            bio?: string;
            location?: string;
            skills?: string[];
            linkedin?: string;
            github?: string;
            website?: string;
            phone?: string;
            experience?: Array<{
              title?: string;
              company?: string;
              position?: string;
              duration?: string;
              description?: string;
            }>;
            education?: Array<{
              institution?: string;
              degree?: string;
              year?: string;
              graduationYear?: string;
            }>;
          };
        };
        updatedAt: Date;
      };
      
      const otherUser = String(typedConnection.sender._id) === userId 
        ? typedConnection.receiver 
        : typedConnection.sender;
      
      // Additional validation for otherUser
      if (!otherUser || !otherUser._id) {
        return null;
      }
      
      return {
        _id: String(typedConnection._id),
        user: {
          _id: String(otherUser._id),
          name: otherUser.name || 'Unknown User',
          email: otherUser.email || '',
          profile: {
            bio: otherUser.profile?.bio || '',
            location: otherUser.profile?.location || '',
            skills: otherUser.profile?.skills || [],
            linkedinUrl: otherUser.profile?.linkedin || '',
            githubUrl: otherUser.profile?.github || '',
            portfolioUrl: otherUser.profile?.website || '',
            phoneNumber: otherUser.profile?.phone || '',
            experience: otherUser.profile?.experience?.map((exp) => ({
              title: exp.title || '',
              company: exp.company || '',
              position: exp.position || '',
              duration: exp.duration || '',
              description: exp.description || ''
            })) || [],
            education: otherUser.profile?.education?.map((edu) => ({
              institution: edu.institution || '',
              degree: edu.degree || '',
              year: edu.year || '',
              graduationYear: edu.graduationYear || ''
            })) || []
          }
        },
        connectedAt: safeToISOString(typedConnection.updatedAt)
      };
    }).filter(Boolean); // Remove any null entries

    return { success: true, connections: serializeForClient(serializedConnections) };
  } catch (error) {
    console.error('Error fetching connections:', error);
    return { success: false, error: 'Failed to fetch connections' };
  }
}
