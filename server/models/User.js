import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['entrepreneur', 'investor'], required: true },
    avatar: { type: String, default: '' },
    bio: { type: String, default: '' },
    location: { type: String, default: '' },
    website: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    experience: { type: String, default: '' },
    skills: { type: [String], default: [] },
    badges: { type: [String], default: [] },
    status: { type: String, default: '' },
    company: { type: String, default: '' },
    investmentRange: { type: String, default: '' },
    interestedIndustries: { type: [String], default: [] },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        delete ret.password;
        return ret;
      },
    },
  }
);

export default mongoose.model('User', userSchema);
