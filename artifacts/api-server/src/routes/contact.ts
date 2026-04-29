import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { contactMessagesTable } from "@workspace/db/schema";
import { CreateContactMessageBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  try {
    const bodyParsed = CreateContactMessageBody.safeParse(req.body);
    if (!bodyParsed.success) {
      res.status(400).json({ ok: false, error: "Invalid request body", details: bodyParsed.error.errors });
      return;
    }
    const body = bodyParsed.data;

    const [msg] = await db
      .insert(contactMessagesTable)
      .values({
        name: body.name,
        companyName: body.companyName ?? null,
        phone: body.phone,
        email: body.email ?? null,
        inquiryType: body.inquiryType,
        message: body.message,
        privacyAgreed: body.privacyAgreed,
        status: "new",
      })
      .returning();

    res.status(201).json({
      ok: true,
      data: {
        id: msg.id,
        createdAt: msg.createdAt.toISOString(),
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create contact message");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

export default router;
