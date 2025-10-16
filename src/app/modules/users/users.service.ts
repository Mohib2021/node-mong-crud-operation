import { Response, Request } from "express";
import { IUsers } from "./users.interface";
import UserModel from "./users.model";

export const saveUserToDB = async (userDetails: IUsers) => {
  console.log(userDetails, "here");
  const user = new UserModel(userDetails);
  await user.save();
  return user;
};

export const getAllUsers = async () => {
  const users = await UserModel.find(
    {},
    { name: 1, email: 1, role: 1, password: 1 }
  );
  return users;
};

export const updateUserInDB = async (req: Request, res: Response) => {
  const userId = req.params.id;
  const updatedUserData = req.body;
  const user = await UserModel.findByIdAndUpdate(userId, updatedUserData);
  if (user) {
    return res
      .status(200)
      .json({ message: `User with id ${userId} updated successfully` });
  } else {
    const deleteMessage = `User with id ${userId} not found`;
    return res.status(404).json({ message: deleteMessage });
  }
};

export const deleteUserFromDb = async (id: string, res: Response) => {
  const user = await UserModel.findByIdAndDelete(id);
  if (user) {
    return res
      .status(200)
      .json({ message: `User with id ${id} deleted successfully` });
  } else {
    const deleteMessage = `User with id ${id} not found`;
    return res.status(404).json({ message: deleteMessage });
  }
};
