import type { Request, Response } from "express";
import Task from "../models/task.js";
export const createTask = async (req: Request, res: Response) => {
  try {
      const {title,description,status}=req.body
          const creation=new Task({
              title,description,status
          })
          await creation.save()
          res.status(200).json(creation)
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  };
  
export const getAllTasks = async (req: Request, res: Response) => {
  try {
    res.json(await Task.find());
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};


