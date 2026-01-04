import Battle from "../models/Battle.model.js";
import User from "../models/User.model.js";

export const getAvailableBattles = async (req, res) => {
  try {
    const battles = await Battle.find({ status: "waiting" })
      .select("-questions")
      .sort({ createdAt: -1 });

    return res.status(200).json(battles);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch battles",
    });
  }
};


export const joinBattle = async (req, res) => {
  try {
    const battle = await Battle.findById(req.params.id);

    if (!battle || battle.status !== "waiting") {
      return res.status(400).json({
        message: "Battle not available",
      });
    }

    // Prevent duplicate join
    if (battle.players.find(p => p.user.equals(req.user._id))) {
      return res.status(400).json({
        message: "Already joined this battle",
      });
    }

    const user = await User.findById(req.user._id);

    if (user.coins < battle.entryFee) {
      return res.status(400).json({
        message: "Insufficient coins",
      });
    }

    user.coins -= battle.entryFee;
    await user.save();

    battle.players.push({ user: user._id });

    // Start battle when 2 players join
    if (battle.players.length === 2) {
      battle.status = "active";
      battle.startedAt = new Date();
    }

    await battle.save();

    return res.status(200).json({
      message: "Joined battle successfully",
      battle,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Join battle failed",
    });
  }
};

export const getBattleQuestions = async (req, res) => {
  try {
    const battle = await Battle.findById(req.params.id).populate({
      path: "questions",
      select: "-correctAnswer",
    });

    if (!battle || battle.status !== "active") {
      return res.status(400).json({
        message: "Battle not active",
      });
    }

    return res.status(200).json({
      questions: battle.questions,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch questions",
    });
  }
};
