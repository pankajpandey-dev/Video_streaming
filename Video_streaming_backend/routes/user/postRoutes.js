import { Router } from "express";
import { createPost , fetchPost, showPost, deletePost, updatePost } from "../../Controllers/postController.js";

export const postRoutes = Router();

postRoutes.get("/",fetchPost);
postRoutes.get("/:id",showPost);
postRoutes.post("/",createPost);
postRoutes.put("/:id",updatePost);
postRoutes.delete("/:id",deletePost);

export default postRoutes;