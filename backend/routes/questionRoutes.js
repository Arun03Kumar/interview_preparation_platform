const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getQuestions,
  submitAnswer,
} = require("../controllers/questionController");

router.get("/", authMiddleware, getQuestions);

router.post("/submit", authMiddleware, submitAnswer);

module.exports = router;
