const express = require("express");

const router = express.Router();

const { mockInterview } = require("../controllers/aiController");

router.post("/mock-interview", mockInterview);

module.exports = router;
