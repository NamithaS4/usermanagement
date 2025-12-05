// src/routes/userRoutes.ts
import express from "express";
import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} from "../controllers/userController";

const router = express.Router();

router.post("/", createUser);        // create user
router.get("/", getAllUsers);        // list users
router.get("/:id", getUserById);     // get single
router.put("/:id", updateUser);      // update
router.delete("/:id", deleteUser);   // delete

export default router;
