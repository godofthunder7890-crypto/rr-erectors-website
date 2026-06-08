import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, inquiriesTable } from "@workspace/db";
import {
  ListInquiriesResponse,
  CreateInquiryBody,
  ResolveInquiryParams,
  ResolveInquiryResponse,
} from "@workspace/api-zod";
import { requireAdmin } from "./admin";

const router: IRouter = Router();

router.get("/inquiries", requireAdmin, async (_req, res): Promise<void> => {
  const inquiries = await db
    .select()
    .from(inquiriesTable)
    .orderBy(inquiriesTable.createdAt);

  const mapped = inquiries.map((inq) => ({
    ...inq,
    createdAt: inq.createdAt instanceof Date ? inq.createdAt.toISOString() : inq.createdAt,
  }));

  res.json(ListInquiriesResponse.parse(mapped));
});

router.post("/inquiries", async (req, res): Promise<void> => {
  const parsed = CreateInquiryBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [inquiry] = await db.insert(inquiriesTable).values(parsed.data).returning();
  const mapped = {
    ...inquiry,
    createdAt: inquiry.createdAt instanceof Date ? inquiry.createdAt.toISOString() : inquiry.createdAt,
  };

  res.status(201).json(mapped);
});

router.patch("/inquiries/:id/resolve", requireAdmin, async (req, res): Promise<void> => {
  const params = ResolveInquiryParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);

  const [inquiry] = await db
    .update(inquiriesTable)
    .set({ status: "Resolved" })
    .where(eq(inquiriesTable.id, id))
    .returning();

  if (!inquiry) {
    res.status(404).json({ error: "Inquiry not found" });
    return;
  }

  const mapped = {
    ...inquiry,
    createdAt: inquiry.createdAt instanceof Date ? inquiry.createdAt.toISOString() : inquiry.createdAt,
  };

  res.json(ResolveInquiryResponse.parse(mapped));
});

export default router;
