// controllers/settingController.js
import bcrypt from "bcrypt";
import User from "../models/User.js";

export const updatePassword = async (req, res) => {
  try {
    // Support multiple token payload shapes
    const userId = req.user?.id || req.user?._id || req.user?.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized: no user in token" });
    }

    const { currentPassword, newPassword } = req.body;
    if (!newPassword) {
      return res.status(400).json({ success: false, message: "newPassword is required" });
    }

    // optional: server-side strength check
    if (newPassword.length < 8) {
      return res.status(400).json({ success: false, message: "Password must be at least 8 characters" });
    }

    // Fetch user (if password field is select:false in schema, include it)
    const user = await User.findById(userId).select("+password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // If currentPassword provided, verify it. If not provided, allow update (admin / first set)
    if (currentPassword) {
      const match = await bcrypt.compare(currentPassword, user.password);
      if (!match) {
        return res.status(400).json({ success: false, message: "Current password is incorrect" });
      }
    }

    // Hash and save
    const hashed = await bcrypt.hash(newPassword, 10);
    user.password = hashed;
    await user.save();

    return res.json({ success: true, message: "Password updated successfully" });
  } catch (err) {
    console.error("updatePassword error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
