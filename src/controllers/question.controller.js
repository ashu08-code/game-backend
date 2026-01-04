import Question from "../models/Question.model.js";

/**
 * ADMIN — Create Question
 */
export const createQuestion = async (req, res) => {
  try {
    const { question, options, correctAnswer, category, difficulty } = req.body;

    // Basic validation
    if (
      !question ||
      !options ||
      options.length !== 4 ||
      correctAnswer === undefined ||
      !category
    ) {
      return res.status(400).json({
        message: "All fields are required (4 options mandatory)",
      });
    }

    if (correctAnswer < 0 || correctAnswer > 3) {
      return res.status(400).json({
        message: "Correct answer must be between 0 and 3",
      });
    }

    const newQuestion = await Question.create({
      question,
      options,
      correctAnswer,
      category,
      difficulty: difficulty || "easy",
      createdBy: req.user._id,
    });

    return res.status(201).json({
      message: "Question created successfully",
      question: newQuestion,
    });
  } catch (error) {
    console.error("Create Question Error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

/**
 * USER — Get Questions (Practice / Preview)
 */
export const getQuestions = async (req, res) => {
  try {
    const { category, difficulty, limit = 10 } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;

    const questions = await Question.find(filter)
      .limit(Number(limit))
      .select("-correctAnswer");

    return res.status(200).json(questions);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch questions",
    });
  }
};

/**
 * ADMIN — Update Question
 */
export const updateQuestion = async (req, res) => {
  try {
    const updated = await Question.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        message: "Question not found",
      });
    }

    return res.status(200).json({
      message: "Question updated",
      question: updated,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update question",
    });
  }
};

/**
 * ADMIN — Delete Question
 */
export const deleteQuestion = async (req, res) => {
  try {
    const deleted = await Question.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        message: "Question not found",
      });
    }

    return res.status(200).json({
      message: "Question deleted",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete question",
    });
  }
};
