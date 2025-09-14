import mongoose, { Mongoose } from 'mongoose';

const farmSchema = new mongoose.Schema({
    farmer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Farmer",
        required: true
  },
  location: {
    type: String,
    required: true,
  },
  size: {
    type: String, 
  },
  soilType: {
    type: String,
  },
}, { timestamps: true });

export const Farm = mongoose.model('Farm',farmSchema)