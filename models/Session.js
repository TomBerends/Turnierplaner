import mongoose from 'mongoose';

const sessionSchema = new mongoose.Schema(
  {
    _id: String,
    expires: {
      type: Date,
      required: true,
    },
    session: {
      type: String,
      required: true,
    },
    user: {
      type: String,
      sparse: true,
    },
  },
  {
    timestamps: true,
  },
);

// Remove outdated sessions
sessionSchema.index({ expires: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model('Session', sessionSchema);
