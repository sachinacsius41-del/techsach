import mongoose from 'mongoose';
const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
  phone: { type: String, trim: true, maxlength: 30, default: '' },
  service: { type: String, trim: true, maxlength: 120, default: '' },
  message: { type: String, required: true, trim: true, maxlength: 5000 },
  status: { type: String, enum: ['new', 'pending', 'replied', 'resolved'], default: 'new' },
  adminNote: { type: String, trim: true, maxlength: 3000, default: '' }
}, { timestamps: true });
contactSchema.index({ createdAt: -1, status: 1 });
export default mongoose.model('Contact', contactSchema);
