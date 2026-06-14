import { eq } from "drizzle-orm";
import { dealers } from "../../db/schemas/dealers.js";
import { db } from "../../db/index.js";

export const dealerRepository = {
  findDealerByUserId: async (userId) => {
    const [dealer] = await db
      .select()
      .from(dealers)
      .where(eq(dealers.userId, userId))
      .limit(1);

    return dealer;
  },

  createDealer: async (dealerData) => {
    const [newDealer] = await db.insert(dealers).values(dealerData).returning();

    return newDealer;
  },

  updateDealerByUserId: async (userId, updateData) => {
    const [updatedDealer] = await db
      .update(dealers)
      .set({
        ...updateData,
        updatedAt: new Date(),
      })
      .where(eq(dealers.userId, userId))
      .returning();

    return updatedDealer;
  },

  checkDealerExists: async (userId) => {
    const [dealer] = await db
      .select({ id: dealers.id })
      .from(dealers)
      .where(eq(dealers.userId, userId))
      .limit(1);

    return !!dealer;
  },
};
