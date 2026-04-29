import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import {
  productsTable,
  productCategoriesTable,
  productImagesTable,
} from "@workspace/db/schema";
import { eq, asc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/products", async (req, res) => {
  try {
    const { category } = req.query as { category?: string };

    let products;
    if (category) {
      const cat = await db
        .select()
        .from(productCategoriesTable)
        .where(eq(productCategoriesTable.slug, category))
        .limit(1);

      if (cat.length === 0) {
        res.json({ ok: true, data: [] });
        return;
      }

      products = await db
        .select()
        .from(productsTable)
        .leftJoin(productCategoriesTable, eq(productsTable.categoryId, productCategoriesTable.id))
        .where(eq(productsTable.categoryId, cat[0].id))
        .orderBy(asc(productsTable.sortOrder));
    } else {
      products = await db
        .select()
        .from(productsTable)
        .leftJoin(productCategoriesTable, eq(productsTable.categoryId, productCategoriesTable.id))
        .orderBy(asc(productsTable.sortOrder));
    }

    const data = products
      .filter((p) => p.products.isActive)
      .map((p) => ({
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
      }));

    res.json({ ok: true, data });
  } catch (err) {
    req.log.error({ err }, "Failed to list products");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

router.get("/products/:slug", async (req, res) => {
  try {
    const { slug } = req.params;

    const results = await db
      .select()
      .from(productsTable)
      .leftJoin(productCategoriesTable, eq(productsTable.categoryId, productCategoriesTable.id))
      .where(eq(productsTable.slug, slug))
      .limit(1);

    if (results.length === 0) {
      res.status(404).json({ ok: false, error: "Product not found" });
      return;
    }

    const p = results[0];
    const images = await db
      .select()
      .from(productImagesTable)
      .where(eq(productImagesTable.productId, p.products.id))
      .orderBy(asc(productImagesTable.sortOrder));

    const data = {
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
      images: images.map((img) => ({
        id: img.id,
        imageUrl: img.imageUrl,
        altText: img.altText,
        sortOrder: img.sortOrder,
      })),
    };

    res.json({ ok: true, data });
  } catch (err) {
    req.log.error({ err }, "Failed to get product");
    res.status(500).json({ ok: false, error: "Internal server error" });
  }
});

export default router;
