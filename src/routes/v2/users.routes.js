import { Router } from "express";
import { fakeNotes } from "../../fakeData/fakeNotes.js";
import { User } from "../../modules/users/user.model.js";
import { getUsers, createUser, updateUser, deleteUser, patchUser } from "../../modules/users/users.v2.controllers.js";

export const router = Router();

router.get("/", getUsers);

router.post("/", createUser);

router.put("/:id", updateUser);

router.delete("/:id", deleteUser);

router.patch("/:id", patchUser);