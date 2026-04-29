import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { inquiriesTable, inquiryFilesTable } from "@workspace/db/schema";
import { CreateInquiryBody } from "@workspace/api-zod";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

function generateInquiryNumber(): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(2);
  const m = (now.getMonth() + 1).toString().padStart(2, "0");
  const d = now.getDate().toString().padStart(2, "0");
  const rand = Math.floor(Math.random() * 9000) + 1000;
  return `YM${y}${m}${d}-${rand}`;
}

router.post("/inquiries", async (req, res) => {
  try {
    const bodyParsed = CreateInquiryBody.safeParse(req.body);
    if (!bodyParsed.success) {
      res.status(400).json({ ok: false, error: "Invalid request body", details: bodyParsed.error.errors });
      return;
    }
    const body = bodyParsed.data;

    const inquiryNumber = generateInquiryNumber();

    const [inquiry] = await db
      .insert(inquiriesTable)
      .values({
        inquiryNumber,
        companyName: body.companyName,
        brandName: body.brandName ?? null,
        managerName: body.managerName,
        phone: body.phone,
        email: body.email,
        labelTypes: body.labelTypes,
        productTypes: body.productTypes,
        sizeText: body.sizeText ?? null,
        quantityText: body.quantityText,
        material: body.material ?? null,
        colorCount: body.colorCount ?? null,
        foldingMethod: body.foldingMethod ?? null,
        sewingPosition: body.sewingPosition ?? null,
        dueDate: body.dueDate ?? null,
        designFileStatus: body.designFileStatus,
        message: body.message ?? null,
        privacyAgreed: body.privacyAgreed,
        status: "new",
      })
      .returning();

    if (body.files && body.files.length > 0) {
      await db.insert(inquiryFilesTable).values(
        body.files.map((f) => ({
          inquiryId: inquiry.id,
          fileName: f.fileName,
          fileUrl: f.fileUrl,
          filePath: f.filePath ?? null,
          fileType: f.fileType ?? null,
          fileSize: f.fileSize ?? null,
        }))
      );
    }

    res.status(201).json({
      ok: true,
      data: {
        inquiryId: inquiry.id,
        inquiryNumber: inquiry.inquiryNumber,
        submittedAt: inquiry.createdAt.toISOString(),
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create inquiry");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.get("/inquiries/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const results = await db
      .select()
      .from(inquiriesTable)
      .where(eq(inquiriesTable.id, id))
      .limit(1);

    if (results.length === 0) {
      res.status(404).json({ ok: false, error: "Inquiry not found" });
      return;
    }

    const inq = results[0];
    const files = await db
      .select()
      .from(inquiryFilesTable)
      .where(eq(inquiryFilesTable.inquiryId, inq.id));

    res.json({
      ok: true,
      data: {
        id: inq.id,
        inquiryNumber: inq.inquiryNumber,
        companyName: inq.companyName,
        brandName: inq.brandName,
        managerName: inq.managerName,
        phone: inq.phone,
        email: inq.email,
        quantityText: inq.quantityText,
        status: inq.status,
        labelTypes: inq.labelTypes,
        productTypes: inq.productTypes,
        sizeText: inq.sizeText,
        material: inq.material,
        colorCount: inq.colorCount,
        foldingMethod: inq.foldingMethod,
        sewingPosition: inq.sewingPosition,
        dueDate: inq.dueDate,
        designFileStatus: inq.designFileStatus,
        message: inq.message,
        adminMemo: inq.adminMemo,
        privacyAgreed: inq.privacyAgreed,
        createdAt: inq.createdAt.toISOString(),
        files: files.map((f) => ({
          id: f.id,
          fileName: f.fileName,
          fileUrl: f.fileUrl,
          fileType: f.fileType,
          fileSize: f.fileSize,
          uploadedAt: f.uploadedAt.toISOString(),
        })),
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get inquiry");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

export default router;
