import mongoose from 'mongoose';

const startupSchema = new mongoose.Schema(
  {
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    startupName: { type: String, required: true, trim: true },
    tagline: { type: String, default: '' },
    founderName: { type: String, default: '' },
    industry: { type: String, required: true },
    stage: { type: String, required: true },
    problemStatement: { type: String, default: '' },
    solution: { type: String, default: '' },
    businessModel: { type: String, default: '' },
    fundingRequired: { type: Number, default: 0 },
    fundingRaised: { type: Number, default: 0 },
    location: { type: String, default: '' },
    website: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    description: { type: String, default: '' },
    teamSize: { type: Number, default: 1 },
    foundedYear: { type: Number, default: () => new Date().getFullYear() },
    logo: { type: String, default: '' },
    pitchDeck: { type: String, default: '' },
    images: { type: [String], default: [] },
    tags: { type: [String], default: [] },
    status: { type: String, default: 'Looking for Investors' },
    views: { type: Number, default: 0 },
    bookmarksCount: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        if (ret.ownerId && typeof ret.ownerId === 'object' && ret.ownerId._id) {
          ret.ownerId = ret.ownerId._id.toString();
        } else if (ret.ownerId) {
          ret.ownerId = ret.ownerId.toString();
        }
        return ret;
      },
    },
  }
);

export default mongoose.model('Startup', startupSchema);
