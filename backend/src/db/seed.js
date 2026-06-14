import { db } from "./index.js";
import { userTypes } from "./schemas/userTypes.js";

async function seedDatabase() {
  console.log("Seeding datas...");

  const userTypesData = [
    { name: "buyer", description: "Regular buyer user" },
    { name: "dealer", description: "Car dealer user" },
    { name: "admin", description: "Administrator user" },
  ];

  for (const type of userTypesData) {
    await db.insert(userTypes).values(type).onConflictDoNothing();
  }

  console.log("Seeding completed ....");
  process.exit(0);
}

seedDatabase().catch((err) => {
  console.error("Seeding failed", err);
  process.exit(1);
});
