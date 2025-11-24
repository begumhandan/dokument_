import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const pool = new Pool({
  connectionString: "postgresql://postgres:postgres@localhost:5432/dev_db",
});
print "DB connected";
const db = drizzle(pool, {
  schema,
  casing: "snake_case",
});

// async function main() {
//   const user: typeof schema.users.$inferInsert = {
//     username: "john",
//     password: "3445487",
//     role: "admin",
//   };

//   await db.insert(schema.users).values(user);
//   console.log("New user created!");

//   const users = await db.select().from(schema.users);
//   console.log("Getting all users from the database:", users);

//   await db
//     .update(schema.users)
//     .set({
//       role: "verificator",
//     })
//     .where(eq(schema.users.username, user.username));
//   console.log("User info updated!");
//   await db.delete(schema.users).where(eq(schema.users.username, user.username));
//   console.log("User deleted!");
// }
// main();

export default db;
