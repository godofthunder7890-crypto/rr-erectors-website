import { Router, type IRouter } from "express";
import { eq, count } from "drizzle-orm";
import { db, servicesTable, galleryTable, inquiriesTable } from "@workspace/db";
import { GetDashboardStatsResponse } from "@workspace/api-zod";
import { requireAdmin } from "./admin";

const router: IRouter = Router();

router.get("/stats/dashboard", requireAdmin, async (_req, res): Promise<void> => {
  const [totalInquiriesResult] = await db.select({ count: count() }).from(inquiriesTable);
  const [newInquiriesResult] = await db
    .select({ count: count() })
    .from(inquiriesTable)
    .where(eq(inquiriesTable.status, "New"));
  const [resolvedInquiriesResult] = await db
    .select({ count: count() })
    .from(inquiriesTable)
    .where(eq(inquiriesTable.status, "Resolved"));
  const [totalServicesResult] = await db.select({ count: count() }).from(servicesTable);
  const [totalGalleryResult] = await db.select({ count: count() }).from(galleryTable);

  const recentInquiries = await db
    .select()
    .from(inquiriesTable)
    .orderBy(inquiriesTable.createdAt)
    .limit(5);

  const mappedInquiries = recentInquiries.map((inq) => ({
    ...inq,
    createdAt: inq.createdAt instanceof Date ? inq.createdAt.toISOString() : inq.createdAt,
  }));

  const stats = {
    totalInquiries: Number(totalInquiriesResult.count),
    newInquiries: Number(newInquiriesResult.count),
    resolvedInquiries: Number(resolvedInquiriesResult.count),
    totalServices: Number(totalServicesResult.count),
    totalGalleryItems: Number(totalGalleryResult.count),
    recentInquiries: mappedInquiries,
  };

  res.json(GetDashboardStatsResponse.parse(stats));
});

export default router;
