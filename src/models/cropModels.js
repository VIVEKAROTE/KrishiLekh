import mongoose from 'mongoose'

const cropSchema = new mongoose.Schema({
  farm: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Farm",
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  season: {
    type: String,
  },
  plantedDate: {
    type: Date,
  },
  harvestDate: {
    type: Date,
  },
},{timestamps:true})

export const Crop = mongoose.model('Crop',cropSchema)