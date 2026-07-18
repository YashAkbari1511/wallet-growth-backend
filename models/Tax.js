const mongoose = require('mongoose');

const taxSchema = new mongoose.Schema({
  title: { type: String, required: true },
  amount: { type: Number, required: true }
}, { timestamps: true });

taxSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  }
});

module.exports = mongoose.model('Tax', taxSchema);
