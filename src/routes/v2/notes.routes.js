import { Router } from "express";
import { fakeNotes } from "../../fakeData/fakeNotes.js";

export const router = Router();



router.get("/", ((req, res) => {
    res.json(fakeNotes);
}));

router.post("/", ((req, res) => {
    const { username, email } = req.body || {};

    if (!username || !email) {
        return res.status(400).json({ error: "username and email are required" });
    }

    // simple incremental string id based on current mock data

    // const nextId = String(fakeNotes.reduce((acc, i)=>{return acc+Number(i.id)},0));

    const nextId = String(fakeNotes.reduce((max, u) => Math.max(Number(u.id), 0) || 0) + 1);

    // const nextId = String(fakeNotes.reduce((acc, i) => (acc += 1), 1));

    console.log(nextId);

    const newUser = { id: nextId, username, email };

    fakeNotes.push(newUser);

    return res.status(200).json(newUser);
}));

router.put("/:id", ((req, res) => {
    const user = fakeNotes.find(u => u.id === req.params.id);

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
router.post("/addUser", ((req, res) => {
    console.log(typeof res.status);
    fakeNotes.push(
        {
            "id": "5",
            "username": "s",
            "email": "s@example.com",
            "password": "244466666"
        }
    );
    res.json(fakeNotes);
}));

// router.delete();
// router.put();
// router.patch();