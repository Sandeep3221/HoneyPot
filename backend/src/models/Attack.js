import mongoose from 'mongoose';

const attackSchema = new mongoose.Schema({
  ip: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    default: 'Unknown',
  },
  city: {
    type: String,
    default: 'Unknown',
  },
  route: {
    type: String,
    required: true,
  },
  method: {
    type: String,
    required: true,
  },
  userAgent: {
    type: String,
    required: true,
  },
  browser: {
    type: String,
    default: 'Unknown',
  },
  os: {
    type: String,
    default: 'Unknown',
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const Attack = mongoose.model('Attack', attackSchema);


export default Attack;
