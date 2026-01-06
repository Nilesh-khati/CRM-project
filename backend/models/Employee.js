import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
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
  position: {
    type: Number,
    default: 0
  },
  numberOfLeads: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    required: true,
    enum: ['Active', 'Inactive', 'On Leave'],
    default: 'Active'
  },
  profileImage: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

export default mongoose.model('Employee', employeeSchema);

