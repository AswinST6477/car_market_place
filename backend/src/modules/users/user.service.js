import { eq } from "drizzle-orm";
import {
  DEFAULT_ADMIN_ID,
  DEFAULT_CUSTOMER_ID,
  DEFAULT_DEALER_ID,
  verificationStatuses,
} from "../../constants/constants.js";
import { db } from "../../db/index.js";
import { dealers } from "../../db/schemas/dealers.js";
import { users } from "../../db/schemas/users.js";
import { createUser, userRepository } from "./user.repository.js";
import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET || "something_secret";

const createDefaultDealerProfile = async (userId) => {
  const payload = {
    userId,
    businessName: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    rating: "",
    totalReviews: "",
    isApproved: "",
    verificationStatus: verificationStatuses.PENDING,
    website: null,
    establishedYear: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const dealerResult = await db.insert(dealers).values(payload).returning();
  return dealerResult[0] || null;
};

export const createUserService = async (payload) => {
  const { email, username, avatar, userType } = payload;

  if (!email || !username) {
    throw new Error("email and fullname are required");
  }

  const existingUser = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  let dealerDetails = null;
  if (existingUser.length > 0) {
    let user = existingUser[0];

    if (user.userTypeId === DEFAULT_DEALER_ID || userType === "dealer") {
      const existingDealer = await db
        .select()
        .from(dealers)
        .where(eq(dealers.userId, user.id))
        .limit(1);

      dealerDetails = existingDealer[0] || null;

      if (!dealerDetails) {
        dealerDetails = await createDefaultDealerProfile(user.id);
      }
    }

    const token = jwt.sign({ email }, process.env.JWT_SECRET, {
      expiresIn: "30d",
    });

    return {
      user: {
        ...user,
        dealerProfile: dealerDetails,
      },
      token,
    };
  }

  const userTypeId =
    userType === "admin"
      ? DEFAULT_ADMIN_ID
      : userType === "customer"
      ? DEFAULT_CUSTOMER_ID
      : userType === "shop"
      ? DEFAULT_DEALER_ID
      : null;

  if (!userTypeId) {
    return null;
  }

  const newUser = await createUser({
    email,
    fullName: username,
    avatar,
    userTypeId,
  });

  let dealerDataResponse = null;

  if (userTypeId === DEFAULT_DEALER_ID && newUser) {
    dealerDataResponse = await createDefaultDealerProfile(newUser.id);
  }

  const token = jwt.sign({ email }, JWT_SECRET, {
    expiresIn: "30d",
  });

  return {
    user: {
      ...newUser,
      dealerProfile: dealerDataResponse,
    },
    token,
  };
};

export const getCurrentUser = async (userId) => {
  const user = await userRepository.findUserById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  if (user.isBlocked) {
    throw new Error("User is blocked");
  }

  return user;
};
