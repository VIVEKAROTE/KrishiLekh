import mongoose from 'mongoose'

const transactionSchema = new mongoose.Schema({
    farmer:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Farmer",
        required: true,
    },
    crop:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Farmer",
        required: true,
    },
    date: {
    type: Date,
    default: Date.now,
  },
  quantity: {
    type: String, 
  },
  price: {
    type: Number,
  },

},{timestamps: true})

export const Transaction = mongoose.model('Transaction',transactionSchema) 