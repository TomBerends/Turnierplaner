const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      unique: true,
      required: true,
    },
    name: {
      type: String,
      unique: true,
      required: true,
    },
    image: {
      data: Buffer,
      contentType: String,
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  {
    timestamps: true,
  },
);

teamSchema.virtual('logo').get(function avatar() {
  if (this.image && this.image.data) {
    return `data:${this.image.contentType};base64,${this.image.data.toString(
      'base64',
    )}`;
  }
  return 'https://placehold.co/300x200';
});

module.exports = mongoose.model('Team', teamSchema);
