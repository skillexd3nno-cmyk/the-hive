// models/Quiz.js
import mongoose from "mongoose";

const QuestionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: { type: [String], required: true },
  answer: { type: String, required: true } // correct answer (server-only)
});

const QuizSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  questions: [QuestionSchema],
  passThreshold: { type: Number } // optional absolute number required to pass
}, { timestamps: true });

export default mongoose.model("Quiz", QuizSchema);
