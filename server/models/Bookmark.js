import mongoose from 'mongoose';

const bookmarkSchema = new mongoose.Schema(
  {
    investorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    startupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Startup', required: true },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        ret.investorId = ret.investorId.toString();
        ret.startupId = ret.startupId.toString();
        return ret;
      },
    },
  }
);

bookmarkSchema.index({ investorId: 1, startupId: 1 }, { unique: true });

export default mongoose.model('Bookmark', bookmarkSchema);
