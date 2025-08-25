const User = require("../models/user.model")
const multer = require("multer")
const jwt = require("jsonwebtoken")

const signup = async (req, res, next) => {
    try {
        // Check required fields
        if (!req.body.name || !req.body.email || !req.body.password || !req.file) {
            return res.status(400).json({ msg: "Missing required fields" })
        }

        // Check uniqueness
        const existingUser = await User.findOne({ email: req.body.email })
        if (existingUser) {
            console.log("Email Already Exists")
            return res.status(409).json({ msg: "Email already in use" })
        }

        const user = new User({
            username: req.body.name,
            email: req.body.email,
            password: req.body.password,
            profilePic: req.protocol + "://" + req.get("host") + "/uploads/" + req.file.filename
        })

        await user.save()
        res.json({ msg: "data submitted" })
    } catch (err) {
        console.error("Signup error:", err.message)
        res.status(500).json({ msg: "Internal server error" })
    }
}

const signin = async (req, res, next) => {
    try {
        if (!req.body.email || !req.body.password) {
            return res.status(400).json({ msg: "Email and password required" })
        }

        const user = await User.findOne({ email: req.body.email })
        
        if (user) {
            if (user.password === req.body.password) {
                const token = jwt.sign({ id: user._id }, process.env.TOKEN_SECRET, { expiresIn: "1d" })
                res.cookie("token", token, { httpOnly: true })
                return res.json({
                    "user": user,
                    "redirect": "/todo"
                })
            } else {
                return res.status(401).json({ msg: "Password incorrect" })
            }
        } else {
            return res.status(404).json({ msg: "User not found" })
        }
    } catch (err) {
        console.error("Signin error:", err.message)
        res.status(500).json({ msg: "Internal server error" })
    }
}

const signout = async (req, res, next) => {
    try {
        res.clearCookie("token")
        res.json({ msg: "signed out", redirect: "/" })
    } catch (err) {
        console.error("Signout error:", err.message)
        res.status(500).json({ msg: "Internal server error" })
    }
}

const getuser = async (req, res, next) => {
    try {
        const token = req.cookies.token
        if (token) {
            try {
                const tokenData = jwt.verify(token, process.env.TOKEN_SECRET)
                const user = await User.findById(tokenData.id)
                return res.json({ user })
            } catch (err) {
                console.warn("Invalid token:", err.message)
                return res.status(401).json({ user: null, msg: "Invalid or expired token" })
            }
        } else {
            return res.json({ user: null })
        }
    } catch (err) {
        console.error("Getuser error:", err.message)
        res.status(500).json({ msg: "Internal server error" })
    }
}

module.exports = { signup, signin, getuser, signout }
