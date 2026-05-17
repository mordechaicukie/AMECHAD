import { Router, type IRouter } from "express";
import healthRouter from "./health";
import chavrusaRouter from "./chavrusa";

const router: IRouter = Router();

router.use(healthRouter);
router.use(chavrusaRouter);

export default router;
