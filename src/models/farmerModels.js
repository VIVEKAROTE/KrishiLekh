import mongoose from "mongoose";

const farmerSchema = new mongoose.Schema(
    {
        farmeerId:{
            type: String,
            required: true,
            unique: true,
        },
        name:{
            type: String,
            required: true,
        },
        phone:{
             type: String,
            required: true,
            unique: true,
        },
        address:{
            type: String
        }
    },{timestamps: true}
)

export const Farmer = mongoose.model('Farmer',farmerSchema)