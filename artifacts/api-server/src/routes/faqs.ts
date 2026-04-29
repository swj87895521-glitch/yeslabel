import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { faqsTable } from "@workspace/db/schema";
import { eq, asc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/faqs", async (req, res) => {
  try {
    const { category } = req.query as { category?: string };

    let query = db
      .select()
      .from(faqsTable)
      .orderBy(asc(faqsTable.sortOrder), asc(faqsTable.createdAt))
      .$dynamic();

    if (category) {
      query = query.where(eq(faqsTable.category, category));
    }

    const faqs = await query;

    const data = faqs
      .filter((f) => f.isActive)
      .map((f) => ({
        id: f.id,
        category: f.category,
        question: f.question,
        answer: f.answer,
        sortOrder: f.sortOrder,
        isActive: f.isActive,
        createdAt: f.createdAt.toISOString(),
        updatedAt: f.updatedAt.toISOString(),
      }));

    res.json({ ok: true, data });
  } catch (err) {
    req.log.error({ err }, "Failed to list faqs");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

export default router;
