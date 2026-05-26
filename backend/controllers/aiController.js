const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const mockInterview = async (req, res) => {
  try {
    const { message } = req.body;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
You are a professional software engineering mock interviewer.

Tasks:
- Ask DSA questions
- Ask React questions
- Ask Node.js questions
- Conduct HR interviews
- Evaluate answers
- Give feedback professionally

User:
${message}
`;

    const result = await model.generateContent(prompt);

    const response = await result.response;

    const text = response.text();

    res.json({
      reply: text,
    });
  } catch (error) {
    console.log("Gemini Error:", error);

    res.status(500).json({
      message: "AI request failed",
    });
  }
};

module.exports = {
  mockInterview,
};
