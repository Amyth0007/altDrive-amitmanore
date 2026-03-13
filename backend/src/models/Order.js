import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true,
    unique: true,
    default: () => 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase()
  },
  userId: { 
    type: String, 
    required: true 
  },
  productIds: [{ 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product' 
  }],
  totalAmount: { 
    type: Number, 
    required: true,
    default: 0
  }
}, {
  timestamps: true,
  toJSON: {
    transform: (doc, ret) => {
      ret.id = ret._id;
      delete ret._id;
      delete ret.__v;
    }
  }
});

const Order = mongoose.model('Order', orderSchema);
export default Order;
