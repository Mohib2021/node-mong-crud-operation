import { Request, Response } from "express";
import {
  saveUserToDB,
  getAllUsers,
  deleteUserFromDb,
  updateUserInDB,
} from "./users.service";

export const createUser = async (req: Request, res: Response) => {
  const userDetails = req.body;
  const user = await saveUserToDB(userDetails);
  res.status(200).json({
    message: "User created successfully",
    user,
  });
};
export const getUsers = async (req: Request, res: Response) => {
  const users = await getAllUsers();
  res.status(200).json({
    message: "Get all users",
    data: users,
  });
};

export const deleteUser = async (req: Request, res: Response) => {
  const userId = req.params.id;
  await deleteUserFromDb(userId, res);
};
export const updateUser = async (req: Request, res: Response) => {
  await updateUserInDB(req, res);
};
