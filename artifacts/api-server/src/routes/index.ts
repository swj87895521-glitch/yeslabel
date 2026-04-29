import { Router, type IRouter } from "express";
import healthRouter from "./health";
import productsRouter from "./products";
import portfolioRouter from "./portfolio";
import faqsRouter from "./faqs";
import inquiriesRouter from "./inquiries";
import contactRouter from "./contact";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(productsRouter);
router.use(portfolioRouter);
router.use(faqsRouter);
router.use(inquiriesRouter);
router.use(contactRouter);
router.use(adminRouter);

export default router;
