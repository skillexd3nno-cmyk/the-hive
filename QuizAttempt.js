// models/QuizAttempt.js
import mongoose from "mongoose";

const QuizAttemptSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  quizId: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz", required: true },
  score: { type: Number, required: true },
  totalQuestions: { type: Number, required: true },
  passed: { type: Boolean, required: true },
  results: { type: Array, default: [] }, // per-question breakdown
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("QuizAttempt", QuizAttemptSchema);
