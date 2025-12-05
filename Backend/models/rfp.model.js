import mongoose from "mongoose";

const rfpSchema = new mongoose.Schema({
  title: String,
  description: String,
  structuredData: Object,
  vendors: [{ type: mongoose.Schema.Types.ObjectId, ref: "Vendor" }]
}, { timestamps: true });

export default mongoose.model("RFP", rfpSchema);
