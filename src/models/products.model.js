const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required.'],
      trim: true,
      index: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required.'],
      min: [0, 'Price cannot be negative.'],
      index: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required.'],
      trim: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    versionKey: false,
  }
);

productSchema.index({ price: 1, name: 1 });

module.exports =
  mongoose.models.Product || mongoose.model('Product', productSchema);