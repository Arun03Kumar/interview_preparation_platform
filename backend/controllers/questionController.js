const Question = require("../models/Question");
const User = require("../models/User");

const getQuestions = async (req, res) => {
  try {
    const questions = await Question.find();

    res.json(questions);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const submitAnswer = async (req, res) => {
  try {
    const { questionId, selectedAnswer } = req.body;

    const question = await Question.findById(questionId);

    if (!question) {
      return res.status(404).json({
        message: "Question not found",
      });
    }

    const isCorrect = question.correctAnswer === selectedAnswer;

    const user = await User.findById(req.user.id);

    // prevent duplicate solving
    const alreadySolved = user.solvedQuestions.includes(questionId);

    if (isCorrect && !alreadySolved) {
      user.score += 10;

      user.solvedQuestions.push(questionId);

      await user.save();
    }

    res.json({
      correct: isCorrect,
      score: user.score,
      alreadySolved,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getQuestions,
  submitAnswer,
};
