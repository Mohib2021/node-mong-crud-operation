import express from "express";
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from "./users.controllers";

const router = express.Router();

router.get("/", getUsers);
router.post("/create-user", createUser);
router.put("/update-user/:id", updateUser);
router.delete("/delete-user/:id", deleteUser);

export default router;

// Pattern RCSMI - Route>Controllers>Service>Model>Interface
