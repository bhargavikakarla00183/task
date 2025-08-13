import type { Request, Response } from "express";
import User from "../models/user.js";

export const createUser = async (req: Request, res: Response) => {
  try {
    const {username,email,password,role}=req.body
        const creation=new User({
            username,email,password
        })
        await creation.save()
        res.status(200).json(creation)
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const getAllUsers = async (_req: Request, res: Response) => {
  try {
    res.json(await User.find());
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};




