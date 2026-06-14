import { userRepository } from "../users/user.repository.js";
import { dealerRepository } from "./dealer.repository.js";

export const dealerService = {
  updateDealerProfile: async (userId, updateData) => {
    const user = await userRepository.findUserById(userId);

    if (!user) {
      throw new Error("User not found");
    }

    const sanitizedData = {
      businessName: updateData.businessName,
      address: updateData.address,
      city: updateData.city,
      state: updateData.state,
      pincode: updateData.pincode,
      website:
        updateData.website && updateData.website.trim() !== ""
          ? updateData.website
          : null,
      establishedYear:
        updateData.establishedYear && updateData.establishedYear !== ""
          ? parseInt(updateData.establishedYear)
          : null,
    };

    const dealerExists = await dealerRepository.checkDealerExists(userId);

    if (!dealerExists) {
      const newDealerData = {
        userId: userId,
        businessName: sanitizedData.businessName,
        address: sanitizedData.address,
        city: sanitizedData.city,
        state: sanitizedData.state,
        pincode: sanitizedData.pincode,
        website: sanitizedData.website,
        establishedYear: sanitizedData.establishedYear,
      };

      const newDealer = await dealerRepository.createDealer(newDealerData);
      return newDealer;
    }

    const allowedUpdates = {
      businessName: sanitizedData.businessName,
      address: sanitizedData.address,
      city: sanitizedData.city,
      state: sanitizedData.state,
      pincode: sanitizedData.pincode,
      website: sanitizedData.website,
      establishedYear: sanitizedData.establishedYear,
    };

    Object.keys(allowedUpdates).forEach((key) => {
      if (allowedUpdates[key] === undefined) {
        delete allowedUpdates[key];
      }
    });

    if (Object.keys(allowedUpdates).length === 0) {
      throw new Error("No valid fields to update");
    }

    const updatedDealer = await dealerRepository.updateDealerByUserId(
      userId,
      allowedUpdates
    );

    return updatedDealer;
  },

  getDealerProfile: async (userId) => {
    const dealer = await dealerRepository.findDealerByUserId(userId);

    if (!dealer) {
      throw new Error("Dealer profile not found");
    }

    return dealer;
  },
};
