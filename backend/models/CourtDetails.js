import mongoose from "mongoose";

const courtDetailsSchema = new mongoose.Schema({
    courtId: { type: mongoose.Schema.Types.ObjectId, ref: "Court", required: true,unique: true},
    officers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User"}],
    readers: [ {type: mongoose.Schema.Types.ObjectId,ref: "User"}],
    documentsSigned: {type: Number,default: 0}
  },{ timestamps: true }
);

const CourtDetails = mongoose.model("CourtDetails", courtDetailsSchema);
export default CourtDetails;
