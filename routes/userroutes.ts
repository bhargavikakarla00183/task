import { Router } from "express";
import {createUser,getAllUsers,} from "../controller/usercontroller.ts";

const userRouter = Router();

userRouter.post("/users", createUser);
userRouter.get("/users", getAllUsers);


export default userRouter;
