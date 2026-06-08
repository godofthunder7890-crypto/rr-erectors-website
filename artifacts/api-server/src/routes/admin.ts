import { Router, type IRouter } from "express";
import jwt from "jsonwebtoken";
import { AdminLoginBody, AdminLoginResponse, AdminMeResponse } from "@workspace/api-zod";
import { logger } from "../lib/logger";

const router: IRouter = Router();

const JWT_SECRET = process.env.SESSION_SECRET ?? "rr-erectors-secret-2024";
const ADMIN_USER = process.env.ADMIN_USER ?? "admin";
const ADMIN_PASS = process.env.ADMIN_PASS ?? "rrerectors786";
const COOKIE_NAME = "rr_admin_token";

router.post("/admin/login", async (req, res): Promise<void> => {
  const parsed = AdminLoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { username, password } = parsed.data;

  if (username !== ADMIN_USER || password !== ADMIN_PASS) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: "7d" });

  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  req.log.info({ username }, "Admin login successful");
  res.json(AdminLoginResponse.parse({ success: true, message: "Login successful" }));
});

router.post("/admin/logout", async (_req, res): Promise<void> => {
  res.clearCookie(COOKIE_NAME);
  res.json({ success: true, message: "Logged out" });
});

router.get("/admin/me", async (req, res): Promise<void> => {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { username: string };
    res.json(AdminMeResponse.parse({ username: decoded.username }));
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
});

export function requireAdmin(req: any, res: any, next: any): void {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { username: string };
    (req as any).adminUser = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}

export function requireAdminLogger(req: any, _res: any, next: any): void {
  logger.debug({ admin: (req as any).adminUser?.username }, "Admin request");
  next();
}

export default router;
