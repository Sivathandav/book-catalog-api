const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 300 },
  author: { type: String, required: true, trim: true },
  genre: { type: String, trim: true, default: '' },
  price: { type: Number, default: 0 },
  inStock: { type: Boolean, default: true },
  description: { type: String, default: '' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // optional: who created it
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);
