const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,  // ✅ Capital S
    required: true,
    trim: true
  },
  author: {
    type: String,  // ✅ Capital S
    required: true
  },
  price: {
    type: Number,  // ✅ Capital N
    required: true,
    min: 0
  },
  description: {
    type: String,  // ✅ Capital S
    default: ''
  },
  category: {
    type: String,  // ✅ Capital S
    enum: ['Fiction', 'Non-Fiction', 'Science', 'Technology', 'Biography', 'History'],
    default: 'Fiction'
  },
  publishedYear: {
    type: Number   // ✅ Capital N
  },
  isbn: {
    type: String,  // ✅ Capital S
    unique: true
  },
  stock: {
    type: Number,  // ✅ Capital N
    default: 0,
    min: 0
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Book', bookSchema);