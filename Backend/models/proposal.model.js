import mongoose from "mongoose";

const proposalSchema = new mongoose.Schema({
  rfp: { type: mongoose.Schema.Types.ObjectId, ref: "RFP" },
  vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor" },
  rawEmail: String,
  parsedData: Object,
  score: Number,
  summary: String
}, { timestamps: true });

export default mongoose.model("Proposal", proposalSchema);
