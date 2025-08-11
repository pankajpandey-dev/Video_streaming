import { Router } from "express";
import { createUser } from "../../Controllers/userControllers.js";
import { updateUser , fetchUser, showUser , deleteUser } from "../../Controllers/userControllers.js";


export const userRoutes = Router();

userRoutes.get("/",fetchUser);
userRoutes.get("/:id",showUser);
userRoutes.post("/",createUser);
userRoutes.put("/:id",updateUser);
userRoutes.delete("/:id",deleteUser);


export default userRoutes;