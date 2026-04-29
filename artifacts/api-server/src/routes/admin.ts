import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import {
  inquiriesTable,
  inquiryFilesTable,
  productsTable,
  productCategoriesTable,
  productImagesTable,
  portfolioItemsTable,
  portfolioImagesTable,
  faqsTable,
  contactMessagesTable,
} from "@workspace/db/schema";
import {
  UpdateAdminInquiryBody,
  CreateAdminProductBody,
  UpdateAdminProductBody,
  CreateAdminPortfolioBody,
  UpdateAdminPortfolioBody,
  CreateAdminFaqBody,
  UpdateAdminFaqBody,
} from "@workspace/api-zod";
import { eq, desc, asc, sql, and, ilike, count } from "drizzle-orm";

const router: IRouter = Router();

router.get("/admin/dashboard", async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [todayCountResult] = await db
      .select({ count: count() })
      .from(inquiriesTable)
      .where(sql`${inquiriesTable.createdAt} >= ${today}`);

    const [totalCountResult] = await db
      .select({ count: count() })
      .from(inquiriesTable);

    const [quoteWaitingResult] = await db
      .select({ count: count() })
      .from(inquiriesTable)
      .where(eq(inquiriesTable.status, "quote_preparing"));

    const [portfolioCountResult] = await db
      .select({ count: count() })
      .from(portfolioItemsTable)
      .where(eq(portfolioItemsTable.isActive, true));

    const recentInquiries = await db
      .select()
      .from(inquiriesTable)
      .orderBy(desc(inquiriesTable.createdAt))
      .limit(10);

    const statusGroups = await db
      .select({ status: inquiriesTable.status, count: count() })
      .from(inquiriesTable)
      .groupBy(inquiriesTable.status);

    res.json({
      ok: true,
      data: {
        todayInquiryCount: Number(todayCountResult.count),
        totalInquiryCount: Number(totalCountResult.count),
        quoteWaitingCount: Number(quoteWaitingResult.count),
        portfolioCount: Number(portfolioCountResult.count),
        recentInquiries: recentInquiries.map((inq) => ({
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
          createdAt: inq.createdAt.toISOString(),
        })),
        statusSummary: statusGroups.map((g) => ({
          status: g.status,
          count: Number(g.count),
        })),
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get admin dashboard");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.get("/admin/inquiries", async (req, res) => {
  try {
    const { status, keyword, page, pageSize } = req.query as {
      status?: string;
      keyword?: string;
      page?: string;
      pageSize?: string;
    };

    const pageNum = parseInt(page ?? "1", 10);
    const pageSizeNum = parseInt(pageSize ?? "20", 10);

    let conditions = [];
    if (status) conditions.push(eq(inquiriesTable.status, status));
    if (keyword) {
      conditions.push(
        sql`(${ilike(inquiriesTable.companyName, `%${keyword}%`)} OR ${ilike(inquiriesTable.managerName, `%${keyword}%`)} OR ${ilike(inquiriesTable.email, `%${keyword}%`)} OR ${ilike(inquiriesTable.phone, `%${keyword}%`)})`
      );
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [countResult] = await db
      .select({ count: count() })
      .from(inquiriesTable)
      .where(whereClause);

    const items = await db
      .select()
      .from(inquiriesTable)
      .where(whereClause)
      .orderBy(desc(inquiriesTable.createdAt))
      .limit(pageSizeNum)
      .offset((pageNum - 1) * pageSizeNum);

    res.json({
      ok: true,
      data: {
        items: items.map((inq) => ({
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
          createdAt: inq.createdAt.toISOString(),
        })),
        pagination: {
          page: pageNum,
          pageSize: pageSizeNum,
          totalCount: Number(countResult.count),
        },
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to list admin inquiries");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.get("/admin/inquiries/:id", async (req, res) => {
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
    req.log.error({ err }, "Failed to get admin inquiry");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.patch("/admin/inquiries/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const bodyParsed = UpdateAdminInquiryBody.safeParse(req.body);
    if (!bodyParsed.success) {
      res.status(400).json({ ok: false, error: "Invalid request body" });
      return;
    }
    const body = bodyParsed.data;

    const updateData: Record<string, unknown> = {
      updatedAt: new Date(),
    };
    if (body.status !== undefined && body.status !== null) updateData.status = body.status;
    if (body.adminMemo !== undefined) updateData.adminMemo = body.adminMemo;

    const [updated] = await db
      .update(inquiriesTable)
      .set(updateData)
      .where(eq(inquiriesTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ ok: false, error: "Inquiry not found" });
      return;
    }

    const files = await db
      .select()
      .from(inquiryFilesTable)
      .where(eq(inquiryFilesTable.inquiryId, updated.id));

    res.json({
      ok: true,
      data: {
        id: updated.id,
        inquiryNumber: updated.inquiryNumber,
        companyName: updated.companyName,
        brandName: updated.brandName,
        managerName: updated.managerName,
        phone: updated.phone,
        email: updated.email,
        quantityText: updated.quantityText,
        status: updated.status,
        labelTypes: updated.labelTypes,
        productTypes: updated.productTypes,
        sizeText: updated.sizeText,
        material: updated.material,
        colorCount: updated.colorCount,
        foldingMethod: updated.foldingMethod,
        sewingPosition: updated.sewingPosition,
        dueDate: updated.dueDate,
        designFileStatus: updated.designFileStatus,
        message: updated.message,
        adminMemo: updated.adminMemo,
        privacyAgreed: updated.privacyAgreed,
        createdAt: updated.createdAt.toISOString(),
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
    req.log.error({ err }, "Failed to update admin inquiry");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.get("/admin/products", async (req, res) => {
  try {
    const products = await db
      .select()
      .from(productsTable)
      .leftJoin(productCategoriesTable, eq(productsTable.categoryId, productCategoriesTable.id))
      .orderBy(asc(productsTable.sortOrder));

    res.json({
      ok: true,
      data: products.map((p) => ({
        id: p.products.id,
        categoryId: p.products.categoryId,
        categoryName: p.product_categories?.name ?? "",
        categorySlug: p.product_categories?.slug ?? "",
        name: p.products.name,
        slug: p.products.slug,
        shortDescription: p.products.shortDescription,
        description: p.products.description,
        mainImageUrl: p.products.mainImageUrl,
        usePositions: p.products.usePositions,
        recommendedProducts: p.products.recommendedProducts,
        materialOptions: p.products.materialOptions,
        productionOptions: p.products.productionOptions,
        minQuantityText: p.products.minQuantityText,
        isFeatured: p.products.isFeatured,
        isActive: p.products.isActive,
        sortOrder: p.products.sortOrder,
        createdAt: p.products.createdAt.toISOString(),
        updatedAt: p.products.updatedAt.toISOString(),
      })),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to list admin products");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.post("/admin/products", async (req, res) => {
  try {
    const bodyParsed = CreateAdminProductBody.safeParse(req.body);
    if (!bodyParsed.success) {
      res.status(400).json({ ok: false, error: "Invalid request body", details: bodyParsed.error.errors });
      return;
    }
    const body = bodyParsed.data;

    const [product] = await db
      .insert(productsTable)
      .values({
        categoryId: body.categoryId,
        name: body.name,
        slug: body.slug,
        shortDescription: body.shortDescription,
        description: body.description,
        mainImageUrl: body.mainImageUrl ?? null,
        usePositions: body.usePositions ?? [],
        materialOptions: body.materialOptions ?? [],
        productionOptions: body.productionOptions ?? [],
        minQuantityText: body.minQuantityText ?? null,
        isFeatured: body.isFeatured,
        isActive: body.isActive,
        sortOrder: body.sortOrder ?? 0,
      })
      .returning();

    const cats = await db
      .select()
      .from(productCategoriesTable)
      .where(eq(productCategoriesTable.id, product.categoryId))
      .limit(1);

    res.status(201).json({
      ok: true,
      data: {
        id: product.id,
        categoryId: product.categoryId,
        categoryName: cats[0]?.name ?? "",
        categorySlug: cats[0]?.slug ?? "",
        name: product.name,
        slug: product.slug,
        shortDescription: product.shortDescription,
        description: product.description,
        mainImageUrl: product.mainImageUrl,
        usePositions: product.usePositions,
        recommendedProducts: product.recommendedProducts,
        materialOptions: product.materialOptions,
        productionOptions: product.productionOptions,
        minQuantityText: product.minQuantityText,
        isFeatured: product.isFeatured,
        isActive: product.isActive,
        sortOrder: product.sortOrder,
        createdAt: product.createdAt.toISOString(),
        updatedAt: product.updatedAt.toISOString(),
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create admin product");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.patch("/admin/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const bodyParsed = UpdateAdminProductBody.safeParse(req.body);
    if (!bodyParsed.success) {
      res.status(400).json({ ok: false, error: "Invalid request body" });
      return;
    }
    const body = bodyParsed.data;

    const updateData: Record<string, unknown> = { updatedAt: new Date() };
    if (body.name !== undefined && body.name !== null) updateData.name = body.name;
    if (body.shortDescription !== undefined && body.shortDescription !== null) updateData.shortDescription = body.shortDescription;
    if (body.description !== undefined && body.description !== null) updateData.description = body.description;
    if (body.mainImageUrl !== undefined) updateData.mainImageUrl = body.mainImageUrl;
    if (body.isActive !== undefined && body.isActive !== null) updateData.isActive = body.isActive;
    if (body.isFeatured !== undefined && body.isFeatured !== null) updateData.isFeatured = body.isFeatured;
    if (body.sortOrder !== undefined && body.sortOrder !== null) updateData.sortOrder = body.sortOrder;

    const [updated] = await db
      .update(productsTable)
      .set(updateData)
      .where(eq(productsTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ ok: false, error: "Product not found" });
      return;
    }

    const cats = await db
      .select()
      .from(productCategoriesTable)
      .where(eq(productCategoriesTable.id, updated.categoryId))
      .limit(1);

    res.json({
      ok: true,
      data: {
        id: updated.id,
        categoryId: updated.categoryId,
        categoryName: cats[0]?.name ?? "",
        categorySlug: cats[0]?.slug ?? "",
        name: updated.name,
        slug: updated.slug,
        shortDescription: updated.shortDescription,
        description: updated.description,
        mainImageUrl: updated.mainImageUrl,
        usePositions: updated.usePositions,
        recommendedProducts: updated.recommendedProducts,
        materialOptions: updated.materialOptions,
        productionOptions: updated.productionOptions,
        minQuantityText: updated.minQuantityText,
        isFeatured: updated.isFeatured,
        isActive: updated.isActive,
        sortOrder: updated.sortOrder,
        createdAt: updated.createdAt.toISOString(),
        updatedAt: updated.updatedAt.toISOString(),
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to update admin product");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.get("/admin/portfolio", async (req, res) => {
  try {
    const items = await db
      .select()
      .from(portfolioItemsTable)
      .orderBy(asc(portfolioItemsTable.sortOrder), desc(portfolioItemsTable.createdAt));

    res.json({
      ok: true,
      data: items.map((item) => ({
        id: item.id,
        title: item.title,
        slug: item.slug,
        labelType: item.labelType,
        productType: item.productType,
        productionMethod: item.productionMethod,
        usePosition: item.usePosition,
        imageUrl: item.imageUrl,
        description: item.description,
        tags: item.tags,
        isFeatured: item.isFeatured,
        isActive: item.isActive,
        sortOrder: item.sortOrder,
        createdAt: item.createdAt.toISOString(),
      })),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to list admin portfolio");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.post("/admin/portfolio", async (req, res) => {
  try {
    const bodyParsed = CreateAdminPortfolioBody.safeParse(req.body);
    if (!bodyParsed.success) {
      res.status(400).json({ ok: false, error: "Invalid request body", details: bodyParsed.error.errors });
      return;
    }
    const body = bodyParsed.data;

    const [item] = await db
      .insert(portfolioItemsTable)
      .values({
        title: body.title,
        labelType: body.labelType,
        productType: body.productType,
        productionMethod: body.productionMethod,
        usePosition: body.usePosition ?? null,
        imageUrl: body.imageUrl ?? null,
        description: body.description,
        detailDescription: body.detailDescription ?? null,
        tags: body.tags ?? [],
        isFeatured: body.isFeatured,
        isActive: body.isActive,
        sortOrder: body.sortOrder ?? 0,
      })
      .returning();

    res.status(201).json({
      ok: true,
      data: {
        id: item.id,
        title: item.title,
        slug: item.slug,
        labelType: item.labelType,
        productType: item.productType,
        productionMethod: item.productionMethod,
        usePosition: item.usePosition,
        imageUrl: item.imageUrl,
        description: item.description,
        tags: item.tags,
        isFeatured: item.isFeatured,
        isActive: item.isActive,
        sortOrder: item.sortOrder,
        createdAt: item.createdAt.toISOString(),
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create admin portfolio item");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.patch("/admin/portfolio/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const bodyParsed = UpdateAdminPortfolioBody.safeParse(req.body);
    if (!bodyParsed.success) {
      res.status(400).json({ ok: false, error: "Invalid request body" });
      return;
    }
    const body = bodyParsed.data;

    const updateData: Record<string, unknown> = {};
    if (body.title !== undefined && body.title !== null) updateData.title = body.title;
    if (body.description !== undefined && body.description !== null) updateData.description = body.description;
    if (body.isActive !== undefined && body.isActive !== null) updateData.isActive = body.isActive;
    if (body.isFeatured !== undefined && body.isFeatured !== null) updateData.isFeatured = body.isFeatured;
    if (body.sortOrder !== undefined && body.sortOrder !== null) updateData.sortOrder = body.sortOrder;

    const [updated] = await db
      .update(portfolioItemsTable)
      .set(updateData)
      .where(eq(portfolioItemsTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ ok: false, error: "Portfolio item not found" });
      return;
    }

    res.json({
      ok: true,
      data: {
        id: updated.id,
        title: updated.title,
        slug: updated.slug,
        labelType: updated.labelType,
        productType: updated.productType,
        productionMethod: updated.productionMethod,
        usePosition: updated.usePosition,
        imageUrl: updated.imageUrl,
        description: updated.description,
        tags: updated.tags,
        isFeatured: updated.isFeatured,
        isActive: updated.isActive,
        sortOrder: updated.sortOrder,
        createdAt: updated.createdAt.toISOString(),
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to update admin portfolio item");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.get("/admin/faqs", async (req, res) => {
  try {
    const faqs = await db
      .select()
      .from(faqsTable)
      .orderBy(asc(faqsTable.sortOrder), asc(faqsTable.createdAt));

    res.json({
      ok: true,
      data: faqs.map((f) => ({
        id: f.id,
        category: f.category,
        question: f.question,
        answer: f.answer,
        sortOrder: f.sortOrder,
        isActive: f.isActive,
        createdAt: f.createdAt.toISOString(),
        updatedAt: f.updatedAt.toISOString(),
      })),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to list admin faqs");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.post("/admin/faqs", async (req, res) => {
  try {
    const bodyParsed = CreateAdminFaqBody.safeParse(req.body);
    if (!bodyParsed.success) {
      res.status(400).json({ ok: false, error: "Invalid request body", details: bodyParsed.error.errors });
      return;
    }
    const body = bodyParsed.data;

    const [faq] = await db
      .insert(faqsTable)
      .values({
        category: body.category,
        question: body.question,
        answer: body.answer,
        sortOrder: body.sortOrder ?? 0,
        isActive: body.isActive,
      })
      .returning();

    res.status(201).json({
      ok: true,
      data: {
        id: faq.id,
        category: faq.category,
        question: faq.question,
        answer: faq.answer,
        sortOrder: faq.sortOrder,
        isActive: faq.isActive,
        createdAt: faq.createdAt.toISOString(),
        updatedAt: faq.updatedAt.toISOString(),
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create admin faq");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.patch("/admin/faqs/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const bodyParsed = UpdateAdminFaqBody.safeParse(req.body);
    if (!bodyParsed.success) {
      res.status(400).json({ ok: false, error: "Invalid request body" });
      return;
    }
    const body = bodyParsed.data;

    const updateData: Record<string, unknown> = { updatedAt: new Date() };
    if (body.category !== undefined && body.category !== null) updateData.category = body.category;
    if (body.question !== undefined && body.question !== null) updateData.question = body.question;
    if (body.answer !== undefined && body.answer !== null) updateData.answer = body.answer;
    if (body.sortOrder !== undefined && body.sortOrder !== null) updateData.sortOrder = body.sortOrder;
    if (body.isActive !== undefined && body.isActive !== null) updateData.isActive = body.isActive;

    const [updated] = await db
      .update(faqsTable)
      .set(updateData)
      .where(eq(faqsTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ ok: false, error: "FAQ not found" });
      return;
    }

    res.json({
      ok: true,
      data: {
        id: updated.id,
        category: updated.category,
        question: updated.question,
        answer: updated.answer,
        sortOrder: updated.sortOrder,
        isActive: updated.isActive,
        createdAt: updated.createdAt.toISOString(),
        updatedAt: updated.updatedAt.toISOString(),
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to update admin faq");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.delete("/admin/faqs/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await db
      .delete(faqsTable)
      .where(eq(faqsTable.id, id))
      .returning();

    if (deleted.length === 0) {
      res.status(404).json({ ok: false, error: "FAQ not found" });
      return;
    }

    res.json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "Failed to delete admin faq");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.get("/admin/contact-messages", async (req, res) => {
  try {
    const { status, page, pageSize } = req.query as {
      status?: string;
      page?: string;
      pageSize?: string;
    };

    const pageNum = parseInt(page ?? "1", 10);
    const pageSizeNum = parseInt(pageSize ?? "20", 10);

    const whereClause = status ? eq(contactMessagesTable.status, status) : undefined;

    const [countResult] = await db
      .select({ count: count() })
      .from(contactMessagesTable)
      .where(whereClause);

    const items = await db
      .select()
      .from(contactMessagesTable)
      .where(whereClause)
      .orderBy(desc(contactMessagesTable.createdAt))
      .limit(pageSizeNum)
      .offset((pageNum - 1) * pageSizeNum);

    res.json({
      ok: true,
      data: {
        items: items.map((m) => ({
          id: m.id,
          name: m.name,
          companyName: m.companyName,
          phone: m.phone,
          email: m.email,
          inquiryType: m.inquiryType,
          message: m.message,
          status: m.status,
          createdAt: m.createdAt.toISOString(),
        })),
        pagination: {
          page: pageNum,
          pageSize: pageSizeNum,
          totalCount: Number(countResult.count),
        },
      },
    });
  } catch (err) {
    req.log.error({ err }, "Failed to list admin contact messages");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

export default router;
