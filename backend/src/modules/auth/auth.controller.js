import { createUserService } from "../users/user.service.js";
import { googleSignInService } from "./auth.service.js";

export const googleSignIn = async (req, res) => {
  try {
    const { idToken, userType } = req.body;

    const firebaseResult = await googleSignInService(idToken);

    const result = await createUserService({
      email: firebaseResult.user.email ?? "",
      username: firebaseResult.user.name ?? "",
      profileImage: firebaseResult.user.picture ?? "",
      userType,
    });

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Google sign-in error:", error);
    res.status(401).json({
      success: false,
      message: error.message || "Invalid Google token",
    });
  }
};
