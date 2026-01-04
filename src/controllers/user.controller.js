
import User from "../models/User.model.js";

export const getMyProfile = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};


export const updateProfile = async (req, res) => {
  try {
    const { username, email, phone } = req.body;

    if (!username && !email && !phone) {
      return res.status(400).json({
        message: "Nothing to update",
      });
    }

    // Check email duplication
    if (email) {
      const emailExists = await User.findOne({
        email,
        _id: { $ne: req.user._id },
      });
      if (emailExists) {
        return res.status(400).json({
          message: "Email already in use",
        });
      }
    }

    // Check phone duplication
    if (phone) {
      const phoneExists = await User.findOne({
        phone,
        _id: { $ne: req.user._id },
      });
      if (phoneExists) {
        return res.status(400).json({
          message: "Phone number already in use",
        });
      }
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { username, email, phone },
      { new: true }
    ).select("-password");

    return res.status(200).json({
      message: "Profile updated successfully",
      user: updatedUser,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};


export const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({
        message: "Old and new password are required",
      });
    }

    const user = await User.findById(req.user._id);

    const isMatch = await user.matchPassword(oldPassword);
    if (!isMatch) {
      return res.status(401).json({
        message: "Old password is incorrect",
      });
    }

    user.password = newPassword;
    await user.save();

    return res.status(200).json({
      message: "Password changed successfully",
    });

  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
