import mongoose from 'mongoose';

const requestSchema = new mongoose.Schema(
  {
    investorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    startupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Startup', required: true },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    investorName: { type: String, required: true },
    investorCompany: { type: String, default: '' },
    investmentRange: { type: String, default: '' },
    message: { type: String, default: '' },
    status: { type: String, enum: ['Pending', 'Accepted', 'Declined'], default: 'Pending' },
    date: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        ret.investorId = ret.investorId.toString();
        ret.startupId = ret.startupId.toString();
        ret.ownerId = ret.ownerId.toString();
        return ret;
      },
    },
  }
);

export default mongoose.model('Request', requestSchema);
