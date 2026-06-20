import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  brand: { type: String, required: true },
  description: String
}, { timestamps: true });


export default mongoose.models.Product || mongoose.model("Product", ProductSchema);