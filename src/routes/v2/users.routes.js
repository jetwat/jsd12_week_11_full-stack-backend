import { Router } from "express";
import { fakeNotes } from "../../fakeData/fakeNotes.js";
import { User } from "../../modules/users/user.model.js";
import { getUser, createUser, updateUser, deleteUser, patchUser } from "../../modules/users/users.controller.js";

export const router = Router();

router.get("/", getUser);

router.post("/", createUser);

router.put("/:id", updateUser);

router.delete("/:id", deleteUser);

router.patch("/:id", patchUser);