import mongoose from 'mongoose';

const connectionSchema = new mongoose.Schema({
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  receiver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected'],
    default: 'pending'
  },
  message: {
    type: String,
    maxlength: 500
  }
}, {
  timestamps: true
});

// Prevent duplicate connection requests
connectionSchema.index({ sender: 1, receiver: 1 }, { unique: true });

export const Connection = mongoose.models.Connection || mongoose.model('Connection', connectionSchema);

export interface IConnection {
  _id: string;
  sender: string;
  receiver: string;
  status: 'pending' | 'accepted' | 'rejected';
  message?: string;
  createdAt: Date;
  updatedAt: Date;
}
