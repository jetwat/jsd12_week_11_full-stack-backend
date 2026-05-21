import { User } from "./user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// ช่วยซ่อน password
const userResponse = (doc) => {
    const user = doc.toObject();
    delete user.password;
    return user;
}

export const getUsers = (async (req, res, next) => {
    console.log(req);
    try {
        const users = await User.find();
        return res.status(200).json({ success: true, data: users });
    } catch (err) {
        // return res.status(400).json({ success: false, error: err });
        next(err);
    }
});

export const createUser = (async (req, res, next) => {
    const { username, email, password, role } = req.body || {};

    if (!username || !email || !password) {
        const err = new Error("username, email, and password are required");
        err.name = "ValidationError";
        err.status = 400;
        // return res.status(400).json({ success: false, error: err });
        next(err);
    }

    if (await User.findOne({ email: email })) {
        const err = new Error("อีเมลนี้ถูกใช้งานแล้ว (อันนี้ตรวจจาก findOne ไม่ใช่ model)");
        err.status = 400;
        next(err);
    }

    try {
        // const newPassword = await bcrypt.hash(password, 12);
        const newUser = new User({
            username,
            email,
            password,
            role,
        })
        const doc = await newUser.save();
        // const doc = await User.create({ username, email, password, role });
        return res.status(201).json({ success: true, data: userResponse(doc) });
    } catch (err) {
        // return res.status(400).json({ success: false, error: err });
        next(err);
    }

})

export const updateUser = (async (req, res, next) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({ success: false, error: "username, email, and password are required" });
    }
    try {
        const userFound = await User.findById(req.params.id);
        if (!userFound) {
            return res.status(404).json({ success: false, error: "User not found!" });
        }
        userFound.username = username;
        userFound.email = email;
        userFound.password = password;
        await userFound.save();
        return res.status(200).json({ success: true, data: userResponse(userFound) });
    } catch (err) {
        // return res.status(400).json({ success: false, error: err });
        next(err);
    }
})

export const deleteUser = (async (req, res, next) => {
    try {
        const userFound = await User.findByIdAndDelete(req.params.id);
        if (!userFound) {
            return res.status(404).json({ success: false, error: "User not found!" });
        }
        return res.status(200).json({ success: true, data: userResponse(userFound) });
    } catch (err) {
        // return res.status(400).json({ success: false, error: err });
        next(err);
    }
})

export const patchUser = (async (req, res, next) => {
    try {
        const userFound = await User.findById(req.params.id);
        if (!userFound) {
            return res.status(404).json({ success: false, error: "User not found!" });
        }
        const { username, email, password } = req.body;
        if (username) userFound.username = username;
        if (email) userFound.email = email;
        if (password) userFound.password = password;
        await userFound.save();
        return res.status(200).json({ success: true, data: userResponse(userFound) });
    } catch (err) {
        // return res.status(400).json({ success: false, error: err });
        next(err);
    }
})

export const loginUser = (async (req, res, next) => {
    const { email, password } = req.body || {};

    // if (!email || !password) {
    //     const err = new Error("email, and password are required");
    //     err.name = "ValidationError";
    //     err.status = 400;
    //     next(err);
    // }

    try {
        const userFound = await User.findOne({ email: email }).select("+password");
        console.log("a", userFound);
        if (!userFound) next();
        const isMatch = await bcrypt.compare(password, userFound.password);
        if (isMatch /*|| password === userFound.password*/) {
            return res.status(200).json({ success: true, message: "เข้าสู่ระบบสำเร็จ!" });
        } else {
            return res.status(400).json({ success: false, message: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" });
        }

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" /* 1 hours expiration*/ });
        const isProd = process.env.NODE_ENV === "production";

        res.cookie("accessToken", token, {
            httpOnly: true,
            secure: isProd, // only send over HTTPS in production
            sameSite: isProd ? "none" : "lax",
            path: "/",
            maxAge: 60 * 60 * 1000, // 1 hour
        });

        return res.status(200).json(
            {
                success: true,
                message: "Login successful!",
                user: {
                    _id: userFound._id,
                    username: userFound.username,
                    email: userFound.email,
                    role: userFound.role,
                }
            }
        )

    } catch (err) {
        next(err);
    }

})

export const checkUser = (async (req, res, next) => {
    try {
        const userId = req.user._id;
        const user = await User.findById(userId);
        if (!user) return res.status(401).json({ success: false, message: "User not found!" });
        return res.status(200).json(
            {
                success: true,
                message: "Login successful!",
                user: {
                    _id: userFound._id,
                    username: userFound.username,
                    email: userFound.email,
                    role: userFound.role,
                }
            }
        )
    } catch (err) {
        next(err);
    }
})

export const logoutUser = (async (req, res, next) => {
    const isProd = process.env.NODE_ENV === "production";
    res.clearCookie("accessToken", token, {
        httpOnly: true,
        secure: isProd, // only send over HTTPS in production
        sameSite: isProd ? "none" : "lax",
        path: "/",
    });
    return res.status(200).json({
        success: true,
        message: "Logout successfully!",
    });
})