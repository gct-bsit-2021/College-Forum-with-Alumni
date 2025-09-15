import mongoose from 'mongoose';

const forumPostSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  content: {
    type: String,
    required: true,
    maxlength: 10000
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    enum: ['Career', 'Academic', 'Social', 'General'],
    default: 'General'
  },
  tags: [{
    type: String,
    trim: true
  }],
  isSticky: {
    type: Boolean,
    default: false
  },
  isLocked: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  },
  likes: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  replies: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ForumReply'
  }],
  lastActivity: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for better search performance
forumPostSchema.index({ title: 'text', content: 'text', tags: 'text' });
forumPostSchema.index({ category: 1, createdAt: -1 });
forumPostSchema.index({ lastActivity: -1 });

// Virtual for reply count
forumPostSchema.virtual('replyCount', {
  ref: 'ForumReply',
  localField: '_id',
  foreignField: 'post',
  count: true
});

// Virtual for like count
forumPostSchema.virtual('likeCount').get(function() {
  return this.likes ? this.likes.length : 0;
});

// Update lastActivity when replies are added
forumPostSchema.pre('save', function(next) {
  if (this.isModified('replies')) {
    this.lastActivity = new Date();
  }
  next();
});

export const ForumPost = mongoose.models.ForumPost || mongoose.model('ForumPost', forumPostSchema);
