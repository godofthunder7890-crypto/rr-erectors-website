import { Router, type IRouter } from "express";
import healthRouter from "./health";
import adminRouter from "./admin";
import servicesRouter from "./services";
import galleryRouter from "./gallery";
import inquiriesRouter from "./inquiries";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(adminRouter);
router.use(servicesRouter);
router.use(galleryRouter);
router.use(inquiriesRouter);
router.use(statsRouter);

export default router;
