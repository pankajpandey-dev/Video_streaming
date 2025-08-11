import { Router } from "express";
import { createlike,updatelike,deletelike,fetchlike,showlike } from "../../Controllers/likeController.js";

export const likeRoutes=Router();

likeRoutes.get("/",fetchlike);
likeRoutes.post("/",createlike);
likeRoutes.get("/:id",showlike);
likeRoutes.put("/:id",updatelike);
likeRoutes.delete("/:id",deletelike);

export default likeRoutes;