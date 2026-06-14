import { eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { users } from "../../db/schemas/users.js";

export const findUserByEmail = async (email) => {
  const result = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  return result[0] || null;
};

export const createUser = async (data) => {
  const result = await db
    .insert(users)
    .values(data)
    .returning({ id: users.id });

  return result[0];
};

export const userRepository = {
  findUserById: async (userId) => {
    const [user] = await db
      .select({
        id: users.id,
        email: users.email,
        fullName: users.fullName,
        phoneNumber: users.phoneNumber,
        avatar: users.avatar,
        userTypeId: users.userTypeId,
        createdAt: users.createdAt,
        updatedAt: users.updatedAt,
        isBlocked: users.isBlocked,
      })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    return user;
  },
};
