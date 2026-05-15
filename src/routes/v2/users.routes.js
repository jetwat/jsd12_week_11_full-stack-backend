import { Router } from "express";
import { fakeNotes } from "../../fakeData/fakeNotes.js";
import { User } from "../../modules/users/user.model.js";

export const router = Router();

const userResponse = (doc) => {
    const user = doc.toObject();
    delete user.password;
    return user;
}

router.get("/", (async (req, res) => {
    try {
        const users = await User.find();
        return res.status(200).json({ success: true, data: users });
    } catch (err) {
        return res.status(400).jsosn({ success: false, error: err });
    }
}));

router.post("/", (async (req, res) => {
    const { username, email, password, role } = req.body || {};

    if (!username || !email || !password) {
        const err = new Error("username, email, and password are required");
        err.name = "ValidationError";
        err.status = 400;
        return res.status(400).json({ success: false, error: err });
    }

    try {
        const doc = await User.create({ username, email, password, role });
        return res.status(201).json({ success: true, data: userResponse(doc) });
    } catch (err) {
        return res.status(400).json({ success: false, error: err });
    }

    // // simple incremental string id based on current mock data

    // // const nextId = String(fakeUsers.reduce((acc, i)=>{return acc+Number(i.id)},0));

    // const nextId = String(fakeUsers.reduce((max, u) => Math.max(Number(u.id), 0) || 0) + 1);

    // // const nextId = String(fakeUsers.reduce((acc, i) => (acc += 1), 1));

    // console.log(nextId);

    // const newUser = { id: nextId, username, email };

    // fakeUsers.push(newUser);

    // return res.status(200).json(newUser);
}));

router.put("/:id", (async (req, res) => {
    const user = fakeUsers.find(u => u.id === req.params.id);

    if (!user) {
        return res.status(404).json({ error: "User not found!" });
    }

    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res
            .status(400)
            .json({ error: "username, email, and password are required!" });
    }

    user.username = username;
    user.email = email;
    user.password = password;

    res.status(200).json(user);

}));


// ======================= mine
router.post("/addUser", (async (req, res) => {
    console.log(typeof res.status);
    fakeUsers.push(
        {
            "id": "5",
            "username": "s",
            "email": "s@example.com",
            "password": "244466666"
        }
    );
    res.json(fakeUsers);
}));

// router.delete();
// router.put();
// router.patch();