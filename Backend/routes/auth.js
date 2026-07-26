import express from "express";
const router = express.Router();
import { Wrapasync } from "../function.js";
import errorMiddleware from "../middleware/error.js";
import { login } from "../controllers/auth.js";

router.post("/login", Wrapasync(login));

router.use(errorMiddleware);

export default router;
