import { Router } from "express";
import { db, codesTable, claimsTable } from "@workspace/db";
import { eq, and, gte, sql } from "drizzle-orm";
import { requireUser } from "./users";

const router = Router();

router.post("/:id/claim", async (req, res) => {
  const user = await requireUser(req, res);
  if (!user) return;

  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }

  const [code] = await db.select().from(codesTable).where(eq(codesTable.id, id)).limit(1);
  if (!code) { res.status(404).json({ error: "Not found" }); return; }

  const now = new Date();
  if (code.expiresAt && code.expiresAt < now) {
    res.status(410).json({ error: "This code has expired" });
    return;
  }

  // Idempotent: return existing claim without consuming quota
  const [existingClaim] = await db.select().from(claimsTable)
    .where(and(eq(claimsTable.codeId, id), eq(claimsTable.userId, user.id))).limit(1);

  if (existingClaim) {
    res.json({
      codeId: code.id,
      code: code.code,
      title: code.title,
      claimedAt: existingClaim.claimedAt.toISOString(),
    });
    return;
  }

  // Check daily quota for free users
  const isPro = user.tier === "pro";
  if (!isPro) {
    const dayStart = new Date();
    dayStart.setHours(0, 0, 0, 0);

    const [dailyResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(claimsTable)
      .where(and(eq(claimsTable.userId, user.id), gte(claimsTable.claimedAt, dayStart)));

    if (dailyResult.count >= 5) {
      res.status(400).json({ error: "Daily request limit reached. Upgrade to Pro for unlimited claims." });
      return;
    }
  }

  // Atomic claim: increment claimCount only while still under maxClaims.
  // This conditional UPDATE prevents exceeding the slot cap even under concurrent requests.
  const [updatedCode] = await db.update(codesTable)
    .set({ claimCount: sql`${codesTable.claimCount} + 1` })
    .where(and(
      eq(codesTable.id, id),
      sql`${codesTable.claimCount} < ${code.maxClaims}`,
    ))
    .returning();

  if (!updatedCode) {
    res.status(410).json({ error: "This code has no remaining slots" });
    return;
  }

  const [claim] = await db.insert(claimsTable).values({
    codeId: id,
    userId: user.id,
  }).returning();

  res.json({
    codeId: code.id,
    code: code.code,
    title: code.title,
    claimedAt: claim.claimedAt.toISOString(),
  });
});

export default router;
