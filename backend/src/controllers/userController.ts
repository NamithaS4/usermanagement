import { Request, Response } from "express";
import { User } from "../models/User";

export async function createUser(req: Request, res: Response) {
  const { name, email, contactNumber, company, address } = req.body;
  if (!name || !email) return res.status(400).json({ error: "Name and email required" });

  try {
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ error: "Email already exists" });

    const user = await User.create({ name, email, contactNumber, company, address });
    return res.status(201).json(user);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "DB error" });
  }
}

export async function getAllUsers(_req: Request, res: Response) {
  try {
    const users = await User.findAll({ attributes: ["id", "name", "email", "contactNumber", "company", "address", "createdAt"] });
    return res.json(users);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "DB error" });
  }
}

export async function getUserById(req: Request, res: Response) {
  const { id } = req.params;
  try {
    const user = await User.findByPk(Number(id), { attributes: ["id", "name", "email", "contactNumber", "company", "address", "createdAt"] });
    if (!user) return res.status(404).json({ error: "Not found" });
    return res.json(user);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "DB error" });
  }
}

export async function updateUser(req: Request, res: Response) {
  const { id } = req.params;
  const { name, email, contactNumber, company, address } = req.body;
  try {
    const user = await User.findByPk(Number(id));
    if (!user) return res.status(404).json({ error: "Not found" });

    // If email is being changed, ensure uniqueness
    if (email && email !== user.email) {
      const other = await User.findOne({ where: { email } });
      if (other) return res.status(409).json({ error: "Email already in use" });
    }

    await user.update({ name: name ?? user.name, email: email ?? user.email, contactNumber, company, address });
    return res.json(user);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "DB error" });
  }
}

export async function deleteUser(req: Request, res: Response) {
  const { id } = req.params;
  try {
    const deleted = await User.destroy({ where: { id: Number(id) } });
    if (!deleted) return res.status(404).json({ error: "Not found" });
    return res.json({ deletedId: id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "DB error" });
  }
}
