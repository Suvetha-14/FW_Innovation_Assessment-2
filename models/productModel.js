const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please enter product name'],
    },
    price: {
      type: Number,
      required: [true, 'Please enter product price'],
    },
    description: {
      type: String,
      default: 'No description provided',
    },
    category: {
      type: String,
      default: 'General',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
