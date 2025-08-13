import User from "../models/user.js";
import Task from "../models/task.js";

export const createUserService = async (userData: any) => {
  const user = new User(userData);
  return await user.save();
};

export const getAllUsersService = async () => {
  return await User.find();
};


export const createTaskService = async (taskData: any) => {
  const task = new Task(taskData);
  return await task.save();
};

export const assignTaskToUserService = async (taskId: string, userId: string) => {
  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");

  const task = await Task.findByIdAndUpdate(
    taskId,
    { assignedTo: userId },
    { new: true }
  );
  if (!task) throw new Error("Task not found");

  return task;
};
