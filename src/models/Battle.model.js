import mongoose from "mongoose";

const battleSchema = new mongoose.Schema(
  {
    // Created by admin
    title: {
      type: String,
      required: true,
    },

    technology: {
      type: String, // JS, JAVA, REACT
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "easy",
    },

    questionCount: {
      type: Number,
      required: true,
    },

    entryFee: {
      type: Number,
      required: true,
    },

    winReward: {
      type: Number,
      required: true,
    },

    questions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question",
      },
    ],

    players: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        score: {
          type: Number,
          default: 0,
        },
      },
    ],

    status: {
      type: String,
      enum: ["waiting", "active", "completed"],
      default: "waiting",
    },

    winner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
    },

    startedAt: Date,
    endedAt: Date,
  },
  { timestamps: true }
);

export default mongoose.model("Battle", battleSchema);
