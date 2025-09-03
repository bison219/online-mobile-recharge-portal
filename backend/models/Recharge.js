const mongoose = require('mongoose');
const rechargeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  phone: { type: String, required: true },
  operator: { type: String, enum: ['Jio','Airtel','VI','BSNL'], required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['SUCCESS','FAILED','PENDING'], default: 'SUCCESS' },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Recharge', rechargeSchema);
