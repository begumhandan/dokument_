import { Hono } from "hono";
import db from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

const router = new Hono();

router.get("/", async (c) => {
  const users = await db.query.users.findMany();

  return c.json(users);
});
router.get("/:id", async (c) => {
  const { id } = c.req.param();
  const user = await db.query.users.findFirst({
    where: (users, { eq }) => eq(users.id, Number(id)),
  });
  return c.json(user);
});

router.post("/", async (c) => {
  const { username, password, role } = await c.req.json();

  const user = await db
    .insert(users)
    .values({
      username,
      password,
      role,
    })
    .returning();
  return c.json({ user });
});

router.delete("/:id", async (c) => {
  const { id } = c.req.param();
  const user = await db.delete(users).where(eq(users.id, Number(id)));
  return c.json({ user });
});

//findUnique
// update
// delete

export default router;
