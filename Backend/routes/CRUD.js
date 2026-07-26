import express from "express";
const router = express.Router();
import { Wrapasync } from "../function.js";
import errorMiddleware from "../middleware/error.js";
import { addgroup, adduser, deleteuser,deletegroup } from "../controllers/CRUD.js";

router.post("/adduser", Wrapasync(adduser));

router.post("/creategroup", Wrapasync(addgroup));

router.delete("/deleteuser/:id", Wrapasync(deleteuser));

router.delete("/deletegroup/:id", Wrapasync(deletegroup));

router.use(errorMiddleware);

export default router;
