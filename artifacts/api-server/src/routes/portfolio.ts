import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import {
  portfolioItemsTable,
  portfolioImagesTable,
} from "@workspace/db/schema";
import { eq, asc, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/portfolio", async (req, res) => {
  try {
    const { labelType, page, pageSize } = req.query as {
      labelType?: string;
      page?: string;
      pageSize?: string;
    };

    const pageNum = parseInt(page ?? "1", 10);
    const pageSizeNum = parseInt(pageSize ?? "20", 10);
    const offset = (pageNum - 1) * pageSizeNum;

    let query = db
      .select()
      .from(portfolioItemsTable)
      .orderBy(asc(portfolioItemsTable.sortOrder), desc(portfolioItemsTable.createdAt))
      .$dynamic();

    if (labelType) {
      query = query.where(eq(portfolioItemsTable.labelType, labelType));
    }

    const allItems = await query;
    const activeItems = allItems.filter((i) => i.isActive);
    const paginated = activeItems.slice(offset, offset + pageSizeNum);

    const data = {
      items: paginated.map((item) => ({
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
      pagination: {
        page: pageNum,
        pageSize: pageSizeNum,
        totalCount: activeItems.length,
      },
    };

    res.json({ ok: true, data });
  } catch (err) {
    req.log.error({ err }, "Failed to list portfolio");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.get("/portfolio/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const results = await db
      .select()
      .from(portfolioItemsTable)
      .where(eq(portfolioItemsTable.id, id))
      .limit(1);

    if (results.length === 0) {
      res.status(404).json({ ok: false, error: "Portfolio item not found" });
      return;
    }

    const item = results[0];
    const images = await db
      .select()
      .from(portfolioImagesTable)
      .where(eq(portfolioImagesTable.portfolioItemId, item.id))
      .orderBy(asc(portfolioImagesTable.sortOrder));

    const data = {
      id: item.id,
      title: item.title,
      slug: item.slug,
      labelType: item.labelType,
      productType: item.productType,
      productionMethod: item.productionMethod,
      usePosition: item.usePosition,
      imageUrl: item.imageUrl,
      description: item.description,
      detailDescription: item.detailDescription,
      tags: item.tags,
      isFeatured: item.isFeatured,
      isActive: item.isActive,
      sortOrder: item.sortOrder,
      createdAt: item.createdAt.toISOString(),
      images: images.map((img) => ({
        id: img.id,
        imageUrl: img.imageUrl,
        altText: img.altText,
        sortOrder: img.sortOrder,
      })),
    };

    res.json({ ok: true, data });
  } catch (err) {
    req.log.error({ err }, "Failed to get portfolio item");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

export default router;
