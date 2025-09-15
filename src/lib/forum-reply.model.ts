import mongoose from 'mongoose';

const forumReplySchema = new mongoose.Schema({
  content: {
    type: String,
    required: true,
    maxlength: 5000
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ForumPost',
    required: true
  },
  parentReply: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ForumReply',
    default: null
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
  isEdited: {
    type: Boolean,
    default: false
  },
  editedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Index for better query performance
forumReplySchema.index({ post: 1, createdAt: 1 });
forumReplySchema.index({ author: 1 });

// Virtual for like count
forumReplySchema.virtual('likeCount').get(function() {
  return this.likes ? this.likes.length : 0;
});

// Update editedAt when content is modified
forumReplySchema.pre('save', function(next) {
  if (this.isModified('content') && !this.isNew) {
    this.isEdited = true;
    this.editedAt = new Date();
  }
  next();
});

export const ForumReply = mongoose.models.ForumReply || mongoose.model('ForumReply', forumReplySchema);
