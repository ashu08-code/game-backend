import Battle from "../models/Battle.model.js";
import Question from "../models/Question.model.js";

export const createBattleByAdmin = async (req, res) => {
  try {
    const {
      title,
      technology,
      difficulty,
      questionCount,
      entryFee,
      winReward,
    } = req.body;

    if (
      !title ||
      !technology ||
      !questionCount ||
      !entryFee ||
      !winReward
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // 🔹 Fetch random questions from selected tech
    const questions = await Question.aggregate([
      {
        $match: {
          category: technology,
          difficulty: difficulty || "easy",
        },
      },
      { $sample: { size: Number(questionCount) } },
    ]);

    if (questions.length < questionCount) {
      return res.status(400).json({
        message: "Not enough questions available",
      });
    }

    const battle = await Battle.create({
      title,
      technology,
      difficulty,
      questionCount,
      entryFee,
      winReward,
      questions: questions.map(q => q._id),
      createdBy: req.user._id,
    });

    return res.status(201).json({
      message: "Battle created successfully",
      battle,
    });
  } catch (error) {
    console.error("Create Battle Error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
