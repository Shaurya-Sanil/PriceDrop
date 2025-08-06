import mongoose from 'mongoose';

const siteLikeSchema = new mongoose.Schema({
  likeCount: { type: Number, default: 0 },
}, { timestamps: true });

const SiteLike = mongoose.models.SiteLike || mongoose.model('SiteLike', siteLikeSchema);

export default SiteLike;