import { Router } from "express";
import {userRoutes} from "../user/userRoutes.js"
import {postRoutes} from "../user/postRoutes.js"
import {commentRoutes} from "../user/commentRoutes.js"
import {likeRoutes} from "../user/likeRoutes.js"

const router = Router();

router.use("/api/user", userRoutes);
router.use("/api/post",postRoutes);
router.use("/api/comm",commentRoutes);
router.use("/api/like",likeRoutes);

export default router;
