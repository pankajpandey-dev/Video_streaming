import { Router } from "express";
import { createComment,fetchComment,updateComment,showComment,deleteCommnet } from "../../Controllers/commentController.js";

export const commentRoutes= Router();

commentRoutes.get("/",fetchComment);
commentRoutes.post("/",createComment);
commentRoutes.get("/:id",showComment);
commentRoutes.put("/:id",updateComment);
commentRoutes.delete("/:id",deleteCommnet);

export default commentRoutes;