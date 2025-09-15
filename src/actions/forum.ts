'use server';

import { ForumPost } from '@/lib/forum-post.model';
import { ForumReply } from '@/lib/forum-reply.model';
import User from '@/lib/user.model';
import dbConnect from '@/lib/mongoose';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import { serializeForClient, cleanMongoDocument } from '@/lib/serialization';
import { Types } from 'mongoose';

// Helper function to safely convert dates to ISO strings
function safeToISOString(date: Date | string | { $date: string } | null | undefined): string {
  try {
    if (!date) return new Date().toISOString();
    if (date instanceof Date) {
      return isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
    }
    if (typeof date === 'string') {
      const parsedDate = new Date(date);
      return isNaN(parsedDate.getTime()) ? new Date().toISOString() : parsedDate.toISOString();
    }
    if (typeof date === 'object' && 'date' in date && date.$date) {
      const parsedDate = new Date(date.$date);
      return isNaN(parsedDate.getTime()) ? new Date().toISOString() : parsedDate.toISOString();
    }
    return new Date().toISOString();
  } catch (error) {
    console.error('Error converting date to ISO string:', error, 'Date value:', date);
    return new Date().toISOString();
  }
}

// Helper function to validate MongoDB ObjectId
function isValidObjectId(id: string): boolean {
  return Types.ObjectId.isValid(id);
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
    console.error('Authentication error:', error);
    throw new Error('Invalid authentication token');
  }
}

// Get all forum posts with filtering and pagination
export async function getForumPosts(
  page: number = 1,
  limit: number = 10,
  category?: string,
  searchQuery?: string,
  sortBy: 'recent' | 'popular' | 'mostReplied' = 'recent'
) {
  try {
    await dbConnect();
    
    // Build query
    const query: Record<string, unknown> = {};
    
    if (category && category !== 'all') {
      query.category = category;
    }
    
    if (searchQuery && searchQuery.trim() !== '') {
      query.$text = { $search: searchQuery };
    }
    
    // Build sort criteria with proper MongoDB typing
    let sort: Record<string, 1 | -1> = {};
    switch (sortBy) {
      case 'popular':
        sort = { likeCount: -1, lastActivity: -1 };
        break;
      case 'mostReplied':
        sort = { replyCount: -1, lastActivity: -1 };
        break;
      default:
        sort = { lastActivity: -1, createdAt: -1 };
    }
    
    const skip = (page - 1) * limit;
    
    const posts = await ForumPost.find(query)
      .populate('author', 'name email profile')
      .populate({ path: 'replyCount', options: { count: true } }) // Ensure replyCount is populated
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean()
      .transform((docs) => {
        return docs.map(doc => cleanMongoDocument(doc));
      });
    
    // Get total count for pagination
    const totalPosts = await ForumPost.countDocuments(query);
    
    // Serialize posts
    const serializedPosts = posts.map((post) => {
      const typedPost = post as unknown as {
        _id: string;
        title: string;
        content: string;
        category: string;
        tags?: string[];
        isSticky?: boolean;
        isLocked?: boolean;
        views?: number;
        likes?: Array<{ user: string }>;
        likeCount?: number;
        replyCount?: number;
        author?: {
          _id: string;
          name: string;
          email: string;
          profile?: Record<string, unknown>;
        };
        createdAt?: Date;
        updatedAt?: Date;
        lastActivity?: Date;
      };
      
      return {
        _id: String(typedPost._id),
        title: typedPost.title,
        content: typedPost.content,
        category: typedPost.category,
        tags: typedPost.tags || [],
        isSticky: typedPost.isSticky || false,
        isLocked: typedPost.isLocked || false,
        views: typedPost.views || 0,
        likes: typedPost.likes || [],
        likeCount: typedPost.likes ? typedPost.likes.length : 0,
        replyCount: typedPost.replyCount || 0,
        author: {
          _id: String(typedPost.author?._id || ''),
          name: typedPost.author?.name || '',
          email: typedPost.author?.email || '',
          profile: typedPost.author?.profile || {}
        },
        createdAt: safeToISOString(typedPost.createdAt),
        updatedAt: safeToISOString(typedPost.updatedAt),
        lastActivity: safeToISOString(typedPost.lastActivity)
      };
    });
    
    return {
      success: true,
      posts: serializeForClient(serializedPosts),
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalPosts / limit),
        totalPosts,
        hasNext: page < Math.ceil(totalPosts / limit),
        hasPrev: page > 1
      }
    };
  } catch (error) {
    console.error('Error fetching forum posts:', error);
    return { success: false, error: 'Failed to fetch forum posts' };
  }
}

// Get a single forum post with replies
export async function getForumPost(postId: string) {
  try {
    await dbConnect();
    
    // Validate postId format
    if (!postId || typeof postId !== 'string' || !isValidObjectId(postId)) {
      return { success: false, error: 'Invalid post ID format' };
    }
    
    // Find the post first
    const post = await ForumPost.findById(postId)
      .populate('author', 'name email profile')
      .lean();
    
    if (!post) {
      return { success: false, error: 'Post not found' };
    }
    
    // Increment view count (do this after we know the post exists)
    try {
      await ForumPost.findByIdAndUpdate(postId, { $inc: { views: 1 } });
    } catch (viewError) {
      console.warn('Failed to increment view count:', viewError);
      // Continue execution even if view count update fails
    }
    
    // Get replies
    const replies = await ForumReply.find({ post: postId })
      .populate('author', 'name email profile')
      .sort({ createdAt: 1 })
      .lean();
    
    // Clean and serialize post with proper error handling
    const cleanPost = cleanMongoDocument(post) as Record<string, unknown>;
    
    // Safely extract author information
    const author = (cleanPost?.author as Record<string, unknown>) || {};
    const authorData = {
      _id: String(author?._id || ''),
      name: String(author?.name || 'Unknown User'),
      email: String(author?.email || ''),
      profile: (author?.profile as Record<string, unknown>) || {}
    };
    
    const serializedPost = {
      _id: String(cleanPost?._id || ''),
      title: String(cleanPost?.title || ''),
      content: String(cleanPost?.content || ''),
      category: String(cleanPost?.category || ''),
      tags: Array.isArray(cleanPost?.tags) ? cleanPost.tags as string[] : [],
      isSticky: Boolean(cleanPost?.isSticky),
      isLocked: Boolean(cleanPost?.isLocked),
      views: Math.max(0, (Number(cleanPost?.views) || 0) + 1), // Add 1 for the current view
      likes: Array.isArray(cleanPost?.likes) ? cleanPost.likes as Array<{ user: string }> : [],
      likeCount: Array.isArray(cleanPost?.likes) ? (cleanPost.likes as Array<unknown>).length : 0,
      replyCount: replies.length,
      author: authorData,
      createdAt: safeToISOString(cleanPost?.createdAt as Date | string),
      updatedAt: safeToISOString(cleanPost?.updatedAt as Date | string),
      lastActivity: safeToISOString(cleanPost?.lastActivity as Date | string)
    };
    
    // Clean and serialize replies with proper error handling
    const serializedReplies = replies.map((reply) => {
      const cleanReply = cleanMongoDocument(reply) as Record<string, unknown>;
      
      // Safely extract reply author information
      const replyAuthor = (cleanReply?.author as Record<string, unknown>) || {};
      const replyAuthorData = {
        _id: String(replyAuthor?._id || ''),
        name: String(replyAuthor?.name || 'Unknown User'),
        email: String(replyAuthor?.email || ''),
        profile: (replyAuthor?.profile as Record<string, unknown>) || {}
      };
      
      return {
        _id: String(cleanReply?._id || ''),
        content: String(cleanReply?.content || ''),
        author: replyAuthorData,
        parentReply: cleanReply?.parentReply ? String(cleanReply.parentReply) : undefined,
        likes: Array.isArray(cleanReply?.likes) ? cleanReply.likes as Array<{ user: string }> : [],
        likeCount: Array.isArray(cleanReply?.likes) ? (cleanReply.likes as Array<unknown>).length : 0,
        createdAt: safeToISOString(cleanReply?.createdAt as Date | string),
        updatedAt: safeToISOString(cleanReply?.updatedAt as Date | string)
      };
    });
    
    return {
      success: true,
      post: serializeForClient(serializedPost),
      replies: serializeForClient(serializedReplies)
    };
  } catch (error) {
    console.error('Error fetching forum post:', error);
    console.error('Post ID:', postId);
    console.error('Error details:', error);
    console.error('Stack trace:', error instanceof Error ? error.stack : 'No stack trace');
    return { success: false, error: 'Failed to fetch forum post' };
  }
}

// Create a new forum post
export async function createForumPost(data: {
  title: string;
  content: string;
  category: string;
  tags?: string[];
}) {
  try {
    await dbConnect();
    const userId = await getCurrentUser();
    
    // Validate user exists
    const user = await User.findById(userId);
    if (!user) {
      return { success: false, error: 'User not found' };
    }
    
    // Create new post
    const post = new ForumPost({
      title: data.title,
      content: data.content,
      category: data.category,
      tags: data.tags || [],
      author: userId
    });
    
    await post.save();
    
    return { success: true, message: 'Forum post created successfully', postId: String(post._id) };
  } catch (error) {
    console.error('Error creating forum post:', error);
    return { success: false, error: 'Failed to create forum post' };
  }
}

// Create a reply to a forum post
export async function createForumReply(data: {
  postId: string;
  content: string;
  parentReplyId?: string;
}) {
  try {
    await dbConnect();
    const userId = await getCurrentUser();
    
    // Validate user and post exist
    const [user, post] = await Promise.all([
      User.findById(userId),
      ForumPost.findById(data.postId)
    ]);
    
    if (!user) {
      return { success: false, error: 'User not found' };
    }
    
    if (!post) {
      return { success: false, error: 'Post not found' };
    }
    
    if (post.isLocked) {
      return { success: false, error: 'This post is locked and cannot receive new replies' };
    }
    
    // Create reply
    const reply = new ForumReply({
      content: data.content,
      author: userId,
      post: data.postId,
      parentReply: data.parentReplyId || null
    });
    
    await reply.save();
    
    // Populate the reply with author information
    await reply.populate('author', 'name email profile');
    
    // Update post's replies array and lastActivity
    await ForumPost.findByIdAndUpdate(data.postId, {
      $push: { replies: reply._id },
      lastActivity: new Date()
    });
    
    // Serialize the reply for client
    const cleanReply = cleanMongoDocument(reply.toObject()) as Record<string, unknown>;
    
    // Safely extract author information
    const replyAuthor = (cleanReply?.author as Record<string, unknown>) || {};
    
    const serializedReply = {
      _id: String(cleanReply?._id || ''),
      content: String(cleanReply?.content || ''),
      author: {
        _id: String(replyAuthor?._id || ''),
        name: String(replyAuthor?.name || 'Unknown User'),
        email: String(replyAuthor?.email || ''),
        profile: (replyAuthor?.profile as Record<string, unknown>) || {}
      },
      parentReply: cleanReply?.parentReply ? String(cleanReply.parentReply) : undefined,
      likes: (cleanReply?.likes as Array<{ user: string }>) || [],
      likeCount: 0,
      createdAt: safeToISOString(cleanReply?.createdAt as Date | string),
      updatedAt: safeToISOString(cleanReply?.updatedAt as Date | string)
    };
    
    return { success: true, message: 'Reply posted successfully', reply: serializedReply };
  } catch (error) {
    console.error('Error creating forum reply:', error);
    return { success: false, error: 'Failed to create reply' };
  }
}

// Like/unlike a forum post
export async function toggleForumPostLike(postId: string) {
  try {
    await dbConnect();
    const userId = await getCurrentUser();
    
    const post = await ForumPost.findById(postId);
    if (!post) {
      return { success: false, error: 'Post not found' };
    }
    
    // Check if user already liked the post
    const existingLikeIndex = post.likes.findIndex((like: { user: string }) => String(like.user) === userId);
    
    if (existingLikeIndex > -1) {
      // Unlike the post
      post.likes.splice(existingLikeIndex, 1);
    } else {
      // Like the post
      post.likes.push({ user: userId, createdAt: new Date() });
    }
    
    await post.save();
    
    return { 
      success: true, 
      liked: existingLikeIndex === -1,
      likeCount: post.likes.length
    };
  } catch (error) {
    console.error('Error toggling post like:', error);
    return { success: false, error: 'Failed to toggle like' };
  }
}

// Like/unlike a forum reply
export async function toggleForumReplyLike(replyId: string) {
  try {
    await dbConnect();
    const userId = await getCurrentUser();
    
    const reply = await ForumReply.findById(replyId);
    if (!reply) {
      return { success: false, error: 'Reply not found' };
    }
    
    // Check if user already liked the reply
    const existingLikeIndex = reply.likes.findIndex((like: { user: string }) => String(like.user) === userId);
    
    if (existingLikeIndex > -1) {
      // Unlike the reply
      reply.likes.splice(existingLikeIndex, 1);
    } else {
      // Like the reply
      reply.likes.push({ user: userId, createdAt: new Date() });
    }
    
    await reply.save();
    
    return { 
      success: true, 
      liked: existingLikeIndex === -1,
      likeCount: reply.likes.length
    };
  } catch (error) {
    console.error('Error toggling reply like:', error);
    return { success: false, error: 'Failed to toggle like' };
  }
}

// Delete a forum post (only by author or admin)
export async function deleteForumPost(postId: string) {
  try {
    await dbConnect();
    const userId = await getCurrentUser();
    
    const post = await ForumPost.findById(postId).populate('author');
    if (!post) {
      return { success: false, error: 'Post not found' };
    }
    
    // Check if user is the author or admin
    const user = await User.findById(userId);
    if (String(post.author._id) !== userId && user?.role !== 'admin') {
      return { success: false, error: 'Unauthorized to delete this post' };
    }
    
    // Delete all replies first
    await ForumReply.deleteMany({ post: postId });
    
    // Delete the post
    await ForumPost.findByIdAndDelete(postId);
    
    return { success: true, message: 'Post deleted successfully' };
  } catch (error) {
    console.error('Error deleting forum post:', error);
    return { success: false, error: 'Failed to delete post' };
  }
}

// Get forum statistics
export async function getForumStats() {
  try {
    await dbConnect();
    
    const [totalPosts, totalReplies, totalUsers] = await Promise.all([
      ForumPost.countDocuments(),
      ForumReply.countDocuments(),
      User.countDocuments({ role: { $in: ['student', 'alumni'] } })
    ]);
    
    // Get most active categories
    const categoryStats = await ForumPost.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);
    
    return {
      success: true,
      stats: {
        totalPosts,
        totalReplies,
        totalUsers,
        categories: categoryStats
      }
    };
  } catch (error) {
    console.error('Error fetching forum stats:', error);
    return { success: false, error: 'Failed to fetch forum statistics' };
  }
}
