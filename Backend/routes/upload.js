import express from "express";
const router = express.Router();
import { Wrapasync } from "../function.js";
import errorMiddleware from "../middleware/error.js";
import { uploadimage } from "../controllers/upload.js";
import { upload } from "../config/cloudnary.js";

router.post("/image", upload.single("image"), Wrapasync(uploadimage));

router.use(errorMiddleware);

export default router;
