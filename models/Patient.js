import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
  {
    pnum: {
      type: String,
      unique: [true, "Pateint number mush be unique"],
    },
    name: {
      type: String,
      required: [true, "Patient Name must be given"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Patient Phone must be given"],
    },
    age: Number,
  },
  { timestamps: true },
);

export default mongoose.models.Patient || mongoose.model("Patient", patientSchema)