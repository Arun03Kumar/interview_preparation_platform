const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  question: String,

  options: [String],

  correctAnswer: Number,

  difficulty: {
    type: String,
    enum: ["easy", "medium", "hard"],
  },
});

module.exports = mongoose.model("Question", questionSchema);
