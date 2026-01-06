import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  serNo: {
    type: Number,
    required: true
  },
  company: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  tags: {
    type: [String],
    default: []
  },
  employee: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    required: true,
    enum: ['Contacted', 'Not Contacted', 'Follow up', 'Converted', 'Lost'],
    default: 'Not Contacted'
  },
  profileImage: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

export default mongoose.model('Lead', leadSchema);

