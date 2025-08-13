import { Router } from "express";
import {createTask,getAllTasks} from "../controller/taskcontroller.ts";

const taskRouter = Router();

taskRouter.post("/tasks", createTask);
taskRouter.get("/tasks", getAllTasks);
export default taskRouter;
