// src/DB/models/User.model.js
import mongoose from 'mongoose';

export const userGender = {
  male: 'male',
  female: 'female'
};

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 10
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  gender: {
    type: String,
    enum: [userGender.male, userGender.female],
    required: true,
    default: userGender.male
  },
  age: {
    type: Number,
    min: 16,
    max: 80
  },
  phone: {
    type: String,
    trim: true
  },
  confirmed: {
    type: Boolean,
    default: false
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  otp: String,
  isDeleted: {
    type: Boolean,
    default: false
  },
  deletedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

export const User = mongoose.model('User', userSchema);
export const UserModel = User;
export default User;
