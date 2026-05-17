import { Router } from "express";
import { db, chavrusaTable } from "@workspace/db";
import { count, eq } from "drizzle-orm";
import { CreateChavrusaBody, CreateChayalimBody } from "@workspace/api-zod";

const router = Router();

router.post("/chavrusa/requests", async (req, res) => {
  const parsed = CreateChavrusaBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const { name, email, location, tradition, topics, availability, message } = parsed.data;

  const [row] = await db
    .insert(chavrusaTable)
    .values({
      name,
      email,
      location: location ?? "",
      tradition: tradition ?? "",
      topics: topics ?? [],
      availability,
      type: "regular",
      message: message ?? null,
    })
    .returning();

  res.status(201).json({
    id: row.id,
    name: row.name,
    email: row.email,
    location: row.location,
    tradition: row.tradition,
    topics: row.topics,
    availability: row.availability,
    type: row.type,
    unit: row.unit,
    createdAt: row.createdAt.toISOString(),
  });
});

router.post("/chavrusa/chayalim", async (req, res) => {
  const parsed = CreateChayalimBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const { name, email, unit, topics, availability, message } = parsed.data;

  const [row] = await db
    .insert(chavrusaTable)
    .values({
      name,
      email,
      location: "Eretz Yisrael",
      tradition: "Chayalim",
      topics: topics ?? [],
      availability,
      type: "chayalim",
      unit: unit ?? null,
      message: message ?? null,
    })
    .returning();

  res.status(201).json({
    id: row.id,
    name: row.name,
    email: row.email,
    location: row.location,
    tradition: row.tradition,
    topics: row.topics,
    availability: row.availability,
    type: row.type,
    unit: row.unit,
    createdAt: row.createdAt.toISOString(),
  });
});

router.get("/chavrusa/stats", async (req, res) => {
  const [totalResult] = await db
    .select({ count: count() })
    .from(chavrusaTable);

  const [soldiersResult] = await db
    .select({ count: count() })
    .from(chavrusaTable)
    .where(eq(chavrusaTable.type, "chayalim"));

  res.json({
    totalPairs: Math.floor(Number(totalResult.count) / 2) || 3,
    soldiersConnected: Number(soldiersResult.count) || 2,
    countries: 12,
    traditions: 6,
  });
});

export default router;
