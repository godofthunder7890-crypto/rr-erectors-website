import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, galleryTable } from "@workspace/db";
import {
  ListGalleryResponse,
  ListGalleryQueryParams,
  CreateGalleryItemBody,
  DeleteGalleryItemParams,
} from "@workspace/api-zod";
import { requireAdmin } from "./admin";

const router: IRouter = Router();

router.get("/gallery", async (req, res): Promise<void> => {
  const queryParams = ListGalleryQueryParams.safeParse(req.query);

  let items;
  if (queryParams.success && queryParams.data.category) {
    items = await db
      .select()
      .from(galleryTable)
      .where(eq(galleryTable.category, queryParams.data.category))
      .orderBy(galleryTable.uploadDate);
  } else {
    items = await db.select().from(galleryTable).orderBy(galleryTable.uploadDate);
  }

  const mapped = items.map((item) => ({
    ...item,
    uploadDate: item.uploadDate instanceof Date ? item.uploadDate.toISOString() : item.uploadDate,
  }));

  res.json(ListGalleryResponse.parse(mapped));
});

router.post("/gallery", requireAdmin, async (req, res): Promise<void> => {
  const parsed = CreateGalleryItemBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [item] = await db.insert(galleryTable).values(parsed.data).returning();
  const mapped = {
    ...item,
    uploadDate: item.uploadDate instanceof Date ? item.uploadDate.toISOString() : item.uploadDate,
  };

  res.status(201).json(mapped);
});

router.delete("/gallery/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = DeleteGalleryItemParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);

  const [deleted] = await db.delete(galleryTable).where(eq(galleryTable.id, id)).returning();
  if (!deleted) {
    res.status(404).json({ error: "Gallery item not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;
