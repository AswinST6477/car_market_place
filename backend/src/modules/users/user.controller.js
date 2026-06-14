import { getCurrentUser } from "./user.service.js";

export const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await getCurrentUser(userId);

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    if (error.message === "User not found") {
      return res.status(404).json({ message: error.message });
    }
    if (error.message === "User is blocked") {
      return res.status(403).json({ message: error.message });
    }
    res.status(500).json({ message: "Internal server error" });
  }
};
