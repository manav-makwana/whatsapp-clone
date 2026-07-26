import express from "express";
const router = express.Router();
import { Wrapasync } from "../function.js";
import errorMiddleware from "../middleware/error.js";
import {
  allgroup,
  alluser,
  getuserinfo,
  editUserInfo,
} from "../controllers/info.js";

router.get("/alluser", Wrapasync(alluser));

router.get("/getuser/:id", Wrapasync(getuserinfo));

router.get("/allgroup", Wrapasync(allgroup));

router.get("/editUser/:id", Wrapasync(editUserInfo));

router.use(errorMiddleware);

export default router;
