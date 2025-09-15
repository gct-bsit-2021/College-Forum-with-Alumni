import mongoose, { Document, Model, Schema } from 'mongoose';
import bcrypt from 'bcrypt';

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: 'student' | 'alumni' | 'admin';
    createdAt: Date;
    updatedAt: Date;
    profile?: {
        bio?: string;
        phone?: string;
        location?: string;
        linkedin?: string;
        github?: string;
        website?: string;
        skills?: string[];
        education?: {
            institution: string;
            degree: string;
            year: string;
        }[];
        experience?: {
            company: string;
            position: string;
            duration: string;
            description: string;
        }[];
    };
    comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        role: { type: String, enum: ['student', 'alumni', 'admin'], default: 'student' },
        profile: {
            bio: { type: String, default: '' },
            phone: { type: String, default: '' },
            location: { type: String, default: '' },
            linkedin: { type: String, default: '' },
            github: { type: String, default: '' },
            website: { type: String, default: '' },
            skills: [{ type: String }],
            education: [{
                institution: { type: String, required: true },
                degree: { type: String, required: true },
                year: { type: String, required: true }
            }],
            experience: [{
                company: { type: String, required: true },
                position: { type: String, required: true },
                duration: { type: String, required: true },
                description: { type: String, required: true }
            }]
        }
    },
    { timestamps: true }
);

UserSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

UserSchema.methods.comparePassword = async function (candidatePassword: string) {
    return bcrypt.compare(candidatePassword, this.password);
};

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User; 