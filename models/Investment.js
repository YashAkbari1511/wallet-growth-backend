const mongoose = require('mongoose');

const investmentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  investedAmount: { type: Number, required: true },
  returnAmount: { type: Number, required: true },
  profit: { type: Number }, // Calculated automatically
  date: { type: Date, required: true }
}, { timestamps: true });

investmentSchema.pre('save', async function () {
  this.profit = (this.returnAmount || 0) - (this.investedAmount || 0);
});

investmentSchema.pre('findOneAndUpdate', async function () {
  const update = this.getUpdate();
  if (update.returnAmount !== undefined || update.investedAmount !== undefined) {
    const returnAmount = update.returnAmount !== undefined ? update.returnAmount : 0;
    const investedAmount = update.investedAmount !== undefined ? update.investedAmount : 0;
    update.profit = returnAmount - investedAmount;
  }
});

investmentSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  }
});

module.exports = mongoose.model('Investment', investmentSchema);
