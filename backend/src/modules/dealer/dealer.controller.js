import { dealerService } from "./dealer.service.js";

export const dealerController = {
  updateProfile: async (req, res) => {
    try {
      const userId = req.user.id;
      const updateData = req.body;

      const validationError = validateUpdateData(updateData);
      if (validationError) {
        return res.status(400).json({
          success: false,
          message: validationError,
        });
      }

      const updatedDealer = await dealerService.updateDealerProfile(
        userId,
        updateData
      );

      res.status(200).json({
        success: true,
        message: "Dealer profile updated successfully",
        data: updatedDealer,
      });
    } catch (error) {
      if (error.message === "User not found") {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      if (error.message === "No valid fields to update") {
        return res.status(400).json({
          success: false,
          message: error.message,
        });
      }
      if (error.message === "Dealer profile not found") {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }

      console.error("Error updating dealer profile:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  getProfile: async (req, res) => {
    try {
      const userId = req.user.id;
      const dealer = await dealerService.getDealerProfile(userId);

      res.status(200).json({
        success: true,
        data: dealer,
      });
    } catch (error) {
      if (error.message === "Dealer profile not found") {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }

      console.error("Error fetching dealer profile:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },
};

function validateUpdateData(data) {
  if (data.businessName && typeof data.businessName !== "string") {
    return "Business name must be a string";
  }
  if (
    data.establishedYear &&
    (data.establishedYear < 1800 ||
      data.establishedYear > new Date().getFullYear())
  ) {
    return "Invalid established year";
  }
  if (data.pincode && !/^\d{6}$/.test(data.pincode)) {
    return "Pincode must be 6 digits";
  }
  if (data.website && !isValidUrl(data.website)) {
    return "Invalid website URL";
  }
  return null;
}

function isValidUrl(string) {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
}
