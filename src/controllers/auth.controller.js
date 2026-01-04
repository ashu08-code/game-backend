import User from "../models/User.model.js";
import { generateToken } from "../utils/jwt.js";
import crypto from "crypto";

// REGISTER

export const registerUser = async (req, res) => {
  try {
    const { username, email, phone, password, referralCode } = req.body;

    // 1️⃣ Basic validation
    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required",
      });
    }

    if (!email && !phone) {
      return res.status(400).json({
        message: "Email or phone is required",
      });
    }

    // 2️⃣ Check email duplication
    if (email) {
      const emailExists = await User.findOne({ email });
      if (emailExists) {
        return res.status(400).json({
          message: "Email already registered",
        });
      }
    }

    // 3️⃣ Check phone duplication
    if (phone) {
      const phoneExists = await User.findOne({ phone });
      if (phoneExists) {
        return res.status(400).json({
          message: "Phone number already registered",
        });
      }
    }

    // 4️⃣ Referral handling
    let referredUser = null;
    if (referralCode) {
      referredUser = await User.findOne({ referralCode });
      if (!referredUser) {
        return res.status(400).json({
          message: "Invalid referral code",
        });
      }
    }

    // 5️⃣ Create user
    const user = await User.create({
      username,
      email,
      phone,
      password,
      referralCode: crypto.randomBytes(4).toString("hex"),
      referredBy: referredUser?._id,
    });

    // 6️⃣ Reward referral
    if (referredUser) {
      referredUser.coins += 50;
      user.coins += 50;
      await referredUser.save();
      await user.save();
    }

    // 7️⃣ Success response
    return res.status(201).json({
      token: generateToken(user._id, user.role),
      user,
    });

  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};


export const loginUser = async (req, res) => {
  try {
    const { email, phone, password } = req.body;

    // 1️⃣ Validation
    if (!password) {
      return res.status(400).json({
        message: "Password is required",
      });
    }

    if (!email && !phone) {
      return res.status(400).json({
        message: "Email or phone is required",
      });
    }

    // 2️⃣ Build safe query
    const query = [];
    if (email) query.push({ email });
    if (phone) query.push({ phone });

    const user = await User.findOne({ $or: query });

    // 3️⃣ User not found
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // 4️⃣ Password mismatch
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        message: "Incorrect password",
      });
    }

    // 5️⃣ Success
    return res.status(200).json({
      token: generateToken(user._id, user.role),
      user,
    });

  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};


