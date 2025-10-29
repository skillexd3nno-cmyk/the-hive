// models/Project.js
import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    createdBy: { type: String, required: true }, // could be userId
  },
  { timestamps: true }
);

const Project = mongoose.model("Project", ProjectSchema);

export default Project;